import { lessons } from './lessons.js'

// Elke vraag heeft een vaste sleutel. Opgeslagen herhalingen verwijzen naar die sleutel.
export const questions = lessons
  .flatMap((lesson) => lesson.questions.map((q) => ({ ...q, topic: lesson.id, scene: q.scene ?? null })))
  .sort((a, b) => a.key - b.key)
export const byKey = new Map(questions.map((q) => [q.key, q]))
if (byKey.size !== questions.length) throw Error('Twee vragen hebben dezelfde sleutel.')

// De vragen van één les, in vaste volgorde. Een onderbroken les gaat zo verder bij dezelfde vraag.
export const lessonQuestions = (id) => questions.filter((q) => q.topic === id)
export const lessonSize = (id) => lessons[id]?.questions.length ?? 0

export const initial = {
  v: 2,
  scores: {},
  cards: {},
  started: null,
  test: null,
  week: null,
  lastLesson: null,
}
export function day(now = new Date()) {
  // A local calendar day keeps tomorrow's review available from morning onwards.
  return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000)
}

const gaps = [0, 1, 3, 7, 14]

// Gespreid herhalen met zekerheid. Een fout die je zeker wist, is een blinde vlek (b: 1).
// Zulke fouten onthoud je na uitleg vaak goed, maar ze kunnen na een week terugkomen.
// Daarom blijft de markering staan tot je de vraag drie keer op een later moment goed had.
// sure: true (zeker), false (twijfel) of undefined (niet gevraagd).
export function record(previous, correct, today, sure) {
  const blind = previous?.b === 1
  if (!correct)
    return sure === true || blind ? { level: 0, due: today + 1, b: 1 } : { level: 0, due: today + 1 }
  // Only a successful retrieval on a later, scheduled day increases the gap.
  if (previous?.level && today < previous.due) return previous
  // Goed maar getwijfeld: morgen nog eens, zodat het echt blijft hangen.
  const level = sure === false ? 1 : Math.min(4, (previous?.level || 0) + 1)
  const card = { level, due: today + gaps[level] }
  if (blind && level < 3) card.b = 1
  return card
}

export function review(cards, today) {
  const keys = Object.keys(cards)
    .map(Number)
    .filter((k) => byKey.has(k))
    .sort((a, b) => cards[a].due - cards[b].due || cards[a].level - cards[b].level)
  return {
    due: keys.filter((k) => cards[k].due <= today),
    mistakes: keys.filter((k) => cards[k].level === 0),
    blind: keys.filter((k) => cards[k].b === 1),
    next: keys.length ? cards[keys[0]].due - today : null,
  }
}

// [goed en zeker, fout en zeker, goed met twijfel, fout met twijfel]
export function tally(conf, correct, sure) {
  const next = Array.isArray(conf) && conf.length === 4 ? conf.slice() : [0, 0, 0, 0]
  next[(sure ? 0 : 2) + (correct ? 0 : 1)]++
  return next
}

export function shuffle(values) {
  const copy = values.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Tien vragen uit tien verschillende lessen. Afwisselen tussen onderwerpen helpt je
// om te herkennen welke regel bij welke situatie hoort.
export function generateTest(size = 10) {
  return shuffle(lessons.map((l) => l.id))
    .slice(0, size)
    .map((id) => {
      const pool = lessonQuestions(id)
      return pool[Math.floor(Math.random() * pool.length)].key
    })
}
