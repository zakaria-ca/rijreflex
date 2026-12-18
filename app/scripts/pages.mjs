// Bouw één zelfstandig bestand voor de GitHub-projectroute of een offline kopie.
import { build } from 'vite'
import { readFileSync as read, writeFileSync as write, readdirSync as ls, mkdirSync } from 'node:fs'
import { join, extname } from 'node:path'
import { strict as assert } from 'node:assert'
const origin = process.env.VITE_LEEROMGEVING
if (
  origin &&
  (!/^https:\/\/[a-z0-9.-]+\.chatgpt\.site\/$/.test(origin) || new URL(origin).href !== origin)
)
  throw Error('Onverwacht adres voor de leeromgeving.')
const temp = '.build/pages'
const out = 'dist-pages'
await build({ mode: 'pages', envDir: false, build: { outDir: temp, emptyOutDir: true } })
const list = ls(join(temp, 'assets'))
const asText = (f) => read(join(temp, f), 'utf8')
function data(file) {
  const mime = { '.woff2': 'font/woff2', '.webp': 'image/webp', '.svg': 'image/svg+xml' }[extname(file)]
  assert(mime)
  return 'data:' + mime + ';base64,' + read(join(temp, file)).toString('base64')
}
function only(ext) {
  const items = list.filter((f) => f.endsWith(ext))
  assert.equal(items.length, 1)
  return asText('assets/' + items[0])
}
let html = asText('index.html').replace('/logo.svg', data('logo.svg'))
let js = only('.js'),
  css = only('.css')
for (const module of list.filter((f) => f.endsWith('.woff2')))
  css = css.replaceAll('/assets/' + module, data('assets/' + module))
for (const file of ['rijreflex.svg', 'rijles.webp']) {
  assert(js.includes('/' + file))
  js = js.replaceAll('/' + file, data(file))
}
assert(!/url\((?!['"]?data:)/i.test(css))
assert(!/\/[\w-]+\.(webp|svg)|\.\/bestanden\/|\/api\/|type:["']password["']/.test(js))
const license = ls(join(temp, 'licenties'))
  .filter((f) => f.endsWith('.txt'))
  .sort()
  .map((f) => f + '\n' + asText('licenties/' + f))
  .join('\n\n')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
html = html
  .replace(/<script type="module"[^>]+><\/script>/, '')
  .replace(/<link rel="stylesheet"[^>]+>/, () => '<style>' + css + '</style>')
  .replace(
    '</body>',
    () =>
      '<script type="module">' +
      js.replaceAll('</script', '<\\/script') +
      '</script>\n<template id="licenties">' +
      license +
      '</template>\n</body>',
  )
  .replace(
    '<meta charset="UTF-8" />',
    '<meta charset="UTF-8" />\n    <meta name="referrer" content="no-referrer" />\n    <meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data:; font-src data:; form-action \'none\'; base-uri \'none\'" />',
  )
assert(!/\/assets\/[^"') ]+\.(woff2|js|css)|src="\/|href="\/|project_id/.test(html))
assert(html.includes('Start gratis proefles'))
assert.equal((html.match(/data:image\/webp;base64,/g) || []).length, 1)
assert(html.includes(data('logo.svg')) && html.includes(data('rijreflex.svg')))
if (origin) assert(html.includes(origin))
mkdirSync(out, { recursive: true })
write(join(out, 'index.html'), html)
write(join(out, '.nojekyll'), '')
console.log('Oefensite gereed in ' + out + '/index.html')
