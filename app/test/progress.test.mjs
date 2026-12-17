import test from 'node:test'
import assert from 'node:assert/strict'
import { initial, questions } from '../src/practice.js'
import { safeProgress, answered, nextLesson } from '../src/progress.js'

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
  assert.equal(nextLesson(done), 0)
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
  assert.equal(nextLesson(onlyTest), 0)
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
    { scores: { 8: 0 } },
    { cards: { 1: null } },
    { drafts: { 0: [1] } },
    { drafts: { 0: [true, true, true, true] } },
  ]) {
    assert.equal(safeProgress({ ...old, ...patch }), initial)
  }
})
