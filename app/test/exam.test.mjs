import test from 'node:test'
import assert from 'node:assert/strict'
import { generateExam, scoreExam, examPool, examSize, examPass, clock } from '../src/exam.js'

test('een oefenexamen heeft unieke vragen uit alle onderwerpen', () => {
  for (let run = 0; run < 50; run++) {
    const exam = generateExam()
    assert.equal(exam.length, examSize)
    assert.equal(new Set(exam.map((q) => q.id)).size, examSize)
    for (let t = 0; t < 8; t++) assert.ok(exam.filter((q) => q.topic === t).length >= 3)
    for (const q of exam) assert.deepEqual([...q.order].sort(), [0, 1, 2])
  }
})

test('de examenpool bevat oefenvragen en weekchecksituaties', () => {
  assert.equal(examPool.length, 40)
  for (const q of examPool) {
    assert.equal(q.choices.length, 3)
    assert.ok(q.explanation)
  }
})

test('de uitslag telt goede antwoorden en de norm', () => {
  const exam = generateExam()
  const good = exam.map((q) => q.answer)
  assert.equal(scoreExam(exam, good).passed, true)
  assert.equal(scoreExam(exam, good).correct, examSize)
  const almost = good.map((a, i) => (i < examSize - examPass + 1 ? null : a))
  assert.equal(scoreExam(exam, almost).passed, false)
  const topics = scoreExam(exam, good).topics
  assert.equal(
    topics.reduce((n, t) => n + t.total, 0),
    examSize,
  )
})

test('de klok toont minuten en seconden', () => {
  assert.equal(clock(1200), '20:00')
  assert.equal(clock(65), '1:05')
  assert.equal(clock(-3), '0:00')
})
