import { safeProgress } from './progress.js'
import { lessons } from './lessons.js'
import { byKey } from './practice.js'

const same = (left, right) => JSON.stringify(left) === JSON.stringify(right)
const lessonFields = ['scores', 'drafts', 'attempts']
const sameLesson = (a, b, n) => lessonFields.every((field) => same(a[field]?.[n], b[field]?.[n]))

function extendsAttempt(local, remote, n) {
  const localCount = local.attempts?.[n] ?? 0
  const remoteCount = remote.attempts?.[n] ?? 0
  if (localCount !== remoteCount) return localCount > remoteCount
  if (local.scores[n] !== remote.scores[n]) return false
  const mine = local.drafts?.[n] ?? []
  const theirs = remote.drafts?.[n] ?? []
  return mine.length > theirs.length && theirs.every((value, i) => value === mine[i])
}

// Keep a score, the attempt it belongs to and its review cards together. Never
// revive an older draft by copying it over a completed lesson on another device.
export function mergeProgress(base, local, remote, blocked = new Set()) {
  const merged = { ...remote }
  for (const field of ['test', 'week', 'exam']) {
    if (local[field] !== base[field]) merged[field] = local[field]
  }
  // Tellers tellen op: neem de stand van de ander plus wat hier sinds de basis bijkwam.
  if (!same(local.conf, base.conf)) {
    const add = (list, i) => (Array.isArray(list) ? list[i] : 0)
    merged.conf = [0, 1, 2, 3].map((i) =>
      Math.max(0, add(remote.conf, i) + add(local.conf, i) - add(base.conf, i)),
    )
  }
  if (local.started != null) merged.started = Math.min(local.started, remote.started ?? local.started)
  for (let n = 0; n < lessons.length; n++) {
    if (sameLesson(base, local, n) || sameLesson(local, remote, n)) continue
    if (!sameLesson(base, remote, n) && !extendsAttempt(local, remote, n)) {
      blocked.add(n)
      continue
    }
    for (const field of lessonFields) {
      if (same(local[field]?.[n], remote[field]?.[n])) continue
      merged[field] = { ...merged[field] }
      if (local[field]?.[n] === undefined) delete merged[field][n]
      else merged[field][n] = local[field][n]
    }
  }
  if (local.lastLesson !== base.lastLesson && !blocked.has(local.lastLesson))
    merged.lastLesson = local.lastLesson
  merged.cards = { ...remote.cards }
  for (const [key, card] of Object.entries(local.cards)) {
    if (same(base.cards[key], card) || blocked.has(byKey.get(+key)?.topic)) continue
    merged.cards[key] = card
  }
  return merged
}

export function accountSync(profile, { write, onMerge, onSaved, onError }) {
  const { email } = profile
  let base = safeProgress(profile.progress)
  let revision = profile.revision
  let pending = null
  let running = null

  const conflicts = new Set()

  function acknowledge() {
    onSaved([...conflicts])
    conflicts.clear()
  }

  function reconcile(latest) {
    const remote = safeProgress(latest.progress)
    const blocked = new Set()
    if (pending) pending = mergeProgress(base, pending, remote, blocked)
    for (const n of blocked) conflicts.add(n)
    base = remote
    revision = latest.revision
    onMerge(pending ?? remote, [...blocked])
    if (pending && same(pending, remote)) {
      pending = null
      acknowledge()
    }
  }

  async function flush() {
    let retries = 0
    while (pending) {
      const current = pending
      try {
        const response = await write({ email, progress: current, revision })
        revision = response.revision
        base = current
        if (pending === current) pending = null
        retries = 0
        acknowledge()
      } catch (error) {
        if (error.status === 409 && error.latest && retries++ < 3) {
          reconcile(error.latest)
          continue
        }
        onError(error)
        return
      }
    }
  }

  function retry() {
    if (!running && pending)
      running = flush().finally(() => {
        running = null
      })
    return running
  }
  return {
    email,
    snapshot: () => ({ progress: base, revision }),
    hasPending: () => pending !== null,
    save(data) {
      pending = data
      return retry()
    },
    retry,
    async reconnect(data) {
      if (data.email !== email) throw Error('Log opnieuw in met hetzelfde account.')
      await running
      reconcile(data)
      return retry()
    },
    async wait() {
      await running
      return pending === null
    },
  }
}
