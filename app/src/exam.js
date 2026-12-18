import { questions, shuffle } from './practice.js'
import { transfer } from './transfer.js'
import { lessons } from './lessons.js'

// Een oefenexamen op tijd. Dit is een eigen norm en geen officieel CBR-examen.
export const examSize = 25
export const examMinutes = 20
export const examPass = 21

// Alle oefenvragen plus de acht situaties uit de weekcheck, elk met hun onderwerp.
export const examPool = [
  ...questions.map((q) => ({ ...q, id: 'q' + q.key })),
  ...transfer.map((q, topic) => ({ ...q, topic, scene: null, id: 't' + topic })),
]

// Kies uit elk onderwerp minstens drie vragen en vul aan tot examSize.
export function generateExam(pool = examPool, size = examSize) {
  const byTopic = lessons.map((_, t) => shuffle(pool.filter((q) => q.topic === t)))
  const picked = byTopic.flatMap((list) => list.slice(0, 3))
  const rest = shuffle(byTopic.flatMap((list) => list.slice(3)))
  return shuffle([...picked, ...rest].slice(0, size)).map((q) => ({
    ...q,
    order: shuffle(q.choices.map((_, i) => i)),
  }))
}

export function scoreExam(items, answers) {
  const correct = items.filter((q, i) => answers[i] === q.answer).length
  const topics = lessons.map((l, t) => {
    const mine = items.map((q, i) => [q, i]).filter(([q]) => q.topic === t)
    return {
      title: l.title,
      total: mine.length,
      correct: mine.filter(([q, i]) => answers[i] === q.answer).length,
    }
  })
  return { correct, total: items.length, passed: correct >= examPass, topics }
}

export function clock(seconds) {
  const s = Math.max(0, seconds)
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0')
}
