import test from 'node:test'
import assert from 'node:assert/strict'
import { generateTest, questions, record, review, day } from '../src/practice.js'
test('De oefentoets wisselt af en dekt alle lessen', () => {
  for (let i = 0; i < 1000; i++) {
    const run = generateTest()
    assert.equal(new Set(run).size, 10)
    const topics = run.map((k) => questions[k].topic)
    assert.equal(new Set(topics).size, 8)
    topics.forEach((v, i) => assert.notEqual(v, topics[i - 1]))
  }
})
test('Gespreid oefenen en opnieuw beginnen bij een fout', () => {
  let card = record(null, true, 1)
  assert.equal(card.due, 2)
  assert.deepEqual(record(card, true, 1), card)
  for (const [now, due] of [
    [2, 5],
    [5, 12],
    [12, 26],
    [26, 40],
  ]) {
    card = record(card, true, now)
    assert.equal(card.due, due)
  }
  card = record(card, false, 30)
  assert.deepEqual(review({ 2: card }, 30), { due: [], mistakes: [2], next: 1 })
  assert.deepEqual(review({ 2: card }, 31), { due: [2], mistakes: [2], next: 0 })
  assert.deepEqual(record(card, true, 31), { level: 1, due: 32 })
})
test('Lokale kalenderdag bij jaarwisseling', () => {
  assert.equal(day(new Date(2027, 0, 1, 1)) - day(new Date(2026, 11, 31, 23)), 1)
})

import { hints } from '../src/hints.js'
import { recall, transfer } from '../src/transfer.js'
import { lessons } from '../src/lessons.js'

test('Elke les heeft een zelfcheck, vier vragen met hints en een losse toepassingsvraag', () => {
  assert.equal(lessons.length, 8)
  assert.equal(questions.length, hints.length)
  assert.equal(transfer.length, lessons.length)
  assert.equal(recall.length, lessons.length)
  assert.equal(new Set([...questions, ...transfer, ...recall].map((q) => q.prompt)).size, 48)
  for (const [i, l] of lessons.entries()) {
    assert.equal(l.questions.length, 4)
    assert.ok(recall[i].explanation)
    for (const q of [...l.questions, transfer[i]]) {
      assert.ok(q.explanation && q.choices[q.answer])
      assert.equal(new Set(q.choices).size, 3)
    }
  }
})
