import test from 'node:test'
import assert from 'node:assert/strict'
import { initial, questions, lessonQuestions } from '../src/practice.js'
import { safeProgress, answered, answerChange, nextLesson, examChange } from '../src/progress.js'
import { order } from '../src/lessons.js'

const run = (n, mode = 'les') => ({ items: questions.slice(n * 4, n * 4 + 4), mode, n })
test('Een onderbroken les onthoudt de antwoorden en telt ze precies één keer', () => {
  const first = answered(initial, run(4), [false], 250)
  const second = answered(first, run(4), [false, true], 250)
  const restored = safeProgress(JSON.parse(JSON.stringify(second)))
  assert.deepEqual(restored.drafts[4], [false, true])
  assert.equal(nextLesson(restored), 4)
  assert.deepEqual(restored.scores, {})
  const third = answered(restored, run(4), [...restored.drafts[4], true], 251)
  const done = answered(third, run(4), [...third.drafts[4], true], 251)
  assert.equal(done.scores[4], 3)
  assert.deepEqual(done.drafts, {})
  assert.equal(nextLesson(done), order[0])
  assert.equal(done.started, 250)
  assert.equal(Object.keys(done.cards).length, 4)
  assert.equal(first.drafts[4].length, 1)
})
test('Toetsen en herhalingen verplaatsen de bladwijzer in de lessen niet', () => {
  const partial = answered(initial, run(3), [true], 100)
  for (const mode of ['test', 'week', 'herhalen', 'fouten']) {
    const next = answered(partial, run(5, mode), [true, false, true, false], 107)
    assert.equal(nextLesson(next), 3)
    assert.deepEqual(next.drafts, partial.drafts)
    if (mode === 'week') assert.deepEqual(next.cards, partial.cards)
    if (mode === 'week' || mode === 'test') assert.equal(next[mode], 2)
  }
  const onlyTest = answered(initial, run(5, 'test'), [true], 101)
  assert.equal(onlyTest.started, 101)
  assert.equal(nextLesson(onlyTest), order[0])
})
test('Na een volgende les is ook een andere onderbroken les terug te vinden', () => {
  const a = answered(initial, run(3), [true], 120)
  const b = answered(a, run(7), [false], 120)
  assert.equal(nextLesson(b), 7)
  const c = answered(b, run(7), [false, true, true, true], 120)
  assert.equal(nextLesson(c), 3)
})
test('Oudere resultaten blijven bruikbaar en ongeldige invoer leidt tot een lege start', () => {
  const card = { level: 1, due: 123 }
  const old = { ...initial, cards: { 0: card }, scores: { 0: 2 }, started: 122 }
  assert.deepEqual(safeProgress(old), { ...old, drafts: {} })
  for (const patch of [
    { cards: { '01': card } },
    { cards: { '1.0': card } },
    { scores: [] },
    { attempts: { 0: -1 } },
    { scores: { 26: 0 } },
    { scores: { 0: 9 } },
    { cards: { 1: null } },
    { cards: { 1: { level: 1, due: 4, b: true } } },
    { cards: { 10000: card } },
    { drafts: { 0: [1] } },
    { drafts: { 0: Array(8).fill(true) } },
    { conf: [1, 2] },
    { exam: -1 },
    { v: 3 },
    { lastLesson: 26 },
  ]) {
    assert.equal(safeProgress({ ...old, ...patch }), initial)
  }
})

test('Voortgang uit de eerste versie blijft bewaard en wordt omgerekend', () => {
  const card = { level: 2, due: 130 }
  const old = {
    scores: { 0: 4, 7: 2 },
    cards: { 0: card, 31: card },
    started: 120,
    test: 9,
    week: 6,
    lastLesson: 7,
    drafts: { 2: [true, false, true] },
  }
  const now = safeProgress(old)
  assert.equal(now.v, 2)
  assert.deepEqual(now.scores, { 0: 8, 7: 4 })
  assert.deepEqual(now.cards, old.cards)
  assert.deepEqual(now.drafts, { 2: [true, false, true] })
  // Nogmaals inlezen verandert niets meer.
  assert.deepEqual(safeProgress(JSON.parse(JSON.stringify(now))), now)
  // Een onderbroken oude les gaat verder bij dezelfde vraag.
  assert.equal(nextLesson(now), 2)
  // De eerste vier vragen zijn de oude, daarna volgen de nieuwe.
  assert.deepEqual(
    lessonQuestions(2).map((q) => q.key),
    [8, 9, 10, 11, 40, 41, 42, 43],
  )
})
test('Een kaart van een nog onbekende vraag gaat niet verloren', () => {
  const p = { ...initial, started: 5, cards: { 9000: { level: 1, due: 6 } } }
  assert.deepEqual(safeProgress(p).cards, p.cards)
})
test('Het leerpad volgt de modules, niet de volgorde van de ids', () => {
  const scores = Object.fromEntries(order.slice(0, 3).map((id) => [id, 8]))
  assert.equal(nextLesson({ ...initial, scores }), order[3])
})
test('Zekerheid wordt bewaard bij elk antwoord, behalve in de weekcheck voor de kaarten', () => {
  const items = lessonQuestions(9)
  const run = { mode: 'les', items, n: 9 }
  const first = answered(initial, run, [false], 300, true)
  assert.deepEqual(first.cards[items[0].key], { level: 0, due: 301, b: 1 })
  assert.deepEqual(first.conf, [0, 1, 0, 0])
  const second = answerChange(run, first.drafts[9], true, 300, false)(first)
  assert.deepEqual(second.conf, [0, 1, 1, 0])
  assert.deepEqual(second.drafts[9], [false, true])
  const week = answered(
    initial,
    { mode: 'week', items: [{ prompt: 'x', choices: [], answer: 0 }] },
    [true],
    300,
    true,
  )
  assert.deepEqual(week.cards, {})
  assert.deepEqual(week.conf, [1, 0, 0, 0])
})
test('Een oefenexamen bewaart de score en zet fouten klaar om te herhalen', () => {
  const items = [questions[0], questions[1], { prompt: 'weekcheck', answer: 1, topic: 0 }]
  const next = examChange(
    items,
    [questions[0].answer, (questions[1].answer + 1) % 3, 1],
    2,
    400,
  )(initial)
  assert.equal(next.exam, 2)
  assert.equal(next.started, 400)
  assert.deepEqual(next.cards[questions[1].key], { level: 0, due: 401 })
  assert.equal(Object.keys(next.cards).length, 2)
  assert.deepEqual(safeProgress(next), { ...next, drafts: {} })
})
