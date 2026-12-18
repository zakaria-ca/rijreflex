// Bouw de bestaande React-cursus als één Worker met een vaste lijst van webbestanden.
// Privéconfiguratie en D1-migraties staan buiten het deel dat de Worker serveert.
import { build } from 'vite'
import { existsSync, readFileSync as read, writeFileSync, readdirSync, cpSync, mkdirSync } from 'node:fs'
import { join, extname, resolve } from 'node:path'
import { strict as assert } from 'node:assert'
const linked = existsSync('.openai/hosting.json')
const out = linked ? 'dist' : 'dist-worker'
const client = '.build/leeromgeving'
await build({ mode: 'sites', envDir: false, build: { outDir: client, emptyOutDir: true } })
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
}
const assets = {}
for (const name of readdirSync(client, { recursive: true }).sort()) {
  if (['assets', 'licenties'].includes(name)) continue
  if (
    !/^(index\.html|(logo|rijreflex)\.svg|rijles\.webp|assets\/[\w-]+\.(woff2|css|js)|licenties\/[\w-]+\.txt)$/.test(
      name,
    )
  )
    throw Error('Onverwacht webbestand ' + name)
  assets['/' + name] = [types[extname(name)], read(join(client, name)).toString('base64')]
}
for (const file of ['/index.html', '/logo.svg', '/rijreflex.svg', '/rijles.webp']) assert(assets[file])
await build({
  configFile: false,
  mode: 'sites',
  envDir: false,
  publicDir: false,
  plugins: [
    {
      name: 'rijreflex-bestanden',
      resolveId(id) {
        if (id === 'virtual:rijreflex-assets') return '\0rijreflex-assets'
      },
      load(id) {
        if (id === '\0rijreflex-assets') return 'export default ' + JSON.stringify(assets)
      },
    },
  ],
  build: {
    ssr: resolve('worker/index.js'),
    target: 'es2022',
    outDir: out,
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: {
      external: ['cloudflare:workers'],
      output: { entryFileNames: 'server/index.js', format: 'es' },
    },
  },
})
const worker = read(join(out, 'server/index.js'), 'utf8')
assert(worker.includes('cloudflare:workers') && worker.includes('fetch('))
assert(!worker.includes('node:') && !worker.includes('project_id'))
assert(worker.length < 3_000_000)
if (linked) {
  const manifest = JSON.parse(read('.openai/hosting.json', 'utf8'))
  assert(manifest.project_id && !manifest.static && manifest.d1 === 'DB')
  mkdirSync(join(out, '.openai'), { recursive: true })
  cpSync('.openai/hosting.json', join(out, '.openai/hosting.json'))
}
cpSync('drizzle', join(out, 'drizzle'), { recursive: true })
writeFileSync(
  '.build/wrangler.json',
  JSON.stringify(
    {
      name: 'rijreflex-lokaal',
      main: '../' + out + '/server/index.js',
      compatibility_date: '2026-03-01',
      d1_databases: [
        { binding: 'DB', database_name: 'local', database_id: '00000000-0000-4000-8000-000000000000' },
      ],
    },
    null,
    2,
  ),
)
console.log('Leeromgeving gebouwd met ' + Object.keys(assets).length + ' webbestanden in ' + out + '.')
