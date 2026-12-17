import test from 'node:test'
import assert from 'node:assert/strict'
import { guestStore } from '../src/guest.js'
import { initial, questions } from '../src/practice.js'
import { answerChange } from '../src/progress.js'

const lesson = (n, previous = [], correct = true, score, attempt) =>
  answerChange(
    { mode: 'les', n, score, attempt, items: questions.slice(4 * n, 4 * n + 4) },
    previous,
    correct,
    10,
  )
function storage() {
  let value = null
  return {
    getItem: () => value,
    setItem(key, next) {
      if (this.full) throw new Error('Vol')
      value = next
    },
    removeItem() {
      value = null
    },
  }
}

test('Beide tabbladen lezen de nieuwste gastversie onder het slot', async () => {
  const local = storage()
  const a = guestStore(() => local)
  const b = guestStore(() => local)
  await Promise.all([a.save(lesson(0), initial), b.save(lesson(1), initial)])
  assert.deepEqual(a.value().drafts, { 0: [true], 1: [true] })
  assert.deepEqual(b.value(), a.value())
  const conflict = await a.save(lesson(0, [], false), initial)
  assert.ok(conflict.reset)
  assert.deepEqual(conflict.value.drafts, { 0: [true], 1: [true] })
})

test('Een al afgeronde les kan alleen opnieuw beginnen vanuit de actuele score', async () => {
  const local = storage()
  const guest = guestStore(() => local)
  for (let i = 0; i < 4; i++) await guest.save(lesson(0, Array(i).fill(true)), guest.value())
  const stale = await guest.save(lesson(0), guest.value())
  assert.ok(stale.reset)
  assert.equal(stale.value.scores[0], 4)
  assert.deepEqual(guest.value().drafts, {})
  const retry = await guest.save(lesson(0, [], false, 4, 1), guest.value())
  assert.deepEqual(retry.value.drafts, { 0: [false] })
})

test('Wissen vanuit een ander venster en een sessiewissel blokkeren oude schrijfacties', async () => {
  const local = storage()
  const guest = guestStore(() => local)
  const { value } = await guest.save(lesson(0), initial)
  local.removeItem()
  assert.ok((await guest.save(lesson(0, [true]), value)).reset)
  assert.equal(await guest.save(lesson(1), initial, () => false), undefined)
  assert.equal(local.getItem(), null)
})

test('Gevulde opslag houdt de les tijdelijk bij en hervat opslaan zodra er ruimte is', async () => {
  const local = storage()
  const guest = guestStore(() => local)
  local.full = true
  const a = await guest.save(lesson(0), initial)
  const b = await guest.save(lesson(0, [true]), a.value)
  assert.match(b.message, /tabblad open/)
  assert.deepEqual(guest.value().drafts, { 0: [true, true] })
  local.full = false
  const c = await guest.save(lesson(0, [true, true]), b.value)
  assert.equal(c.message, '')
  assert.deepEqual(JSON.parse(local.getItem()), c.value)
})

test('Geblokkeerde opslag houdt de antwoorden in dit tabblad tot de leerling wist', async () => {
  const guest = guestStore(() => {
    throw Error('Geen toegang')
  })
  for (let i = 0; i < 4; i++) await guest.save(lesson(0, Array(i).fill(true)), guest.value())
  assert.equal(guest.value().scores[0], 4)
  await guest.save(initial, guest.value())
  assert.equal(guest.value().started, null)
})

test('Bij een gastimport verdwijnt alleen de daadwerkelijk overgezette kopie', async () => {
  const local = storage()
  const a = guestStore(() => local)
  const b = guestStore(() => local)
  const first = await a.save(lesson(0), initial)
  const latest = await b.save(lesson(1), initial)
  assert.equal(await a.removeImported(first.value), false)
  assert.deepEqual(a.value(), latest.value)
  assert.equal(await a.removeImported(latest.value), true)
  assert.equal(local.getItem(), null)
})

test('Een tijdelijke kopie kan nieuwer werk uit een ander tabblad niet overschrijven', async () => {
  const local = storage()
  const guest = guestStore(() => local)
  local.full = true
  await guest.save(lesson(0), initial)
  local.full = false
  const other = guestStore(() => local)
  await other.save(lesson(1), initial)
  const next = await guest.save(lesson(0, [true]), guest.value())
  assert.match(next.message, /tabblad open/)
  assert.equal(await guest.removeImported(next.value), false)
  assert.deepEqual(other.value().drafts, { 1: [true] })
})
