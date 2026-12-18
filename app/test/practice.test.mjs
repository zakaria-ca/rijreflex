import test from 'node:test'
import assert from 'node:assert/strict'
import {
  generateTest,
  questions,
  byKey,
  lessonQuestions,
  record,
  review,
  day,
  tally,
} from '../src/practice.js'
import { transfer } from '../src/transfer.js'
import { lessons, modules, order } from '../src/lessons.js'

test('De oefentoets neemt tien vragen uit tien verschillende lessen', () => {
  for (let i = 0; i < 1000; i++) {
    const run = generateTest()
    assert.equal(new Set(run).size, 10)
    const topics = run.map((k) => byKey.get(k).topic)
    assert.equal(new Set(topics).size, 10)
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
  assert.deepEqual(review({ 2: card }, 30), { due: [], mistakes: [2], blind: [], next: 1 })
  assert.deepEqual(review({ 2: card }, 31), { due: [2], mistakes: [2], blind: [], next: 0 })
  assert.deepEqual(record(card, true, 31), { level: 1, due: 32 })
})
test('Een zekere fout wordt een blinde vlek die pas na drie latere successen verdwijnt', () => {
  let card = record({ level: 3, due: 10 }, false, 10, true)
  assert.deepEqual(card, { level: 0, due: 11, b: 1 })
  assert.deepEqual(review({ 7: card }, 10).blind, [7])
  card = record(card, true, 11, true)
  assert.deepEqual(card, { level: 1, due: 12, b: 1 })
  card = record(card, true, 12, true)
  assert.deepEqual(card, { level: 2, due: 15, b: 1 })
  card = record(card, true, 15, true)
  assert.deepEqual(card, { level: 3, due: 22 })
  // Een fout met twijfel is geen blinde vlek, maar telt wel als fout.
  assert.deepEqual(record({ level: 2, due: 5 }, false, 5, false), { level: 0, due: 6 })
  // Goed met twijfel: morgen nog eens.
  assert.deepEqual(record({ level: 3, due: 5 }, true, 5, false), { level: 1, due: 6 })
  // Een blinde vlek blijft, ook als je later twijfelt en het fout hebt.
  assert.deepEqual(record({ level: 1, due: 5, b: 1 }, false, 5, false), { level: 0, due: 6, b: 1 })
})
test('De zekerheidsmeter telt per soort antwoord', () => {
  let conf = tally(undefined, true, true)
  conf = tally(conf, false, true)
  conf = tally(conf, true, false)
  conf = tally(conf, false, false)
  conf = tally(conf, true, true)
  assert.deepEqual(conf, [2, 1, 1, 1])
})
test('Lokale kalenderdag bij jaarwisseling', () => {
  assert.equal(day(new Date(2027, 0, 1, 1)) - day(new Date(2026, 11, 31, 23)), 1)
})

test('Elke les is compleet: uitleg, onthoudpunten, zelfcheck en acht vragen met hint', () => {
  assert.equal(lessons.length, 26)
  assert.equal(questions.length, 208)
  assert.equal(transfer.length, 8)
  assert.deepEqual(
    [...order].sort((a, b) => a - b),
    lessons.map((l) => l.id),
  )
  assert.equal(modules.length, 6)
  const prompts = new Set([...questions, ...transfer].map((q) => q.prompt.trim()))
  const signPrompts = questions.filter((q) => q.sign).length
  // Bordvragen mogen dezelfde vraagtekst hebben; het bord zelf verschilt.
  assert.ok(prompts.size >= questions.length + transfer.length - signPrompts)
  const slugs = new Set()
  for (const l of lessons) {
    assert.match(l.slug, /^[a-z][a-z0-9-]+$/)
    assert.ok(!slugs.has(l.slug))
    slugs.add(l.slug)
    assert.ok(l.title && l.short && l.intro)
    assert.ok(l.sections.length >= 3)
    assert.ok(l.remember.length >= 3)
    assert.ok(l.recall.prompt && l.recall.explanation)
    assert.equal(lessonQuestions(l.id).length, 8)
    for (const q of lessonQuestions(l.id)) {
      assert.ok(q.explanation && q.hint && q.choices[q.answer])
      assert.equal(q.choices.length, 3)
      assert.equal(new Set(q.choices).size, 3)
    }
  }
  for (const q of transfer)
    assert.ok(q.explanation && q.choices[q.answer] && new Set(q.choices).size === 3)
})
