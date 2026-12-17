import { test, beforeEach, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { spawn, spawnSync } from 'node:child_process'
import { once } from 'node:events'
import { tmpdir } from 'node:os'
import { copyFileSync, mkdtempSync, mkdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'

let workspace, client, server, origin
const email = 'theorie@example.org'
const form = { email, consent: true }
const contact = { email, name: " d'Artagnan ", message: ' Hoe werkt dit?\nBedankt! ' }
const headers = { 'content-type': 'application/json' }
const send = (route, body, options) =>
  fetch(origin + '/api/' + route, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
    ...options,
  })
function cli(args, input) {
  const cmd = spawnSync(process.execPath, ['server.mjs', ...args], {
    ...client,
    encoding: 'utf8',
    input,
  })
  assert.equal(cmd.status, 0, cmd.stderr)
  return cmd.stdout.trim()
}

beforeEach(async () => {
  workspace = mkdtempSync(join(tmpdir(), 'rijreflex-test-'))
  client = { cwd: workspace, env: { ...process.env, PORT: '0', DATA_DIR: join(workspace, 'data') } }
  delete client.env.PUBLIC_ORIGIN
  for (const file of ['server.mjs', 'auth.mjs']) {
    copyFileSync(new URL('../' + file, import.meta.url), join(workspace, file))
  }
  mkdirSync(join(workspace, 'dist'))
  writeFileSync(join(workspace, 'dist/index.html'), '<h1>Test</h1>')
  symlinkSync(join(workspace, 'server.mjs'), join(workspace, 'dist/link.txt'))
  server = spawn(process.execPath, ['server.mjs', '--local'], client)
  const [line] = await once(server.stdout, 'data', { signal: AbortSignal.timeout(5000) })
  origin = 'http://127.0.0.1:' + line.toString().match(/poort (\d+)/)[1]
})

afterEach(async () => {
  if (server?.exitCode === null) {
    server.kill('SIGTERM')
    await once(server, 'exit')
  }
  rmSync(workspace, { recursive: true, force: true })
})

test('serveert alleen publieke bestanden uit de build', async () => {
  const home = await fetch(origin)
  assert.equal(home.status, 200)
  assert.match(home.headers.get('content-type'), /text\/html/)
  assert.equal(await home.text(), '<h1>Test</h1>')
  const head = await fetch(origin + '/index.html?cache=off', { method: 'HEAD' })
  assert.equal(head.status, 200)
  assert.equal(await head.text(), '')
  for (const path of [
    '/data/rijreflex.sqlite',
    '/server.mjs',
    '/link.txt',
    '/.env',
    '/%00.html',
    '/%ZZ',
  ]) {
    assert.ok([400, 404].includes((await fetch(origin + path)).status))
  }
})

test('weigert ongeldige invoer, andere websites en verkeerde verzoektypen', async () => {
  for (const [route, body, options, status] of [
    ['wachtlijst', { email }, {}, 400],
    ['wachtlijst', { ...form, email: 'fout@.' }, {}, 400],
    ['wachtlijst', { ...form, consent: 'true' }, {}, 400],
    ['contact', { ...contact, message: ' ' }, {}, 400],
    ['contact', { ...contact, name: 'a'.repeat(101) }, {}, 400],
    ['contact', { ...contact, message: 'a'.repeat(3001) }, {}, 400],
    ['contact', contact, { body: 'a'.repeat(30000) }, 413],
    ['contact', contact, { headers: {} }, 415],
    ['contact', contact, { body: 'bad json' }, 400],
    ['contact', contact, { headers: { ...headers, 'sec-fetch-site': 'cross-site' } }, 403],
  ]) {
    const response = await send(route, body, options)
    assert.equal(response.status, status)
    assert.ok((await response.json()).error)
  }
  assert.equal((await fetch(origin + '/api/wachtlijst')).status, 405)
  assert.equal(cli(['export', 'alles']), '')
})

test('bewaart de aanmelding één keer en toont geen adressen in antwoorden', async () => {
  for (const variant of [email.toUpperCase(), email]) {
    const response = await send('wachtlijst', { ...form, email: variant })
    assert.equal(response.status, 200)
    assert.deepEqual(await response.json(), { ok: true })
    assert.equal(response.headers.get('cache-control'), 'no-store')
  }
  const record = JSON.parse(cli(['export', 'wachtlijst']))
  assert.equal(record.email, email)
  assert.ok(record.toestemming)
})

test('e-mailadres gericht exporteren en wissen laat overige aanvragen staan', async () => {
  assert.equal((await send('wachtlijst', form)).status, 200)
  const response = await send('contact', contact)
  assert.equal(response.status, 200)
  const second = await send('contact', { ...contact, email: 'tweede@example.org' })
  assert.equal(second.status, 200)
  const records = cli(['export', 'alles', '--email'], email + '\n')
    .split('\n')
    .map((line) => JSON.parse(line))
  assert.equal(records.length, 2)
  assert.equal(records[1].naam, contact.name.trim())
  assert.equal(records[1].bericht, contact.message.trim())
  cli(['wis', 'alles'], email + '\n')
  assert.equal(JSON.parse(cli(['export', 'alles'])).email, 'tweede@example.org')
})

test('opschonen respecteert beide bewaartermijnen', () => {
  const db = new DatabaseSync(join(workspace, 'data', 'rijreflex.sqlite'))
  db.exec(`
    INSERT INTO contact (naam, email, bericht, aangemaakt) VALUES ('Piet', 'oud@example.org', 'oefenvraag', datetime('now', '-91 days'));
    INSERT INTO wachtlijst (email, toestemming, aangemaakt)
      VALUES ('recent@example.org', 'ok', datetime('now', '-179 days')),
             ('oud@example.org', 'ok', datetime('now', '-181 days'));
  `)
  db.close()
  cli(['opschonen'])
  assert.equal(JSON.parse(cli(['export', 'alles'])).email, 'recent@example.org')
})

test('beperkt herhaald posten, ook met zelfgekozen proxyheaders', async () => {
  let response
  for (let i = 1; i <= 21; i++) {
    response = await send('wachtlijst', form, { headers: { ...headers, 'x-real-ip': '192.0.2.' + i } })
    if (response.status === 429) break
    await response.text()
  }
  assert.equal(response.status, 429)
  assert.ok(response.headers.has('retry-after'))
})

const credentials = { email, password: 'Appels-, peren- en bananentaart!' }
function account(route, body, cookie = '', extras = {}) {
  const request = {
    headers: { ...headers, 'x-rijreflex': '1', origin, cookie, ...extras },
    method: route === 'progress' ? 'PUT' : 'POST',
  }
  return send(route, body, request)
}
async function session(cookie = '') {
  const result = await fetch(origin + '/api/session', { headers: { cookie } })
  assert.equal(result.status, 200)
  assert.equal(result.headers.get('cache-control'), 'no-store')
  return result.json()
}
function cookieFrom(response) {
  const cookie = response.headers.get('set-cookie')
  assert.match(
    cookie,
    /^__Host-rijreflex=[\w-]{43}; Path=\/; HttpOnly; Secure; SameSite=Lax; Max-Age=1209600$/,
  )
  return cookie.split(';')[0]
}

test('account vereist eigen website, aangepaste header, JSON, geldige invoer en sessie voor opslag', async () => {
  for (const [options, status] of [
    [{ 'x-rijreflex': '' }, 403],
    [{ 'content-type': 'text/plain' }, 415],
    [{ origin: 'https://ander.example.org' }, 403],
    [{ origin: 'null' }, 403],
    [{ 'sec-fetch-site': 'cross-site' }, 403],
    [{ 'sec-fetch-site': 'same-site' }, 403],
  ]) {
    assert.equal((await account('register', credentials, '', options)).status, status)
  }
  for (const password of ['test', ' '.repeat(24), 'x'.repeat(129), null, ['wachtwoord']]) {
    assert.equal((await account('register', { email, password })).status, 400)
  }
  assert.equal((await account('progress', { email, progress: { lesson: 3 } })).status, 401)
  assert.equal((await account('delete', { password: credentials.password })).status, 401)
})

test('inloggen, voortgang, uitloggen, opvragen en account verwijderen met gescheiden formulierdata', async () => {
  const guest = { ok: true, email: null, progress: null, revision: null }
  assert.deepEqual(await session(), guest)
  await send('wachtlijst', form)
  const created = await account('register', credentials)
  assert.equal(created.status, 200)
  const cookie = cookieFrom(created)
  const { recoveryCode, ...profile } = await created.json()
  assert.match(recoveryCode, /^[0-9A-F]{4}(-[0-9A-F]{4}){7}$/)
  assert.deepEqual(profile, { ok: true, email, progress: null, revision: null })
  assert.equal((await account('register', credentials)).status, 400)
  assert.deepEqual(await session(cookie), profile)
  // Form administration must never expose or remove account data for the same address.
  assert.equal(JSON.parse(cli(['export', 'alles', '--email'], email + '\n')).formulier, 'wachtlijst')
  cli(['wis', 'alles'], email + '\n')
  assert.equal(cli(['export', 'alles']), '')
  assert.deepEqual(await session(cookie), profile)
  await send('wachtlijst', form)

  const db = new DatabaseSync(join(workspace, 'data', 'rijreflex.sqlite'))
  const row = db.prepare('SELECT * FROM accounts').get()
  assert.equal(row.password_hash.length, 32)
  assert.equal(row.recovery_hash.length, 32)
  assert.equal(row.salt.length, 16)
  assert.equal(db.prepare('SELECT token_hash FROM sessions').get().token_hash.length, 32)
  assert.equal((await account('progress', { email, revision: null, progress: [] }, cookie)).status, 400)
  assert.equal(
    (await account('progress', { email, revision: null, progress: { key: 'a'.repeat(25000) } }, cookie))
      .status,
    413,
  )
  const progress = { lessons: { 1: 3 }, scores: [1, 2, 3] }
  const first = await account('progress', { email, revision: null, progress }, cookie)
  assert.equal(first.status, 200)
  const { revision } = await first.json()
  assert.match(revision, /^[\w-]{43}$/)
  for (const stale of [undefined, 'oud@example.org', email.toUpperCase()]) {
    for (const [route, body] of [
      ['progress', { email: stale, revision: null, progress: {} }],
      ['delete', { email: stale, password: credentials.password }],
    ]) {
      const failure = await account(route, body, cookie)
      assert.equal(failure.status, 409)
      assert.deepEqual(await failure.json(), { error: 'Je account is gewijzigd. Vernieuw de pagina.' })
    }
  }
  assert.deepEqual(await session(cookie), { ...profile, progress, revision })
  assert.equal((await account('logout', {}, cookie)).status, 200)
  assert.deepEqual(await session(cookie), guest)
  assert.equal((await account('progress', { email, progress }, cookie)).status, 401)

  const wrong = await account('login', { email, password: 'Een fout wachtwoord' })
  const unknown = await account('login', { ...credentials, email: 'nieuw@example.org' })
  assert.equal(wrong.status, 401)
  assert.deepEqual(await wrong.json(), await unknown.json())
  const login = await account('login', credentials)
  const nextCookie = cookieFrom(login)
  assert.notEqual(cookie, nextCookie)
  assert.deepEqual(await login.json(), { ...profile, progress, revision })
  assert.equal(
    (await account('delete', { email, password: 'Een fout wachtwoord' }, nextCookie)).status,
    401,
  )
  assert.equal((await account('delete', credentials, nextCookie)).status, 200)
  assert.deepEqual(await session(nextCookie), guest)
  for (const table of ['accounts', 'sessions'])
    assert.equal(db.prepare('SELECT * FROM ' + table).get(), undefined)
  assert.equal(JSON.parse(cli(['export', 'alles'])).email, email)
  db.close()
})

test('gelijktijdige lessen overschrijven elkaar niet en kunnen worden samengevoegd', async () => {
  const cookie = cookieFrom(await account('register', credentials))
  const second = cookieFrom(await account('login', credentials))
  assert.equal((await account('progress', { email, progress: {} }, cookie)).status, 400)
  assert.equal((await account('progress', { email, revision: 1, progress: {} }, cookie)).status, 400)
  const changes = [{ cards: { 0: { level: 1 } } }, { cards: { 4: { level: 0 } } }]
  const results = await Promise.all(
    [cookie, second].map((sessionCookie, i) =>
      account('progress', { email, revision: null, progress: changes[i] }, sessionCookie),
    ),
  )
  assert.deepEqual(results.map((r) => r.status).sort(), [200, 409])
  const winner = results.findIndex((r) => r.status === 200)
  const saved = await results[winner].json()
  assert.match(saved.revision, /^[\w-]{43}$/)
  const conflict = await results[1 - winner].json()
  assert.deepEqual(conflict, {
    error: 'Je voortgang is intussen gewijzigd.',
    revision: saved.revision,
    progress: changes[winner],
  })
  const progress = { cards: { ...conflict.progress.cards, ...changes[1 - winner].cards } }
  const retry = await account('progress', { email, revision: conflict.revision, progress }, second)
  assert.equal(retry.status, 200)
  const { revision } = await retry.json()
  assert.notEqual(revision, saved.revision)
  assert.deepEqual(await session(cookie), { ok: true, email, revision, progress })
  const stale = await account('progress', { email, revision: saved.revision, progress: {} }, cookie)
  assert.equal(stale.status, 409)
  assert.equal((await stale.json()).revision, revision)
  assert.deepEqual(await session(second), { ok: true, email, revision, progress })
})

test('slechts één gelijktijdige herstelpoging slaagt, trekt sessies in en vervangt wachtwoord en herstelcode', async () => {
  const response = await account('register', credentials)
  const cookie = cookieFrom(response)
  const { recoveryCode } = await response.json()
  const secondCookie = cookieFrom(await account('login', credentials))
  const progress = { answer: 42 }
  const saved = await account('progress', { email, revision: null, progress }, cookie)
  const { revision } = await saved.json()
  assert.ok(revision)
  const reset = { email, recoveryCode, password: 'heel anders dan de vorige' }
  const both = await Promise.all([account('reset', reset), account('reset', reset)])
  assert.deepEqual(both.map((r) => r.status).sort(), [200, 401])
  const result = both.find((r) => r.status === 200)
  const updated = await result.json()
  assert.notEqual(updated.recoveryCode, recoveryCode)
  assert.deepEqual(updated.progress, progress)
  assert.equal(updated.revision, revision)
  assert.equal((await session(cookieFrom(result))).email, email)
  assert.equal((await session(cookie)).email, null)
  assert.equal((await session(secondCookie)).email, null)
  assert.equal((await account('login', credentials)).status, 401)
  assert.equal((await account('login', { email, password: reset.password })).status, 200)
})

test('sessies en inactieve accounts verlopen en beperken misbruik los van de formulieren', async () => {
  const cookie = cookieFrom(await account('register', credentials))
  const db = new DatabaseSync(join(workspace, 'data', 'rijreflex.sqlite'))
  db.exec('UPDATE sessions SET expires=unixepoch()-1')
  assert.equal((await session(cookie)).email, null)
  for (let i = 0; i < 11; i++) await account('login', { email, password: 'kort' })
  assert.equal((await account('login', credentials)).status, 429)
  assert.equal((await send('wachtlijst', form)).status, 200)
  db.exec("UPDATE accounts SET last_active=unixepoch('now', '-25 months')")
  cli(['opschonen'])
  assert.equal(db.prepare('SELECT * FROM accounts').get(), undefined)
  assert.equal(db.prepare('SELECT * FROM sessions').get(), undefined)
  db.close()
})
