import test from 'node:test'
import assert from 'node:assert/strict'
import { backupText, restoreText, importProgress, cleanProgress } from '../src/backup.js'
import { initial } from '../src/practice.js'
import {
  chatGPTSignInPath,
  chatGPTSignOutPath,
  sameGeneration,
  preserveForSignIn,
  resumeAfterSignIn,
} from '../src/sites-auth.js'

const guest = {
  ...initial,
  started: 40,
  lastLesson: 0,
  cards: { 0: { level: 2, due: 43 } },
  drafts: { 0: [true] },
}
test('kopie bevat alleen onderwijsgegevens, ook bij onbekende velden in browseropslag', () => {
  const data = {
    ...guest,
    email: 'leerling@example.org',
    actor: 'student',
    cards: { 0: { level: 2, due: 43, note: 'persoonlijk' } },
  }
  const text = backupText(data)
  assert.doesNotMatch(text, /persoonlijk|student|@|actor/)
  assert.deepEqual(restoreText(text), cleanProgress(guest))
  assert.deepEqual(importProgress(initial, restoreText(text)), cleanProgress(guest))
})
test('onbekende, onleesbare, lege en ongeldige kopieën wijzigen niets', () => {
  for (const data of [
    null,
    '',
    '{}',
    '[',
    ' '.repeat(24577),
    JSON.stringify({ format: 'rijreflex-1', progress: initial }),
    JSON.stringify({ format: 'rijreflex-1', progress: { ...guest, drafts: { 0: [false, 1] } } }),
  ])
    assert.throws(() => restoreText(data))
  assert.throws(() => cleanProgress({ ...guest, scores: { 26: 3 } }))
  assert.throws(() => cleanProgress({ ...guest, scores: { 0: 9 } }))
  assert.throws(() => cleanProgress({ ...guest, cards: { 0: { level: 1, due: 41, b: 2 } } }))
  assert.throws(() => cleanProgress({ ...guest, conf: [1, 2, 3] }))
  assert.throws(() => cleanProgress({ ...guest, exam: 51 }))
})
test('een kopie bewaart blinde vlekken, zekerheid en het oefenexamen', () => {
  const data = { ...guest, cards: { 0: { level: 1, due: 41, b: 1 } }, conf: [5, 1, 2, 0], exam: 46 }
  const copy = restoreText(backupText(data))
  assert.deepEqual(copy.cards[0], { level: 1, due: 41, b: 1 })
  assert.deepEqual(copy.conf, [5, 1, 2, 0])
  assert.equal(copy.exam, 46)
  const merged = importProgress({ ...guest, scores: { 0: 6 } }, copy)
  assert.equal(merged.exam, 46)
  assert.deepEqual(merged.conf, [5, 1, 2, 0])
})
test('een kopie uit de eerste versie wordt omgerekend naar de nieuwe lessen', () => {
  const old = {
    scores: { 0: 4, 3: 3 },
    cards: { 5: { level: 2, due: 50 } },
    started: 40,
    test: 7,
    week: null,
    lastLesson: 3,
  }
  const copy = restoreText(JSON.stringify({ format: 'rijreflex-1', progress: old }))
  assert.equal(copy.v, 2)
  assert.deepEqual(copy.scores, { 0: 8, 3: 6 })
  assert.deepEqual(copy.cards, old.cards)
  assert.equal(copy.test, 7)
})
test('import behoudt de resultaten, concepten en herhaaltermijnen van het account', () => {
  const existing = { ...guest, scores: { 0: 4 }, drafts: { 1: [true] }, attempts: { 0: 1 }, test: 8 }
  const incoming = {
    ...guest,
    started: 37,
    lastLesson: 2,
    drafts: { 0: [false], 1: [false], 2: [true] },
    test: 6,
    week: 5,
    cards: { 0: { level: 0, due: 37 }, 8: { level: 1, due: 38 } },
  }
  const merged = importProgress(existing, incoming)
  assert.deepEqual(merged.drafts, { 1: [true], 2: [true] })
  assert.deepEqual(merged.scores, { 0: 4 })
  assert.equal(merged.cards[0].level, 2)
  assert.equal(merged.cards[8].level, 1)
  assert.equal(merged.started, 37)
  assert.equal(merged.test, 8)
  assert.equal(merged.week, 5)
  assert.deepEqual(merged, importProgress(merged, incoming))
})
test('aanmelden gebruikt alleen vaste, lokale terugkeerpaden', () => {
  for (const n of ['contact', 'wachtlijst', 'mijn', 'https://example.org', '//example.org', '/../../']) {
    const u = new URL(chatGPTSignInPath(n), 'https://site.test')
    assert.equal(u.pathname, '/signin-with-chatgpt')
    assert.match(u.searchParams.get('return_to'), /^\/\?verder=(contact|wachtlijst|mijn)$/)
  }
  assert.equal(chatGPTSignOutPath(), '/signout-with-chatgpt?return_to=%2F')
})
test('herstel na verlopen sessie is eenmalig en gebonden aan dezelfde leerling en gegevens', () => {
  const items = new Map()
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage')
  Object.defineProperty(globalThis, 'sessionStorage', {
    configurable: true,
    value: {
      setItem: (k, v) => items.set(k, v),
      getItem: (k) => items.get(k),
      removeItem: (k) => items.delete(k),
    },
  })
  try {
    const save = () => preserveForSignIn('alice', { revision: 'a.1', progress: guest }, guest)
    const viewer = { actor: 'alice', revision: 'a.2' }
    assert(save())
    assert.equal(resumeAfterSignIn({ ...viewer, actor: 'bob' }), null)
    save()
    assert.equal(resumeAfterSignIn({ ...viewer, revision: 'b.1' }), null)
    save()
    assert.deepEqual(resumeAfterSignIn(viewer).current, guest)
    assert.equal(resumeAfterSignIn(viewer), null)
    assert(!sameGeneration('a.1', null))
  } finally {
    if (previous) Object.defineProperty(globalThis, 'sessionStorage', previous)
    else delete globalThis.sessionStorage
  }
})
