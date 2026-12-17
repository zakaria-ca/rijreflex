import { build } from 'vite'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

for (const mode of ['production', 'pages', 'sites']) {
  const outDir = '.build/schermen-' + mode
  await build({
    mode,
    envDir: false,
    logLevel: 'error',
    build: { ssr: 'scripts/schermen.jsx', outDir, emptyOutDir: true, copyPublicDir: false },
  })
  await import(pathToFileURL(resolve(outDir, 'schermen.js')).href)
}
