import { initial, record, tally, lessonSize } from './practice.js'
import { lessons, order } from './lessons.js'
import { examSize } from './exam.js'

const numberIn = (n, max) => Number.isInteger(n) && n >= 0 && n <= max
const validDay = (n) => numberIn(n, 100000)
const count = (n) => numberIn(n, Number.MAX_SAFE_INTEGER)
const lessonId = (n) => numberIn(n, lessons.length - 1)

function validMap(map, validKey, check) {
  return (
    map != null &&
    typeof map === 'object' &&
    !Array.isArray(map) &&
    Object.entries(map).every(
      ([key, value]) => String(+key) === key && validKey(+key, value) && check(value, +key),
    )
  )
}

// Kaarten van onbekende vragen blijven bewaard, zodat een nieuwere versie niets kwijtraakt.
const validCard = (card) =>
  card != null &&
  typeof card === 'object' &&
  numberIn(card.level, 4) &&
  validDay(card.due) &&
  (card.b === undefined || card.b === 1)

// Versie 1 had acht lessen met elk vier vragen. Sinds versie 2 heeft elke les
// zijn eigen aantal vragen. Oude scores rekenen we om naar dezelfde verhouding.
function legacy(p) {
  return (
    p.v === undefined &&
    validMap(
      p.scores,
      (k) => k < 8,
      (s) => numberIn(s, 4),
    ) &&
    !(p.lastLesson > 7) &&
    Object.keys(p.cards ?? {}).every((k) => +k < 32)
  )
}

export function safeProgress(p) {
  if (!p || typeof p !== 'object' || Array.isArray(p)) return initial
  const old = legacy(p)
  if (!old && p.v !== 2 && p.v !== undefined) return initial
  if (
    !(p.started === null || validDay(p.started)) ||
    !(p.lastLesson === null || lessonId(p.lastLesson)) ||
    !(p.test === null || numberIn(p.test, 10)) ||
    !(p.week === null || numberIn(p.week, 8)) ||
    !(p.exam === undefined || p.exam === null || numberIn(p.exam, examSize)) ||
    !(p.conf === undefined || (Array.isArray(p.conf) && p.conf.length === 4 && p.conf.every(count))) ||
    !validMap(p.cards, (k) => k < 10000, validCard) ||
    !validMap(p.scores, lessonId, (score, n) => numberIn(score, old ? 4 : lessonSize(n))) ||
    !validMap(p.attempts ?? {}, lessonId, count) ||
    !validMap(
      p.drafts ?? {},
      lessonId,
      (draft, n) =>
        Array.isArray(draft) &&
        draft.length > 0 &&
        draft.length < lessonSize(n) &&
        draft.every((correct) => typeof correct === 'boolean'),
    )
  )
    return initial
  const next = { ...p, v: 2, drafts: p.drafts ?? {} }
  if (old)
    next.scores = Object.fromEntries(
      Object.entries(p.scores).map(([n, s]) => [n, Math.round((s * lessonSize(+n)) / 4)]),
    )
  return next
}

// De volgende les in het leerpad: eerst een onderbroken les, anders de eerste die nog open staat.
export function nextLesson({ lastLesson, scores, drafts }) {
  if (lastLesson != null && (drafts?.[lastLesson] || scores[lastLesson] == null)) return lastLesson
  const unfinished = order.find((id) => drafts?.[id])
  if (unfinished !== undefined) return unfinished
  const open = order.find((id) => scores[id] == null)
  return open === undefined ? -1 : open
}

export function answered(progress, run, results, today, sure) {
  const { mode, items, n } = run
  const q = items[results.length - 1]
  const correct = results.at(-1)
  const next = { ...progress, v: 2, started: progress.started ?? today }
  if (mode !== 'week' && q.key !== undefined) {
    next.cards = { ...progress.cards, [q.key]: record(progress.cards[q.key], correct, today, sure) }
  }
  if (sure !== undefined) next.conf = tally(progress.conf, correct, sure)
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
export function answerChange(run, previous, correct, today, sure) {
  return (latest) => {
    if (
      run.mode === 'les' &&
      (JSON.stringify(latest.drafts?.[run.n] ?? []) !== JSON.stringify(previous) ||
        latest.scores[run.n] !== run.score ||
        latest.attempts?.[run.n] !== run.attempt)
    )
      return null
    return answered(latest, run, [...previous, correct], today, sure)
  }
}

// Een oefenexamen telt mee voor de herhalingen. Vragen zonder sleutel tellen alleen voor de score.
export function examChange(items, answers, score, today) {
  return (latest) => {
    const cards = { ...latest.cards }
    items.forEach((q, i) => {
      if (q.key !== undefined) cards[q.key] = record(cards[q.key], answers[i] === q.answer, today)
    })
    return { ...latest, v: 2, started: latest.started ?? today, exam: score, cards }
  }
}
