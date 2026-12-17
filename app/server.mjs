import { initAccounts, pruneAccounts, allowedRequest, accountRequest } from './auth.mjs'
import { createHash } from 'node:crypto'
import { createServer } from 'node:http'
import { DatabaseSync } from 'node:sqlite'
import { chmodSync, createReadStream, mkdirSync, realpathSync } from 'node:fs'
import { realpath, stat } from 'node:fs/promises'
import { extname, join, resolve, sep } from 'node:path'
import { isIP } from 'node:net'
import { createInterface } from 'node:readline/promises'

const data = resolve(import.meta.dirname, process.env.DATA_DIR || 'data')
const root = join(import.meta.dirname, 'dist')
const retention = { wachtlijst: 180, contact: 90 }
const tables = Object.keys(retention)
const maxBytes = 24 * 1024
const contains = (dir, path) => path === dir || path.startsWith(dir + sep)

function database() {
  process.umask(0o077)
  mkdirSync(data, { mode: 0o700, recursive: true })
  if (contains(root, realpathSync(data))) throw Error('Plaats DATA_DIR buiten dist.')
  const file = join(data, 'rijreflex.sqlite')
  const db = new DatabaseSync(file)
  chmodSync(file, 0o600)
  db.exec(`
    PRAGMA busy_timeout = 3000;
    PRAGMA secure_delete = ON;
    CREATE TABLE IF NOT EXISTS wachtlijst (
      email TEXT PRIMARY KEY, toestemming TEXT NOT NULL,
      aangemaakt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) STRICT;
    CREATE TABLE IF NOT EXISTS contact (
      id INTEGER PRIMARY KEY, naam TEXT NOT NULL, email TEXT NOT NULL,
      bericht TEXT NOT NULL, aangemaakt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) STRICT;
    CREATE INDEX IF NOT EXISTS contact_datum ON contact(aangemaakt);
    CREATE INDEX IF NOT EXISTS wachtlijst_datum ON wachtlijst(aangemaakt);
  `)
  initAccounts(db)
  return db
}

function purge(db) {
  pruneAccounts(db)
  for (const table of tables) {
    db.prepare(`DELETE FROM ${table} WHERE aangemaakt <= datetime('now', ?)`).run(
      `-${retention[table]} days`,
    )
  }
}

function emailAddress(value) {
  if (typeof value !== 'string') return null
  const email = value.trim().toLowerCase()
  if (email.length > 254 || !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@[a-z0-9.-]+$/.test(email)) return null
  const [user, domain] = email.split('@')
  if (user.startsWith('.') || user.endsWith('.') || email.includes('..')) return null
  if (
    !domain.includes('.') ||
    !domain.split('.').every((part) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(part))
  )
    return null
  return email
}

function json(res, status, error, details) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(error ? { error, ...details } : { ok: true, ...details }))
}

// No network identifiers go into SQLite. Only trust a client IP header from a configured proxy.
const proxies = new Set((process.env.TRUSTED_PROXIES || '').split(',').map((s) => s.trim()))
const attempts = new Map()
const windowMs = 10 * 60 * 1000
function throttle(req, res, group, limit, identifier) {
  const peer = req.socket.remoteAddress
  const real = req.headers['x-real-ip']
  const address = proxies.has(peer) && typeof real === 'string' && isIP(real) ? real : peer
  const key = group + ':' + (identifier || address)
  const now = Date.now()
  let entry = attempts.get(key)
  if (!entry || entry.until <= now) {
    if (attempts.size >= 10000) return true
    entry = { count: 0, until: now + windowMs }
    attempts.set(key, entry)
  }
  if (++entry.count <= limit) return false
  res.setHeader('Retry-After', Math.ceil((entry.until - now) / 1000))
  return true
}

const routes = new Map([
  ['wachtlijst', ['POST', 'forms', 20]],
  ['contact', ['POST', 'forms', 20]],
  ['register', ['POST', 'auth', 40]],
  ['login', ['POST', 'auth', 40]],
  ['reset', ['POST', 'auth', 40]],
  ['delete', ['POST', 'auth', 40]],
  ['session', ['GET', 'session', 600]],
  ['logout', ['POST', 'logout', 60]],
  ['progress', ['PUT', 'progress', 1200]],
])

