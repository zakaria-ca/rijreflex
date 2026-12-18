// Controleert of de leerstof compleet en bruikbaar is. Draai met: node scripts/audit-leerstof.mjs
// Meldt alleen "LEERSTOF COMPLEET" als alles klopt. Anders staat er per fout een regel.
import { readFileSync } from 'node:fs'
import { lessons, modules, order } from '../src/lessons.js'
import { questions } from '../src/practice.js'
import { kijkScenes } from '../src/kijk.js'
import { signGroups } from '../src/signs.js'

const problems = []
const fail = (text) => problems.push(text)

// Onderwerpen van het theorie-examen auto (CBR) en het Nationaal Leerplan Rijopleiding B.
// Elk onderwerp moet een eigen les hebben; we zoeken op de slug van die les.
const programme = {
  'voorrang op kruispunten': 'voorrang',
  'afslaan en oversteken': 'afslaan',
  'rotondes, trams en uitritten': 'rotondes',
  'hulpdiensten en bijzonder verkeer': 'hulpdiensten',
  'bijzondere manoeuvres (keren, achteruit, invoegen)': 'bijzondere-manoeuvres',
  'verkeersborden en verkeerslichten': 'borden',
  wegmarkeringen: 'wegmarkeringen',
  'plaats op de weg en rijstroken': 'plaats-op-de-weg',
  'snelheid en afstand': 'snelheid',
  'inhalen en invoegen': 'inhalen',
  'bebouwde kom, erven en zones': 'bebouwde-kom',
  'autosnelweg en autoweg': 'autosnelweg',
  'overwegen, tunnels en bruggen': 'overwegen',
  'stilstaan en parkeren': 'parkeren',
  'kwetsbare verkeersdeelnemers': 'kwetsbare',
  gevaarherkenning: 'gevaar-herkennen',
  'zicht en verlichting': 'verlichting',
  'weer en wegdek': 'weer',
  'veiligheid, gordel en kinderzitjes': 'veilig',
  'alcohol, drugs, medicijnen en vermoeidheid': 'fit',
  'rijbewijs, beginnersregeling en papieren': 'rijbewijs',
  'rijhulpsystemen (ADAS)': 'rijhulpsystemen',
  'aanhanger, lading en slepen': 'aanhanger',
  'pech en ongevallen': 'pech',
  'milieu en zuinig rijden': 'zuinig',
}
for (const [topic, part] of Object.entries(programme))
  if (!lessons.some((l) => l.slug.includes(part))) fail('Geen les voor: ' + topic)

if (lessons.length < 22) fail('Te weinig lessen: ' + lessons.length)
if (questions.length < 180) fail('Te weinig vragen: ' + questions.length)
if (new Set(order).size !== lessons.length) fail('Het leerpad bevat niet elke les precies één keer.')
if (modules.length < 5) fail('Te weinig modules: ' + modules.length)

const signArts = new Set(signGroups.flatMap((g) => g.signs.map((s) => s.art)))
const drawn = readFileSync(new URL('../src/Signs.jsx', import.meta.url), 'utf8')
const keys = new Set()
const slugs = new Set()
for (const l of lessons) {
  const where = 'Les ' + l.id + ' (' + l.title + ')'
  if (!/^[a-z0-9-]+$/.test(l.slug) || slugs.has(l.slug)) fail(where + ': ongeldige of dubbele slug')
  slugs.add(l.slug)
  if (!l.title || !l.short || !l.intro) fail(where + ': titel, korte naam of intro ontbreekt')
  if (!Array.isArray(l.sections) || l.sections.length < 3)
    fail(where + ': minder dan drie uitlegstukken')
  for (const s of l.sections ?? [])
    if (!s.heading || !s.text || s.text.length < 60) fail(where + ': uitlegstuk zonder kop of te kort')
  if (!Array.isArray(l.remember) || l.remember.length < 3)
    fail(where + ': minder dan drie onthoudpunten')
  if (!l.recall?.prompt || !l.recall?.explanation) fail(where + ': opdracht in eigen woorden ontbreekt')
  if (l.questions.length < 6) fail(where + ': minder dan zes vragen')
  for (const q of l.questions) {
    const at = where + ', vraag ' + q.key
    if (!Number.isInteger(q.key) || keys.has(q.key)) fail(at + ': ongeldige of dubbele sleutel')
    keys.add(q.key)
    if (!q.prompt || q.prompt.length < 10) fail(at + ': vraagtekst ontbreekt')
    if (!Array.isArray(q.choices) || q.choices.length < 3) fail(at + ': minder dan drie keuzes')
    if (new Set(q.choices).size !== q.choices.length) fail(at + ': dubbele keuzes')
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.choices.length)
      fail(at + ': antwoord wijst niet naar een keuze')
    if (!q.explanation || q.explanation.length < 30) fail(at + ': uitleg ontbreekt of is te kort')
    if (!q.hint) fail(at + ': hint ontbreekt')
    if (q.hint && q.hint.toLowerCase().includes(String(q.choices[q.answer]).toLowerCase()))
      fail(at + ': de hint verklapt het goede antwoord letterlijk')
    if (q.sign && (!signArts.has(q.sign) || !drawn.includes('  ' + q.sign + ':')))
      fail(at + ': onbekend verkeersbord ' + q.sign)
    if (q.kijk && !kijkScenes[q.kijk]) fail(at + ': onbekende kijksituatie ' + q.kijk)
    if (q.scene != null && ![0, 1, 2, 3].includes(q.scene)) fail(at + ': onbekende tekening ' + q.scene)
  }
}
const sorted = [...keys].sort((a, b) => a - b)
if (sorted.some((k, i) => k !== i))
  fail('Vraagsleutels lopen niet aaneengesloten van 0 tot ' + sorted.length)

// Elke kijksituatie hoort bij een vraag en speelt na het bevriezen nog verder.
for (const [id, s] of Object.entries(kijkScenes)) {
  if (!questions.some((q) => q.kijk === id)) fail('Kijksituatie zonder vraag: ' + id)
  if (!(s.freeze > 0 && s.end > s.freeze)) fail('Kijksituatie ' + id + ': bevriesmoment klopt niet')
  if (!s.label || !s.outcome || !s.points?.length)
    fail('Kijksituatie ' + id + ': uitleg of kijkpunten ontbreken')
  if (!s.actors.some((a) => a.me)) fail('Kijksituatie ' + id + ': je eigen auto ontbreekt')
}

if (problems.length) {
  console.log(problems.join('\n'))
  console.log(problems.length + ' probleem/problemen gevonden.')
  process.exit(1)
}
console.log(
  lessons.length +
    ' lessen, ' +
    questions.length +
    ' vragen, ' +
    Object.keys(kijkScenes).length +
    ' kijksituaties.',
)
console.log('LEERSTOF COMPLEET')
