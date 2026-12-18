import { questions, shuffle } from './practice.js'
import { transfer } from './transfer.js'
import { lessons, modules } from './lessons.js'

// Zelfde opzet als het CBR-theorie-examen auto sinds 7 april 2025: 50 vragen in 30 minuten,
// geslaagd met 44 goed. Dit zijn eigen oefenvragen, geen officiële CBR-vragen.
export const examSize = 50
export const examMinutes = 30
export const examPass = 44
// Het CBR toetst gevaarherkenning met animaties. Elk oefenexamen heeft er daarom een paar.
export const examKijk = 4

// Alle oefenvragen plus de acht situaties uit de weekcheck, elk met hun les.
export const examPool = [
  ...questions.map((q) => ({ ...q, id: 'q' + q.key })),
  ...transfer.map((q, topic) => ({ ...q, topic, scene: null, id: 't' + topic })),
]

// Uit elke les minstens één vraag, plus een paar kijkvragen. Daarna vullen we aan tot examSize.
export function generateExam(pool = examPool, size = examSize) {
  const chosen = shuffle(pool.filter((q) => q.kijk)).slice(0, examKijk)
  const ids = new Set(chosen.map((q) => q.id))
  for (const lesson of shuffle(lessons)) {
    if (chosen.some((q) => q.topic === lesson.id)) continue
    const pick = shuffle(pool.filter((q) => q.topic === lesson.id && !q.kijk))[0]
    if (pick) {
      chosen.push(pick)
      ids.add(pick.id)
    }
  }
  const rest = shuffle(pool.filter((q) => !ids.has(q.id) && !q.kijk))
  return shuffle([...chosen, ...rest].slice(0, size)).map((q) => ({
    ...q,
    order: shuffle(q.choices.map((_, i) => i)),
  }))
}

export function scoreExam(items, answers) {
  const right = (i) => answers[i] === items[i].answer
  const correct = items.filter((_, i) => right(i)).length
  const parts = modules.map((m) => {
    const mine = items.map((q, i) => [q, i]).filter(([q]) => m.lessons.includes(q.topic))
    return { title: m.title, total: mine.length, correct: mine.filter(([, i]) => right(i)).length }
  })
  return { correct, total: items.length, passed: correct >= examPass, modules: parts }
}

export function clock(seconds) {
  const s = Math.max(0, seconds)
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0')
}
