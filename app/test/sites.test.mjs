import test from 'node:test'
import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { readFileSync } from 'node:fs'
import { respond } from '../worker/web.js'
import { initial } from '../src/practice.js'
import { answerChange } from '../src/progress.js'
import { questions } from '../src/practice.js'
import { accountSync } from '../src/sync.js'

// Reuse the production migration against an empty, process-local SQLite database.
function localDB(t) {
  const sql = new DatabaseSync(':memory:')
  sql.exec(readFileSync(new URL('../drizzle/0000_learner.sql', import.meta.url), 'utf8'))
  t.after(() => sql.close())
  const db = {
    prepare(stmt) {
      return {
        bind(...values) {
          const q = sql.prepare(stmt)
          return {
            first: () => q.get(...values),
            run: () => ({ meta: q.run(...values) }),
            all: () => ({ results: q.all(...values) }),
          }
        },
      }
    },
    batch(statements) {
      sql.exec('BEGIN')
      try {
        const results = statements.map((x) => x.all())
        sql.exec('COMMIT')
        return results
      } catch (e) {
        sql.exec('ROLLBACK')
        throw e
      }
    },
  }
  async function call(op, user, body, options = {}) {
    const headers = {
      'X-Rijreflex': '1',
      Origin: 'https://school.test',
      'Sec-Fetch-Site': 'same-origin',
      'Content-Type': 'application/json',
    }
    if (user) {
      headers['oai-authenticated-user-id'] = user
      headers['oai-authenticated-user-email'] = user + '@example.org'
    }
    const request = new Request('https://school.test/api/' + op, {
      headers: { ...headers, ...options.headers },
      method: options.method ?? (body === undefined ? 'GET' : op === 'progress' ? 'PUT' : 'POST'),
      body: typeof body === 'string' ? body : JSON.stringify(body),
    })
    const r = await respond(request, db, {})
    assert.equal(r.status, options.status ?? 200, op + ' / ' + r.status)
    assert.match(r.headers.get('Cache-Control'), /no-store/)
    assert.equal(r.headers.get('Access-Control-Allow-Origin'), null)
    return r.json()
  }
  return { call, sql }
}
const lesson = (n) =>
  answerChange({ mode: 'les', n, items: questions.slice(n * 4, n * 4 + 4) }, [], true, 100)
