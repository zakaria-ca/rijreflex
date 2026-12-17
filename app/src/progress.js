import { initial, record } from './practice.js'
import { lessons } from './lessons.js'

const numberIn = (n, max) => Number.isInteger(n) && n >= 0 && n <= max
const validDay = (n) => numberIn(n, 100000)

function validMap(map, size, check) {
  return (
    map != null &&
    typeof map === 'object' &&
    !Array.isArray(map) &&
    Object.entries(map).every(
      ([key, value]) => String(+key) === key && numberIn(+key, size - 1) && check(value),
    )
  )
}

export function safeProgress(p) {
  if (
    !p ||
    !(p.started === null || validDay(p.started)) ||
    !(p.lastLesson === null || numberIn(p.lastLesson, 7)) ||
    !(p.test === null || numberIn(p.test, 10)) ||
    !(p.week === null || numberIn(p.week, 8)) ||
    !validMap(p.cards, 32, (card) => numberIn(card?.level, 4) && validDay(card?.due)) ||
    !validMap(p.scores, 8, (score) => numberIn(score, 4)) ||
    !validMap(p.attempts ?? {}, 8, (count) => numberIn(count, Number.MAX_SAFE_INTEGER)) ||
    !validMap(
      p.drafts ?? {},
      8,
      (draft) =>
        Array.isArray(draft) &&
        draft.length > 0 &&
        draft.length < 4 &&
        draft.every((correct) => typeof correct === 'boolean'),
    )
  )
    return initial
  return { ...p, drafts: p.drafts ?? {} }
}

export function nextLesson({ lastLesson, scores, drafts }) {
  if (lastLesson != null && (drafts?.[lastLesson] || scores[lastLesson] == null)) return lastLesson
  const unfinished = lessons.findIndex((_, i) => drafts?.[i])
  return unfinished !== -1 ? unfinished : lessons.findIndex((_, i) => scores[i] == null)
}

export function answered(progress, run, results, today) {
  const { mode, items, n } = run
  const q = items[results.length - 1]
  const next = { ...progress, started: progress.started ?? today }
  if (mode !== 'week') {
    next.cards = { ...progress.cards, [q.key]: record(progress.cards[q.key], results.at(-1), today) }
  }
  if (mode === 'les') {
    next.lastLesson = n
    next.drafts = { ...progress.drafts }
    if (results.length < items.length) next.drafts[n] = results
    else delete next.drafts[n]
  }
  if (results.length === items.length) {
    const score = results.filter(Boolean).length
    if (mode === 'les') {
      next.scores = { ...progress.scores, [n]: score }
      // A repeated attempt can end with exactly the same score and still be newer.
      next.attempts = { ...progress.attempts, [n]: (progress.attempts?.[n] ?? 0) + 1 }
    }
    if (mode === 'test') next.test = score
    if (mode === 'week') next.week = score
  }
  return next
}

// Compare with the attempt as it was opened, even if a storage event has refreshed the UI.
export function answerChange(run, previous, correct, today) {
  return (latest) => {
    if (
      run.mode === 'les' &&
      (JSON.stringify(latest.drafts?.[run.n] ?? []) !== JSON.stringify(previous) ||
        latest.scores[run.n] !== run.score ||
        latest.attempts?.[run.n] !== run.attempt)
    )
      return null
    return answered(latest, run, [...previous, correct], today)
  }
}
