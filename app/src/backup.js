import { initial } from './practice.js'
import { safeProgress } from './progress.js'

// Use the same allowlist for backups, restored progress and hosted storage.
// Copies never contain a name, receipt, e-mail address, account key or login.
export function cleanProgress(input) {
  const p = safeProgress(input)
  if (p === initial || p.started === null) throw Error('Dit bestand bevat geen geldige resultaten.')
  return {
    scores: { ...p.scores },
    cards: Object.fromEntries(
      Object.entries(p.cards).map(([k, c]) => [k, { level: c.level, due: c.due }]),
    ),
    started: p.started,
    test: p.test,
    week: p.week,
    lastLesson: p.lastLesson,
    drafts: Object.fromEntries(Object.entries(p.drafts).map(([k, d]) => [k, d.slice()])),
    attempts: { ...p.attempts },
  }
}
export function backupText(progress) {
  return JSON.stringify({ format: 'rijreflex-1', progress: cleanProgress(progress) })
}
export function restoreText(text) {
  if (typeof text !== 'string' || text.length > 24576)
    throw Error('Gebruik het originele, kleine voortgangsbestand van Rijreflex.')
  try {
    const data = JSON.parse(text)
    if (data?.format === 'rijreflex-1') return cleanProgress(data.progress)
  } catch {}
  throw Error('Kies het bestand rijreflex-voortgang.json uit Mijn voortgang.')
}

// An imported snapshot is never newer by definition. Only fill untouched lessons
// and empty tests. An existing account record, including review dates, wins ties.
export function importProgress(current, input) {
  const source = cleanProgress(input)
  if (current.started == null) return source
  const p = cleanProgress(current)
  p.started = Math.min(p.started, source.started)
  p.test ??= source.test
  p.week ??= source.week
  p.lastLesson ??= source.lastLesson
  for (let n = 0; n < 8; n++) {
    if (p.scores[n] != null || p.drafts[n] || p.attempts[n]) continue
    for (const k of ['scores', 'drafts', 'attempts']) {
      if (source[k][n] !== undefined) p[k][n] = source[k][n]
    }
  }
  for (const [key, card] of Object.entries(source.cards)) p.cards[key] ??= card
  return p
}
