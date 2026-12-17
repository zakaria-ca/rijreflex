import { getChatGPTUser } from './identity.js'
import { cleanProgress } from '../src/backup.js'

const methods = new Map([
  ['session', 'GET'],
  ['progress', 'PUT'],
  ['contact', 'POST'],
  ['wachtlijst', 'POST'],
  ['afmelden', 'POST'],
  ['delete', 'POST'],
])
const day = 86400
const maxBody = 24576
const changed = 'Je sessie of je gegevens zijn gewijzigd. Vernieuw de pagina.'
const fail = (status, error, extra) =>
  Response.json({ error, ...extra }, { status, headers: { 'Cache-Control': 'private, no-store' } })
const ok = (extra) =>
  Response.json({ ok: true, ...extra }, { headers: { 'Cache-Control': 'private, no-store' } })
const oversized = () => fail(413, 'Dit bestand of bericht is te groot.')
const invalid = () => fail(400, 'Controleer je invoer en probeer het opnieuw.')

async function input(request) {
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json')
    return fail(415, 'Gebruik het formulier in Rijreflex.')
  if (Number(request.headers.get('content-length')) > maxBody) return oversized()
  if (!request.body) return invalid()
  const reader = request.body.getReader(),
    decoder = new TextDecoder('utf-8', { fatal: true })
  let total = 0,
    text = ''
  try {
    while (true) {
      const { value, done } = await reader.read()
      if (done) break
      total += value.byteLength
      if (total > maxBody) {
        await reader.cancel()
        return oversized()
      }
      text += decoder.decode(value, { stream: true })
    }
    const data = JSON.parse(text + decoder.decode())
    if (!data || typeof data !== 'object' || Array.isArray(data)) return invalid()
    return data
  } catch {
    return invalid()
  }
}

function profile(record) {
  return { revision: record?.revision ?? null, progress: record ? JSON.parse(record.progress) : null }
}
const selectProfile = 'SELECT revision,progress FROM learner WHERE actor=? AND updated_at>?'
function readProfile(db, actor, now) {
  return db
    .prepare(selectProfile)
    .bind(actor, now - 365 * day)
    .first()
}

async function save(db, actor, body, now) {
  if (
    body.revision !== null &&
    (typeof body.revision !== 'string' || !/^[a-f0-9-]{36}\.[a-f0-9-]{36}$/.test(body.revision))
  )
    return invalid()
  let value
  try {
    value = JSON.stringify(cleanProgress(body.progress))
  } catch {
    return invalid()
  }
  const generation = body.revision?.split('.')[0] || crypto.randomUUID()
  const revision = generation + '.' + crypto.randomUUID()
  // Only one writer can apply the change. Updating never inserts a deleted record.
  const statement =
    body.revision === null
      ? db
          .prepare(
            'INSERT INTO learner(actor,revision,progress,updated_at) VALUES (?,?,?,?) ON CONFLICT(actor) DO NOTHING',
          )
          .bind(actor, revision, value, now)
      : db
          .prepare(
            'UPDATE learner SET revision=?,progress=?,updated_at=? WHERE actor=? AND revision=? AND updated_at>?',
          )
          .bind(revision, value, now, actor, body.revision, now - 365 * day)
  const result = await statement.run()
  if (result.meta.changes === 1) return ok({ revision })
  const latest = await readProfile(db, actor, now)
  if (!latest || (body.revision !== null && !latest.revision.startsWith(generation + '.')))
    return fail(409, changed)
  return fail(409, 'Er is intussen verder geoefend. De lessen worden samengevoegd.', profile(latest))
}

export async function handleAPI(request, db) {
  const url = new URL(request.url)
  const op = url.pathname.slice('/api/'.length)
  if (!methods.has(op)) return fail(404, 'Onbekende aanvraag.')
  if (request.method !== methods.get(op)) return fail(405, 'Onjuiste aanvraag.')
  const site = request.headers.get('sec-fetch-site'),
    origin = request.headers.get('origin')
  if (
    request.headers.get('x-rijreflex') !== '1' ||
    (site && site !== 'same-origin') ||
    (origin && origin !== url.origin) ||
    (request.method !== 'GET' && !origin)
  )
    return fail(403, 'Open de leeromgeving van Rijreflex om dit te doen.')
  const user = await getChatGPTUser(request)
  if (!user)
    return op === 'session' ? ok({ actor: null }) : fail(401, 'Log opnieuw in met hetzelfde account.')
  const { actor, email } = user
  const now = Math.floor(Date.now() / 1000)
  if (op === 'session') {
    // The database is dedicated to this Site. Remove expired rows on authenticated use.
    const rows = await db.batch([
      db.prepare('DELETE FROM learner WHERE updated_at<=?').bind(now - 365 * day),
      db.prepare('DELETE FROM contact WHERE created_at<=?').bind(now - 90 * day),
      db.prepare('DELETE FROM wachtlijst WHERE created_at<=?').bind(now - 180 * day),
      db.prepare(selectProfile).bind(actor, now - 365 * day),
      db.prepare('SELECT 1 FROM wachtlijst WHERE actor=?').bind(actor),
    ])
    return ok({ actor, email, ...profile(rows[3].results[0]), subscribed: rows[4].results.length !== 0 })
  }
  const body = await input(request)
  if (body instanceof Response) return body
  // The client must still be signed in as the same person. Never take the owner from a form.
  if (body.actor !== actor) return fail(409, changed)
  if (op === 'progress') return save(db, actor, body, now)
  if (op === 'delete') {
    if (body.confirm !== true) return invalid()
    await db.batch(
      ['learner', 'contact', 'wachtlijst'].map((table) =>
        db.prepare('DELETE FROM ' + table + ' WHERE actor=?').bind(actor),
      ),
    )
    return ok()
  }
  if (op === 'afmelden') {
    await db.prepare('DELETE FROM wachtlijst WHERE actor=?').bind(actor).run()
    return ok()
  }
  if (!email) return fail(400, 'Je aangemelde account heeft geen beschikbaar e-mailadres.')
  if (body.consent !== true)
    return fail(400, 'Geef eerst toestemming voor het gebruik van je e-mailadres.')
  if (op === 'wachtlijst') {
    await db
      .prepare(
        'INSERT INTO wachtlijst(actor,email,consent,created_at) VALUES(?,?,?,?) ON CONFLICT(actor) DO NOTHING',
      )
      .bind(actor, email, 'Eenmalig bericht over Rijreflex Compleet, versie 1', now)
      .run()
    return ok()
  }
  if (typeof body.message !== 'string') return invalid()
  const message = body.message.trim()
  if (
    !message ||
    message.length > 3000 ||
    /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(message)
  )
    return invalid()
  const sent = await db
    .prepare(
      'INSERT INTO contact(id,actor,email,message,created_at) SELECT ?,?,?,?,? WHERE (SELECT COUNT(*) FROM contact WHERE actor=? AND created_at>?)<5',
    )
    .bind(crypto.randomUUID(), actor, email, message, now, actor, now - 3600)
    .run()
  if (!sent.meta.changes)
    return fail(429, 'Je hebt al vijf berichten gestuurd. Probeer het over een uur opnieuw.')
  return ok()
}