async function submit(req, res, path, db) {
  const route = path.slice('/api/'.length)
  const reply = (status, error, details) => json(res, status, error, details)
  const limited = () => reply(429, 'Te veel pogingen. Probeer het over tien minuten opnieuw.')
  if (!routes.has(route)) return reply(404, 'Onbekende aanvraag.')
  const [method, group, limit] = routes.get(route)
  if (req.method !== method) {
    res.setHeader('Allow', method)
    return reply(405, 'Gebruik ' + method + '.')
  }
  if (group === 'forms' ? req.headers['sec-fetch-site'] === 'cross-site' : !allowedRequest(req)) {
    return reply(403, 'Gebruik onze website om dit verzoek te versturen.')
  }
  if (throttle(req, res, group, limit)) return limited()
  if (method === 'GET') return accountRequest({ db, route, req, res, reply })
  if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return json(res, 415, 'Stuur het formulier als JSON.')
  }

  const chunks = []
  let length = 0
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    length += chunk.length
    if (length > maxBytes + (route === 'progress' ? 512 : 0)) {
      res.setHeader('Connection', 'close')
      return json(res, 413, 'Het formulier is te groot.')
    }
    chunks.push(chunk)
  }
  let body
  try {
    body = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks)))
  } catch {
    return json(res, 400, 'Het formulier is onleesbaar.')
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return reply(400, 'Ongeldige aanvraag.')
  const email = emailAddress(body.email)
  if (group !== 'forms') {
    if (group === 'auth' && route !== 'delete' && email) {
      const identifier = createHash('sha256').update(email).digest('hex')
      if (throttle(req, res, 'identifier', 12, identifier)) return limited()
    }
    return accountRequest({ db, route, req, res, input: body, email, reply })
  }
  if (!email) return json(res, 400, 'Vul een geldig e-mailadres in.')

  if (path === '/api/wachtlijst') {
    if (body.consent !== true) return json(res, 400, 'Geef toestemming voor de eenmalige melding.')
    db.prepare(
      'INSERT INTO wachtlijst (email, toestemming) VALUES (?, ?) ON CONFLICT(email) DO NOTHING',
    ).run(email, 'Eenmalige e-mail bij lancering Rijreflex Compleet, versie 1')
  } else {
    const name = typeof body.name === 'string' ? body.name.trim() : ''
    const message = typeof body.message === 'string' ? body.message.trim() : ''
    if (!name || name.length > 100 || /[\u0000-\u001f\u007f]/.test(name)) {
      return json(res, 400, 'Vul een naam in van maximaal 100 tekens.')
    }
    if (
      !message ||
      message.length > 3000 ||
      /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(message)
    ) {
      return json(res, 400, 'Schrijf een bericht van maximaal 3000 tekens.')
    }
    db.prepare('INSERT INTO contact (naam, email, bericht) VALUES (?, ?, ?)').run(name, email, message)
  }
  // Identical status and body for repeat signups to avoid revealing membership.
  return json(res, 200)
}

const mime = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.txt': 'text/plain',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.webmanifest': 'application/manifest+json',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.mp4': 'video/mp4',
  '.pdf': 'application/pdf',
  '.mp3': 'audio/mpeg',
}

