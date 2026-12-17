// Start the full app only in the workspace the developer opened. The port stays private by default.
import { spawn } from 'node:child_process'
import { closeSync, existsSync, mkdirSync, openSync } from 'node:fs'
import { join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

const app = join(import.meta.dirname, '..', 'app')
const port = '3000'
const address = 'http://127.0.0.1:' + port
const env = { PORT: port, DATA_DIR: join(app, 'data') }
const { CODESPACES, CODESPACE_NAME: name, GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN: domain } = process.env
if (CODESPACES === 'true') {
  if (!name || !/^[a-z0-9-]+$/i.test(name) || (domain && !/^[a-z0-9.-]+$/i.test(domain)))
    throw Error('Het adres van de Codespace ontbreekt. Open de werkruimte opnieuw.')
  env.PUBLIC_ORIGIN = 'https://' + name + '-' + port + '.' + (domain || 'app.github.dev')
}
if (!existsSync(join(app, 'dist/index.html')))
  throw Error('De website moet nog worden gebouwd. Zie README.md.')

async function running() {
  try {
    const response = await fetch(address, { signal: AbortSignal.timeout(1000), redirect: 'error' })
    return response.ok && (await response.text()).includes('Rijreflex')
  } catch {
    return false
  }
}
if (!(await running())) {
  mkdirSync(env.DATA_DIR, { recursive: true, mode: 0o700 })
  const log = openSync(join(env.DATA_DIR, 'start.log'), 'a', 0o600)
  const server = spawn(process.execPath, ['server.mjs', '--local'], {
    cwd: app, env, detached: true, stdio: ['ignore', log, log],
  })
  closeSync(log)
  let ready = false
  for (let i = 0; i < 80; i++) {
    if (server.exitCode !== null) break
    if (await running()) {
      ready = true
      break
    }
    await delay(125)
  }
  if (!ready) {
    if (server.exitCode === null) server.kill()
    throw Error('Rijreflex start niet. Controleer app/data/start.log en of poort 3000 vrij is.')
  }
  server.unref()
}
console.log('Rijreflex is klaar. Open ' + (env.PUBLIC_ORIGIN || address) + '/')
