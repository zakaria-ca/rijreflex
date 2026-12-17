import { lessons } from './lessons.js'

export const questions = lessons.flatMap((lesson, topic) =>
  lesson.questions.map((q, index) => ({
    ...q,
    topic,
    key: topic * 4 + index,
    scene: topic < 2 && index < 2 ? topic * 2 + index : null,
  })),
)

export const initial = { scores: {}, cards: {}, started: null, test: null, week: null, lastLesson: null }
export function day(now = new Date()) {
  // A local calendar day keeps tomorrow's review available from morning onwards.
  return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000)
}

export function record(previous, correct, today) {
  // Only a successful retrieval on a later, scheduled day increases the gap.
  if (!correct) return { level: 0, due: today + 1 }
  if (previous?.level && today < previous.due) return previous
  const level = Math.min(4, (previous?.level || 0) + 1)
  return { level, due: today + [0, 1, 3, 7, 14][level] }
}

export function review(cards, today) {
  const keys = Object.keys(cards)
    .map(Number)
    .filter((k) => questions[k])
    .sort((a, b) => cards[a].due - cards[b].due || cards[a].level - cards[b].level)
  return {
    due: keys.filter((k) => cards[k].due <= today),
    mistakes: keys.filter((k) => cards[k].level === 0),
    next: keys.length ? cards[keys[0]].due - today : null,
  }
}

export function shuffle(values) {
  const copy = values.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}
export function generateTest() {
  const first = shuffle(lessons.map((_, i) => i * 4 + Math.floor(Math.random() * 4)))
  const extra = shuffle(questions.map((q) => q.key).filter((k) => !first.includes(k)))
  while (first.length < 10) {
    const ix = extra.findIndex((k) => questions[k].topic !== questions[first.at(-1)].topic)
    first.push(extra.splice(ix, 1)[0])
  }
  return first
}
