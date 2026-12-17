import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const app = fileURLToPath(new URL('./app/', import.meta.url))
const url = 'http://127.0.0.1:3000/'
if (Number(process.versions.node.split('.')[0]) < 24) {
  console.error('Installeer eerst Node.js 24 of hoger via https://nodejs.org/.')
  process.exit(1)
}
if (!existsSync(join(app, 'dist/index.html')) || !existsSync(join(app, 'server.mjs'))) {
  console.error('Pak de hele zip uit. Het startprogramma en de map app horen naast elkaar te staan.')
  process.exit(1)
}
const program = spawn(process.execPath, ['server.mjs', '--local'], {
  cwd: app,
  env: { PORT: '3000', DATA_DIR: join(app, 'data') },
  stdio: ['ignore', 'pipe', 'pipe'],
})
const finished = once(program, 'exit')
let ready = false
let busy = false
program.stderr.on('data', chunk => {
  if (String(chunk).includes('EADDRINUSE')) busy = true
})
program.stdout.on('data', chunk => {
  if (ready || !String(chunk).includes('Rijreflex luistert op poort 3000')) return
  ready = true
  const manual = () => console.log('Open de volgende link in Chrome of Edge: ' + url)
  console.log('Rijreflex is klaar op ' + url)
  console.log('Houd dit venster open. Druk op Ctrl+C om te stoppen.')
  if (process.argv.includes('--geen-browser')) return
  const args = process.platform === 'win32' ? ['rundll32.exe', 'url.dll,FileProtocolHandler', url]
    : process.platform === 'darwin' ? ['open', url] : ['xdg-open', url]
  const browser = spawn(args[0], args.slice(1), { stdio: 'ignore' })
  browser.once('error', manual)
  browser.once('exit', code => { if (code) manual() })
  browser.unref()
})
const stop = () => { if (program.exitCode === null && !program.killed) program.kill('SIGTERM') }
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(signal, stop)
const [code] = await finished
if (!ready || code) {
  console.error(busy
    ? 'Poort 3000 is al in gebruik. Controleer of Rijreflex al openstaat.'
    : 'Open de volledig uitgepakte map op een beschrijfbare plek en gebruik Node.js 24 of hoger.')
  process.exitCode = 1
}