const progress = lesson(0)(initial)
test('een gast ziet geen account en kan niet schrijven, ook niet via een meegegeven formulieradres', async (t) => {
  const { call } = localDB(t)
  assert.deepEqual(await call('session'), { ok: true, actor: null })
  for (const op of ['progress', 'delete', 'contact', 'wachtlijst', 'afmelden']) {
    await call(
      op,
      null,
      { email: 'proef@example.org' },
      { status: 401, headers: { 'oai-authenticated-user-email': 'proef@example.org' } },
    )
  }
  await call('session', 'een', undefined, { status: 403, headers: { 'X-Rijreflex': '' } })
  await call('register', 'een', {}, { status: 404 })
  await call('contact', 'een', undefined, { status: 405 })
})
test('alle schrijfacties vereisen een verzoek van de eigen site, juiste methode en begrensde invoer', async (t) => {
  const { call } = localDB(t)
  for (const op of ['progress', 'delete', 'contact', 'wachtlijst', 'afmelden']) {
    await call(op, 'een', {}, { status: 403, headers: { Origin: 'https://ander.test' } })
    await call(op, 'een', {}, { status: 403, headers: { 'Sec-Fetch-Site': 'cross-site' } })
    await call(op, 'een', {}, { status: 415, headers: { 'Content-Type': 'text/plain' } })
    await call(op, 'een', 'x'.repeat(25000), { status: 413 })
    await call(op, 'een', 'null', { status: 400 })
    await call(op, 'een', 'invalid', { status: 400 })
  }
})
test('eigenaarschap volgt het account, nooit het e-mailadres of het meegestuurde kenmerk', async (t) => {
  const { call, sql } = localDB(t)
  const { actor } = await call('session', 'een')
  const sameEmail = await call('session', 'twee', undefined, {
    headers: { 'oai-authenticated-user-email': 'een@example.org' },
  })
  assert.notEqual(actor, sameEmail.actor)
  const write = { actor, progress: { ...progress, email: 'niets@example.org' }, revision: null }
  const { revision } = await call('progress', 'een', write)
  await call('progress', 'twee', { ...write, revision }, { status: 409 })
  await call('delete', 'twee', { actor, confirm: true }, { status: 409 })
  const profile = await call('session', 'een')
  assert.equal(profile.revision, revision)
  assert.equal((await call('session', 'twee')).progress, null)
  assert.equal(profile.progress.drafts[0][0], true)
  assert.doesNotMatch(JSON.stringify(sql.prepare('SELECT * FROM learner').all()), /@|email|niets/)
})
test('ongeldige voortgang of een verkeerde revisie kan niets opslaan', async (t) => {
  const { call } = localDB(t)
  const { actor } = await call('session', 'een')
  await call('progress', 'een', { actor, progress, revision: 'onbekend' }, { status: 400 })
  await call(
    'progress',
    'een',
    { actor, progress: { ...progress, test: 15 }, revision: null },
    { status: 400 },
  )
  await call('progress', 'een', { actor, progress: initial, revision: null }, { status: 400 })
  assert.equal((await call('session', 'een')).progress, null)
})
test('twee apparaten kunnen verschillende lessen combineren en een achterhaald antwoord blijft geblokkeerd', async (t) => {
  const { call } = localDB(t)
  const user = await call('session', 'een')
  const { actor } = user
  const staging = { actor, progress, revision: null }
  await call('progress', 'een', staging)
  let current,
    attempts = 0
  const queue = accountSync(
    { ...user, email: actor },
    {
      async write({ revision, progress }) {
        const result = await call(
          'progress',
          'een',
          { actor, progress, revision },
          { status: attempts++ === 0 ? 409 : 200 },
        )
        if (result.error) throw Object.assign(Error(), { status: 409, latest: result })
        return result
      },
      onMerge(p) {
        current = p
      },
      onError(e) {
        throw e
      },
      onSaved() {},
    },
  )
  await queue.save(lesson(1)(initial))
  assert.equal(attempts, 2)
  assert.deepEqual(current.drafts, { 0: [true], 1: [true] })
  assert.deepEqual((await call('session', 'een')).progress.drafts, current.drafts)
  const late = await call('progress', 'een', staging, { status: 409 })
  assert.deepEqual(late.progress.drafts, current.drafts)
})
test('afmelden, verwijderen en opnieuw beginnen laten geen oude kopie van een ander apparaat toe', async (t) => {
  const { call, sql } = localDB(t)
  const { actor } = await call('session', 'een')
  const s = { actor, revision: null, progress }
  const first = await call('progress', 'een', s)
  await call('wachtlijst', 'een', { actor, consent: true })
  await call('wachtlijst', 'een', { actor, consent: true })
  assert.equal(sql.prepare('SELECT count(*) AS n FROM wachtlijst').get().n, 1)
  await call('afmelden', 'een', { actor })
  assert.equal((await call('session', 'een')).subscribed, false)
  await call('wachtlijst', 'een', { actor, consent: true })
  await call('contact', 'een', { actor, consent: true, message: 'Een oefenvraag.' })
  await call('delete', 'een', { actor }, { status: 400 })
  await call('delete', 'een', { actor, confirm: true })
  for (const table of ['learner', 'contact', 'wachtlijst'])
    assert.equal(sql.prepare('SELECT count(*) AS n FROM ' + table).get().n, 0)
  const old = { ...s, revision: first.revision }
  assert(!('progress' in (await call('progress', 'een', old, { status: 409 }))))
  await call('progress', 'een', s)
  assert(!('progress' in (await call('progress', 'een', old, { status: 409 }))))
})
test('formulieren gebruiken het aangemelde adres en controleren toestemming, limiet en verval', async (t) => {
  const { call, sql } = localDB(t)
  const { actor } = await call('session', 'een')
  const info = { actor, consent: true, message: 'Testbericht', email: 'ander@example.org' }
  await call('contact', 'een', { actor, message: 'Test' }, { status: 400 })
  await call('wachtlijst', 'een', { actor }, { status: 400 })
  await call('contact', 'een', { ...info, message: ' ' }, { status: 400 })
  await call('contact', 'een', { ...info, message: 'a'.repeat(3001) }, { status: 400 })
  for (let n = 0; n < 5; n++) await call('contact', 'een', info)
  await call('contact', 'een', info, { status: 429 })
  await call('wachtlijst', 'een', info)
  assert.equal(sql.prepare('SELECT email FROM contact').get().email, 'een@example.org')
  assert.equal(sql.prepare('SELECT email FROM wachtlijst').get().email, 'een@example.org')
  await call('progress', 'een', { actor, progress, revision: null })
  sql.exec(
    'UPDATE contact SET created_at=0;UPDATE wachtlijst SET created_at=0;UPDATE learner SET updated_at=0;',
  )
  const profile = await call('session', 'een')
  assert.equal(profile.progress, null)
  assert.equal(profile.subscribed, false)
  assert.equal(sql.prepare('SELECT count(*) AS n FROM contact').get().n, 0)
})
test('de webserver levert alleen webbestanden en geen projectgegevens', async () => {
  const assets = { '/index.html': ['text/html', btoa('Rijreflex')] }
  const fetch = (path) => respond(new Request('https://site.test' + path), null, assets)
  const root = await fetch('/')
  assert.equal(await root.text(), 'Rijreflex')
  assert.match(root.headers.get('Content-Security-Policy'), /frame-ancestors 'none'/)
  for (const path of [
    '/.openai/hosting.json',
    '/drizzle/0000_learner.sql',
    '/server/index.js',
    '/data/rijreflex.sqlite',
  ])
    assert.equal((await fetch(path)).status, 404)
})
