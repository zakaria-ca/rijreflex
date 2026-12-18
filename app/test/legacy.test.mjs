import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { byKey, questions } from '../src/practice.js'
import { lessons, lessonFromRoute, lessonHref } from '../src/lessons.js'
import { safeProgress } from '../src/progress.js'

const legacy = JSON.parse(readFileSync(new URL('./fixtures/legacy-questions.json', import.meta.url)))

test('de 32 vragen uit de eerste versie houden hun sleutel, les en antwoord', () => {
  assert.equal(legacy.length, 32)
  for (const old of legacy) {
    const q = byKey.get(old.key)
    assert.ok(q, 'vraag ' + old.key + ' ontbreekt')
    assert.equal(q.topic, old.topic)
    assert.equal(q.prompt, old.prompt)
    assert.deepEqual(q.choices, old.choices)
    assert.equal(q.answer, old.answer)
  }
})
test('elke vraag heeft een unieke, vaste sleutel', () => {
  const keys = questions.map((q) => q.key)
  assert.equal(new Set(keys).size, keys.length)
  for (const k of keys) assert.ok(Number.isInteger(k) && k >= 0 && k < 10000)
  // Nieuwe vragen gebruiken nooit een sleutel van een oude vraag van een andere les.
  for (const old of legacy) assert.equal(byKey.get(old.key).topic, old.topic)
})
test('oude herhalingen en scores blijven bruikbaar na de update', () => {
  const cards = Object.fromEntries(legacy.map((q, i) => [q.key, { level: i % 5, due: 200 + i }]))
  const old = {
    scores: { 0: 4, 1: 0, 6: 2 },
    cards,
    started: 190,
    test: null,
    week: null,
    lastLesson: 6,
  }
  const now = safeProgress(old)
  assert.deepEqual(now.cards, cards)
  assert.deepEqual(now.scores, { 0: 8, 1: 0, 6: 4 })
})
test('oude links naar les 1 tot en met 8 openen dezelfde les', () => {
  for (let n = 1; n <= 8; n++) assert.equal(lessonFromRoute('les/' + n), n - 1)
  for (const l of lessons) assert.equal(lessonFromRoute(lessonHref(l.id).slice(1)), l.id)
  assert.equal(lessonFromRoute('les/9'), null)
  assert.equal(lessonFromRoute('les/bestaat-niet'), null)
})