async function serve(req, res, dir, db) {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  if (process.env.PUBLIC_ORIGIN) res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; object-src 'none'; base-uri 'none'; form-action 'self'" +
      (process.env.PUBLIC_ORIGIN ? "; frame-ancestors 'none'" : ''),
  )
  let path
  try {
    path = decodeURIComponent(req.url.split('?')[0])
    if (
      !path.startsWith('/') ||
      path.includes('\\') ||
      path.includes('\0') ||
      path.split('/').some((s) => s.startsWith('.'))
    )
      throw Error()
  } catch {
    return json(res, 400, 'Ongeldig pad.')
  }
  if (path.startsWith('/api/')) return submit(req, res, path, db)
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.setHeader('Allow', 'GET, HEAD')
    return json(res, 405, 'Gebruik GET of HEAD.')
  }

  const missing = () => json(res, 404, 'Niet gevonden.')
  const filename = path === '/' ? '/index.html' : path
  const type = mime[extname(filename).toLowerCase()]
  if (!type) return missing()
  const file = await realpath(join(dir, filename)).catch(() => null)
  if (!file || !contains(dir, file)) return missing()
  const info = await stat(file)
  if (!info.isFile()) return missing()
  const immutable = /^\/assets\/[^/]+-[\w-]{8,}\.\w+$/.test(filename)
  res.writeHead(200, {
    'Content-Length': info.size,
    'Content-Type': type.startsWith('text/') ? type + '; charset=utf-8' : type,
    'Cache-Control': immutable ? 'public, max-age=31536000, immutable' : 'no-cache',
  })
  if (req.method === 'HEAD') return res.end()
  createReadStream(file)
    .on('error', () => res.destroy())
    .pipe(res)
}

function start(db, localOnly = false) {
  const dir = realpathSync(root)
  if (contains(dir, realpathSync(data))) throw Error('Plaats DATA_DIR buiten dist.')
  const server = createServer({ requestTimeout: 20000, headersTimeout: 10000 }, (req, res) => {
    serve(req, res, dir, db).catch(() => {
      if (res.headersSent || req.aborted) return res.destroy()
      console.error('Verzoek mislukt. Controleer de server en de opslag.')
      json(res, 500, 'Er ging iets mis. Probeer het later opnieuw.')
    })
  })
  setInterval(() => {
    for (const [ip, entry] of attempts) if (entry.until <= Date.now()) attempts.delete(ip)
    try {
      purge(db)
    } catch {
      console.error('Automatisch opschonen mislukt. Controleer de opslag.')
    }
  }, windowMs).unref()
  server.listen(Number(process.env.PORT ?? 3000), localOnly ? '127.0.0.1' : '0.0.0.0', () => {
    console.log(`Rijreflex luistert op poort ${server.address().port}`)
  })
  const stop = () => server.close(() => db.close())
  process.once('SIGINT', stop)
  process.once('SIGTERM', stop)
}

async function manage(db, [action, target, flag, ...rest]) {
  if (action === 'opschonen' && !target) return
  const selected = target === 'alles' ? tables : tables.filter((t) => t === target)
  if (
    !['wis', 'export'].includes(action) ||
    !selected.length ||
    (flag && flag !== '--email') ||
    rest.length
  ) {
    throw Error(
      'Gebruik export <wachtlijst|contact|alles> [--email], wis <wachtlijst|contact|alles> of opschonen.',
    )
  }
  let email
  if (action === 'wis' || flag) {
    const input = createInterface({ input: process.stdin, output: process.stderr })
    try {
      email = emailAddress(await input.question('E-mailadres: '))
    } finally {
      input.close()
    }
    if (!email) throw Error('Ongeldig e-mailadres. Geen actie uitgevoerd.')
  }
  for (const table of selected) {
    if (action === 'wis') {
      const { changes } = db.prepare(`DELETE FROM ${table} WHERE email = ?`).run(email)
      console.log(`${table} verwijderd: ${changes}`)
    } else {
      const rows = db.prepare(
        `SELECT * FROM ${table}${email ? ' WHERE email = ?' : ''} ORDER BY aangemaakt`,
      )
      for (const row of rows.iterate(...(email ? [email] : []))) {
        console.log(JSON.stringify({ formulier: table, ...row }))
      }
    }
  }
}

const db = database()
purge(db)
if (process.argv.length === 2) start(db)
else if (process.argv.length === 3 && process.argv[2] === '--local') start(db, true)
else {
  try {
    await manage(db, process.argv.slice(2))
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  } finally {
    db.close()
  }
}
