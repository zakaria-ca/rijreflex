import { createHash, randomBytes, randomUUID, scrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'

const derive = promisify(scrypt)
const sessionSeconds = 14 * 86400
const cookie = '__Host-rijreflex'
const digest = (value) => createHash('sha256').update(value).digest()
const local = (host) => /^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/.test(host)
const publicOrigin = process.env.PUBLIC_ORIGIN && new URL(process.env.PUBLIC_ORIGIN).origin
if (publicOrigin && !publicOrigin.startsWith('https://')) throw Error('PUBLIC_ORIGIN vereist HTTPS.')

export function initAccounts(db) {
  db.exec(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS accounts (
      id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL,
      salt BLOB NOT NULL, password_hash BLOB NOT NULL, recovery_hash BLOB NOT NULL,
      progress TEXT CHECK(progress IS NULL OR json_valid(progress)),
      last_active INTEGER NOT NULL DEFAULT (unixepoch())
    ) STRICT;
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash BLOB PRIMARY KEY, account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
      expires INTEGER NOT NULL
    ) STRICT;
    CREATE INDEX IF NOT EXISTS sessions_by_account ON sessions(account_id, expires);
    CREATE INDEX IF NOT EXISTS sessions_by_expiry ON sessions(expires);
    CREATE INDEX IF NOT EXISTS accounts_by_activity ON accounts(last_active);
  `)
}

export function pruneAccounts(db) {
  db.exec(`
    DELETE FROM sessions WHERE expires <= unixepoch();
    DELETE FROM accounts WHERE last_active <= unixepoch('now', '-24 months');
  `)
}

// Cookies are host-only. A production origin pins both scheme and host, independent of proxy headers.
export function allowedRequest(req) {
  const { origin, host } = req.headers
  const site = req.headers['sec-fetch-site']
  if (site && site !== 'same-origin') return false
  if (req.method !== 'GET' && req.headers['x-rijreflex'] !== '1') return false
  if (!origin) return true
  if (publicOrigin) return origin === publicOrigin
  if (origin === 'https://' + host || (local(host) && origin === 'http://' + host)) return true
  // A managed preview can rewrite the upstream Host. Cross-origin browser requests
  // cannot supply Sec-Fetch-Site: same-origin. A fixed production origin disables this.
  return site === 'same-origin' && /^https:\/\/[a-z0-9-]+--preview\.chatgpt\.site$/.test(origin)
}

// Bound both CPU work and memory consumption across concurrent requests.
let pending = 0
async function passwordHash(password, salt) {
  if (pending >= 3) return null
  pending++
  try {
    return await derive(password, salt, 32, { N: 2 ** 17, r: 8, p: 1, maxmem: 160 * 1024 * 1024 })
  } finally {
    pending--
  }
}

function recoveryKey(code) {
  const normalized = typeof code === 'string' ? code.replace(/[\s-]/g, '').toUpperCase() : ''
  return digest(/^[A-F0-9]{32}$/.test(normalized) ? normalized : '')
}

function sessionHash(req) {
  const pair = (req.headers.cookie || '')
    .split(';')
    .map((s) => s.trim())
    .find((s) => s.startsWith(cookie + '='))
  const token = pair?.slice(cookie.length + 1)
  return /^[\w-]{43}$/.test(token || '') ? digest(token) : null
}

function setCookie(res, token) {
  res.setHeader(
    'Set-Cookie',
    `${cookie}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${token ? sessionSeconds : 0}`,
  )
}

function active(db, hash) {
  if (!hash) return null
  return db
    .prepare(
      `SELECT a.* FROM accounts a JOIN sessions s ON a.id=s.account_id
                     WHERE s.token_hash=? AND s.expires > unixepoch()`,
    )
    .get(hash)
}

// A revision identifies the exact saved snapshot, even across sessions and server restarts.
function revision(id, value) {
  return value == null ? null : digest(id + ':' + value).toString('base64url')
}

function snapshot(account) {
  return {
    progress: account?.progress ? JSON.parse(account.progress) : null,
    revision: revision(account?.id, account?.progress),
  }
}

function profile(account) {
  return { email: account?.email ?? null, ...snapshot(account) }
}

function atomic(db, operation) {
  db.exec('BEGIN IMMEDIATE')
  try {
    const result = operation()
    db.exec('COMMIT')
    return result
  } catch (error) {
    db.exec('ROLLBACK')
    throw error
  }
}

function validTree(value, depth = 0) {
  if (depth > 32 || (typeof value === 'number' && !Number.isFinite(value))) return false
  if (typeof value !== 'object' || value === null) return true
  return Object.entries(value).every(
    ([key, child]) =>
      !['__proto__', 'prototype', 'constructor'].includes(key) && validTree(child, depth + 1),
  )
}

function beginSession(db, id, previous) {
  if (previous) db.prepare('DELETE FROM sessions WHERE token_hash=?').run(previous)
  db.prepare(
    `DELETE FROM sessions WHERE token_hash IN (
    SELECT token_hash FROM sessions WHERE account_id=? ORDER BY expires DESC LIMIT -1 OFFSET 4
  )`,
  ).run(id)
  const token = randomBytes(32).toString('base64url')
  db.prepare('INSERT INTO sessions VALUES (?, ?, unixepoch() + ?)').run(
    digest(token),
    id,
    sessionSeconds,
  )
  db.prepare('UPDATE accounts SET last_active=unixepoch() WHERE id=?').run(id)
  return { token, ...profile(db.prepare('SELECT id, email, progress FROM accounts WHERE id=?').get(id)) }
}

export async function accountRequest({ db, route, req, res, input, email, reply }) {
  const previous = sessionHash(req)
  if (route === 'session') return reply(200, null, profile(active(db, previous)))
  if (route === 'logout') {
    if (previous) db.prepare('DELETE FROM sessions WHERE token_hash=?').run(previous)
    setCookie(res, '')
    return reply(200)
  }
  const current = active(db, previous)
  if (route === 'progress' || route === 'delete') {
    if (!current) return reply(401, 'Je sessie is verlopen. Log opnieuw in.')
    // A login in another tab replaces the browser cookie for this tab, too.
    if (input.email !== current.email) return reply(409, 'Je account is gewijzigd. Vernieuw de pagina.')
  }
  if (route === 'progress') {
    const { progress } = input
    if (input.revision !== null && typeof input.revision !== 'string') {
      return reply(400, 'De versie van je voortgang ontbreekt of is ongeldig. Vernieuw de pagina.')
    }
    if (!progress || typeof progress !== 'object' || Array.isArray(progress) || !validTree(progress)) {
      return reply(400, 'De voortgang heeft een ongeldig formaat.')
    }
    const value = JSON.stringify(progress)
    if (Buffer.byteLength(value) > 24 * 1024) return reply(413, 'De voortgang is te groot.')
    if (input.revision === revision(current.id, current.progress)) {
      // Check the previous value again in the write itself. SQLite IS also compares NULL.
      const saved = db
        .prepare('UPDATE accounts SET progress=?, last_active=unixepoch() WHERE id=? AND progress IS ?')
        .run(value, current.id, current.progress)
      if (saved.changes) return reply(200, null, { revision: revision(current.id, value) })
    }
    const latest = active(db, previous)
    if (!latest || latest.id !== current.id) return reply(401, 'Je sessie is verlopen. Log opnieuw in.')
    return reply(409, 'Je voortgang is intussen gewijzigd.', snapshot(latest))
  }

  if (route !== 'delete' && !email) return reply(400, 'Vul een geldig e-mailadres in.')
  const { password } = input
  if (
    typeof password !== 'string' ||
    password.length < 12 ||
    password.length > 128 ||
    !password.isWellFormed() ||
    !password.trim()
  ) {
    return reply(400, 'Kies een wachtwoord van 12 tot en met 128 tekens.')
  }

  const account =
    route === 'delete' ? current : db.prepare('SELECT * FROM accounts WHERE email=?').get(email)
  const verify = route === 'login' || route === 'delete'
  // Unknown accounts and invalid recovery codes also do the full scrypt work.
  const salt = verify && account ? account.salt : randomBytes(16)
  const hash = await passwordHash(password, salt)
  if (!hash) return reply(429, 'Het is druk. Probeer het over enkele seconden opnieuw.')
  if (verify && !timingSafeEqual(hash, account?.password_hash ?? Buffer.alloc(32))) {
    return reply(401, 'De inloggegevens kloppen niet.')
  }

  // Recheck stored credentials after asynchronous work. Concurrent resets, logouts and
  // deletions must never allow an old password or a recovery code to be reused.
  if (route === 'delete') {
    const deleted = db
      .prepare(
        `DELETE FROM accounts WHERE id=? AND password_hash=?
      AND EXISTS (SELECT 1 FROM sessions WHERE account_id=? AND token_hash=? AND expires > unixepoch())`,
      )
      .run(current.id, hash, current.id, previous)
    if (!deleted.changes) return reply(401, 'Log opnieuw in om je account te verwijderen.')
    setCookie(res, '')
    return reply(200)
  }
  const recoveryCode = verify
    ? undefined
    : randomBytes(16).toString('hex').toUpperCase().match(/.{4}/g).join('-')
  const result = atomic(db, () => {
    const id = route === 'register' ? randomUUID() : account?.id
    if (route === 'register') {
      const insert = db.prepare(`INSERT INTO accounts (id, email, salt, password_hash, recovery_hash)
        VALUES (?, ?, ?, ?, ?) ON CONFLICT(email) DO NOTHING`)
      if (!insert.run(id, email, salt, hash, recoveryKey(recoveryCode)).changes) return null
    } else if (route === 'reset') {
      const update = db.prepare(
        'UPDATE accounts SET salt=?, password_hash=?, recovery_hash=? WHERE id=? AND recovery_hash=?',
      )
      if (
        !id ||
        !update.run(salt, hash, recoveryKey(recoveryCode), id, recoveryKey(input.recoveryCode)).changes
      )
        return null
      db.prepare('DELETE FROM sessions WHERE account_id=?').run(id)
    } else if (
      !id ||
      !db.prepare('SELECT 1 FROM accounts WHERE id=? AND password_hash=?').get(id, hash)
    ) {
      return null
    }
    return beginSession(db, id, previous)
  })
  if (!result) {
    if (route === 'register')
      return reply(
        400,
        'Registreren is niet gelukt. Probeer in te loggen of gebruik een ander e-mailadres.',
      )
    if (route === 'reset') return reply(401, 'Het e-mailadres of de herstelcode klopt niet.')
    return reply(401, 'De inloggegevens kloppen niet.')
  }
  const { token, ...details } = result
  setCookie(res, token)
  return reply(200, null, { ...details, recoveryCode })
}
