import test from 'node:test'
import assert from 'node:assert/strict'
import {
  generateExam,
  scoreExam,
  examPool,
  examSize,
  examMinutes,
  examPass,
  examKijk,
  clock,
} from '../src/exam.js'
import { lessons } from '../src/lessons.js'
import { questions } from '../src/practice.js'

test('het oefenexamen volgt het CBR-formaat: 50 vragen, 30 minuten, 44 goed', () => {
  assert.equal(examSize, 50)
  assert.equal(examMinutes, 30)
  assert.equal(examPass, 44)
})

test('een oefenexamen heeft unieke vragen uit alle lessen en een paar kijkvragen', () => {
  for (let run = 0; run < 100; run++) {
    const exam = generateExam()
    assert.equal(exam.length, examSize)
    assert.equal(new Set(exam.map((q) => q.id)).size, examSize)
    for (const l of lessons)
      assert.ok(
        exam.some((q) => q.topic === l.id),
        'les ' + l.id + ' ontbreekt',
      )
    assert.equal(exam.filter((q) => q.kijk).length, examKijk)
    for (const q of exam) assert.deepEqual([...q.order].sort(), [0, 1, 2])
  }
})

test('de examenpool bevat alle oefenvragen en de weekchecksituaties', () => {
  assert.equal(examPool.length, questions.length + 8)
  for (const q of examPool) {
    assert.equal(q.choices.length, 3)
    assert.ok(q.explanation)
  }
})

test('de uitslag telt goede antwoorden, de norm en de modules', () => {
  const exam = generateExam()
  const good = exam.map((q) => q.answer)
  assert.equal(scoreExam(exam, good).passed, true)
  assert.equal(scoreExam(exam, good).correct, examSize)
  const almost = good.map((a, i) => (i < examSize - examPass + 1 ? null : a))
  assert.equal(scoreExam(exam, almost).passed, false)
  const justEnough = good.map((a, i) => (i < examSize - examPass ? null : a))
  assert.equal(scoreExam(exam, justEnough).passed, true)
  const parts = scoreExam(exam, good).modules
  assert.equal(
    parts.reduce((n, t) => n + t.total, 0),
    examSize,
  )
})

test('de klok toont minuten en seconden', () => {
  assert.equal(clock(1800), '30:00')
  assert.equal(clock(65), '1:05')
  assert.equal(clock(-3), '0:00')
})
