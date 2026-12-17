import test from 'node:test'
import assert from 'node:assert/strict'
import { initial, questions } from '../src/practice.js'
import { answered } from '../src/progress.js'
import { accountSync, mergeProgress } from '../src/sync.js'
const profile = { email: 'cursist@example.org', progress: null, revision: null }
const saveLesson = (base, n, answers = [true]) =>
  answered(base, { mode: 'les', n, items: questions.slice(n * 4, n * 4 + 4) }, answers, 900)
const defaults = {
  onMerge() {},
  onError(e) {
    throw e
  },
  onSaved() {},
}

test('Versieconflict voegt gelijktijdige lessen samen en bewaart de eerste oefendag', async () => {
  const remote = { ...saveLesson(initial, 0), started: 895 }
  const local = saveLesson(initial, 1)
  let calls = 0,
    display
  const queue = accountSync(profile, {
    ...defaults,
    onMerge(p) {
      display = p
    },
    async write(data) {
      calls++
      if (calls === 1) {
        assert.equal(data.revision, null)
        throw Object.assign(Error(), { status: 409, latest: { progress: remote, revision: 'B' } })
      }
      assert.equal(data.revision, 'B')
      assert.deepEqual(data.progress.cards, { ...local.cards, ...remote.cards })
      assert.deepEqual(data.progress.drafts, { 0: [true], 1: [true] })
      assert.equal(data.progress.started, 895)
      assert.deepEqual(display, data.progress)
      return { revision: 'C' }
    },
  })
  await queue.save(local)
  assert.equal(calls, 2)
  assert.ok(await queue.wait())
})
test('Opslaan tijdens vertraagde aanvraag houdt de nieuwste resultaten vast', async () => {
  const first = saveLesson(initial, 0)
  const second = saveLesson(first, 0, [true, true])
  const calls = []
  const gate = Promise.withResolvers()
  const queue = accountSync(profile, {
    ...defaults,
    async write({ progress, revision }) {
      calls.push([progress, revision])
      await gate.promise
      return { revision: 'saved' }
    },
  })
  queue.save(first)
  queue.save(second)
  gate.resolve()
  assert.ok(await queue.wait())
  assert.deepEqual(calls, [
    [first, null],
    [second, 'saved'],
  ])
})
test('Verlopen sessie kan hersteld worden zonder verlies of overdracht aan een ander account', async () => {
  let failed, stored
  const queue = accountSync(profile, {
    ...defaults,
    onError(e) {
      failed = e.status
    },
    async write(data) {
      if (!failed) throw Object.assign(Error(), { status: 401 })
      stored = data
      return { revision: 'ok' }
    },
  })
  await queue.save(saveLesson(initial, 1))
  assert.equal(failed, 401)
  assert.equal(await queue.wait(), false)
  await assert.rejects(queue.reconnect({ ...profile, email: 'ander@example.org' }))
  assert.equal(stored, undefined)
  await queue.reconnect({ ...profile, progress: saveLesson(initial, 0), revision: 'nieuw' })
  assert.equal(stored.revision, 'nieuw')
  assert.deepEqual(Object.keys(stored.progress.cards), ['0', '4'])
  assert.ok(await queue.wait())
})
test('Een ander account met HTTP 409 krijgt geen automatische nieuwe poging', async () => {
  let calls = 0,
    errors = 0
  const queue = accountSync(profile, {
    ...defaults,
    onError() {
      errors++
    },
    async write() {
      calls++
      throw Object.assign(Error(), { status: 409 })
    },
  })
  await queue.save(saveLesson(initial, 1))
  assert.equal(calls, 1)
  assert.equal(errors, 1)
  assert.equal(await queue.wait(), false)
})

test('Een laat eerste antwoord kan een afgeronde accountles niet heropenen', async () => {
  const local = saveLesson(initial, 0, [false])
  const finished = [1, 2, 3, 4].reduce((p, count) => saveLesson(p, 0, Array(count).fill(true)), initial)
  let calls = 0,
    display,
    collisions
  const queue = accountSync(profile, {
    ...defaults,
    onMerge(value, blocked) {
      display = value
      collisions = blocked
    },
    async write() {
      calls++
      if (calls === 1)
        throw Object.assign(Error(), {
          status: 409,
          latest: { progress: finished, revision: 'finished' },
        })
      return { revision: 'unexpected' }
    },
  })
  await queue.save(local)
  assert.deepEqual(display, finished)
  assert.deepEqual(collisions, [0])
  assert.equal(calls, 1)
  assert.equal(await queue.wait(), true)
})

test('Een botsing in een lopende accountles spaart ook de andere lokale les', async () => {
  const remote = saveLesson(saveLesson(initial, 1), 1, [true, false])
  const local = saveLesson(saveLesson(initial, 1, [false]), 3)
  let saved, collision
  const queue = accountSync(profile, {
    ...defaults,
    onSaved(blocked) {
      collision = blocked
    },
    async write(request) {
      if (request.revision === null)
        throw Object.assign(Error(), { status: 409, latest: { progress: remote, revision: 'next' } })
      saved = request.progress
      return { revision: 'ok' }
    },
  })
  await queue.save(local)
  assert.deepEqual(saved.drafts, { 1: [true, false], 3: [true] })
  assert.deepEqual(saved.cards[4], remote.cards[4])
  assert.deepEqual(saved.cards[12], local.cards[12])
  assert.equal(saved.lastLesson, 3)
  assert.deepEqual(collision, [1])
})

test('Dezelfde eindscore op een nieuwe poging blijft beschermd tegen een verouderde start', () => {
  const base = saveLesson(initial, 0, [true, true, true, true])
  const remote = saveLesson(base, 0, [true, true, true, true])
  const local = saveLesson(base, 0, [false])
  assert.deepEqual(mergeProgress(base, local, remote), remote)
})

test('Een langer, overeenkomend concept en een lokaal voltooide reeks gaan niet verloren', () => {
  const remote = saveLesson(initial, 0, [true])
  const partial = saveLesson(remote, 0, [true, true])
  const local = saveLesson(partial, 0, [true, true, true, false])
  assert.deepEqual(mergeProgress(initial, partial, remote), partial)
  assert.deepEqual(mergeProgress(initial, local, remote), local)
})
