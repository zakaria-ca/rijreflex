import { renderToStaticMarkup } from 'react-dom/server'
import assert from 'node:assert/strict'
import { Home, Header, Footer } from '../src/Home'
import { School } from '../src/School'
import { AccountPage, Policy } from '../src/SitesForms'
import { Account as LocalAccount, Dialog as LocalDialog } from '../src/Forms'
import { Dialog as PracticeDialog } from '../src/StaticForms'
import { initial } from '../src/practice.js'
import { lessons, modules } from '../src/lessons.js'
import { pages, hosted } from '../src/edition.js'

const render = renderToStaticMarkup
const base = { progress: initial, profile: { viewer: null }, today: 5000 }
const start = render(
  <>
    <Header route="home" />
    <Home {...base} />
    <Footer />
  </>,
)
assert.match(start, /Start gratis proefles/)
const logos = start.match(/<a class="logo".*?<\/a>/g) || []
assert.equal(logos.length, 2)
for (const logo of logos) {
  assert.match(logo, /href="#home" aria-label="Rijreflex home"/)
  assert.match(logo, /<img src="\/rijreflex.svg" alt="Rijreflex"/)
}
// Behoud de bediening van het menu en uitklapbare vragen. De rest van de startpagina is tekst en foto.
const home = render(<Home {...base} />)
assert.match(home, /class="category">Autotheorie /)
assert.match(home, /class="how">Zo werkt het<\/button>/)
assert.doesNotMatch(home.replace(/<summary>.*?<\/summary>/g, ''), /<svg\b/)
assert.equal((home.match(/<summary>/g) || []).length, (home.match(/<svg\b/g) || []).length)
const header = render(<Header route="home" email="leerling@example.org" />)
assert.match(header, /aria-label="Menu"/)
assert.doesNotMatch(header, /<a [^>]+class="btn small"><svg/)
const Dialog = pages || hosted ? PracticeDialog : LocalDialog
const explanation = render(<Dialog type="uitleg" />)
assert.match(explanation, /aria-label="Sluiten"/)
assert.equal((explanation.match(/<svg\b/g) || []).length, 1)
assert.equal((explanation.match(/class="step"/g) || []).length, 3)
const photos = home.match(/<img [^>]+>/g) || []
assert.equal(photos.length, 1)
assert.match(photos[0], /src="\/rijles.webp"/)
assert.match(photos[0], /alt="[^"]+achter het stuur[^"]+"/)
assert.match(photos[0], /fetchPriority="high"/i)
assert.doesNotMatch(start, /collage|borden\.webp|kust\.webp/)
assert.doesNotMatch(start, /class="(rays|smiley|trail|spark|learner)"/)
// Lespagina's mogen alleen tekeningen hebben die bij de vraag horen (in .media), geen losse pictogrammen.
const count = (html, pattern) => (html.match(pattern) || []).length
for (const route of [
  'lessen',
  'lessen/gevaar',
  'mijn',
  'oefentoets',
  'herhalen',
  'weekcheck',
  'kijktraining',
  'methode',
  ...Array.from({ length: 8 }, (_, i) => 'les/' + (i + 1)),
  ...lessons.map((l) => 'les/' + l.slug),
]) {
  const screen = render(<School {...base} route={route} />)
  assert.match(screen, /<h1/)
  assert.doesNotMatch(screen, /Pagina niet gevonden|undefined|NaN|class="lucide/)
  assert.equal(count(screen, /<svg\b/g), count(screen, /class="media/g), route)
  if (route.startsWith('les/')) {
    assert.match(screen, /Voorspel eerst/)
    assert.match(screen, /<h2 id="onthoud">Onthoud<\/h2>/)
    assert.match(screen, /Start de 8 vragen/)
  }
  if (route === 'mijn') {
    assert.match(screen, /Je oefent als gast/)
    assert.match(screen, /Blinde vlekken/)
    if (hosted || pages) assert.match(screen, /Kopie openen/)
    if (hosted) assert.match(screen, /Inloggen/)
  }
}
const all = render(<School {...base} route="lessen" />)
assert.equal(count(all, /class="topic"/g), lessons.length)
assert.equal(count(all, /class="module tone/g), modules.length)
assert.equal(count(render(<School {...base} route="methode" />), /<li class="tone/g), 6)
assert.match(render(<School {...base} route="kijktraining" />), /Start de kijktraining/)
assert.equal(count(home, /class="moduleCard tone/g), modules.length)
// Nieuwe pagina's: oefenexamen en verkeersborden.
const exam = render(<School {...base} route="examen" />)
assert.match(exam, /<h1[^>]*>Oefen zoals op het examen/)
assert.match(exam, /Start oefenexamen/)
assert.doesNotMatch(exam, /undefined|<svg\b/)
const borden = render(<School {...base} route="borden" />)
assert.match(borden, /<h1[^>]*>Verkeersborden/)
assert.equal((borden.match(/class="signCard"/g) || []).length, (borden.match(/<svg\b/g) || []).length)
assert.ok((borden.match(/class="signCard"/g) || []).length >= 15)
assert.doesNotMatch(borden, /undefined/)
assert.match(start, /href="#examen"/)
assert.match(start, /href="#borden"/)
if (hosted) {
  const sign = render(<AccountPage {...base} route="inloggen" />)
  assert.match(sign, /href="\/signin-with-chatgpt\?return_to=%2F%3Fverder%3Dmijn" target="_top"/)
  assert.doesNotMatch(sign, /type="password"|<svg\b/)
  const profile = {
    viewer: { actor: 'fictief', email: 'leerling@example.org' },
    localGuest: { ...initial, started: 900 },
    saving: 'Opgeslagen',
  }
  const account = render(<School {...base} profile={profile} route="mijn" />)
  assert.match(account, /Mijn gastresultaten overnemen/)
  assert.match(account, /\/signout-with-chatgpt\?return_to=%2F/)
  assert.match(account, /Mijn gegevens verwijderen/)
  assert.match(account, /leerling@example.org/)
  for (const route of ['contact', 'wachtlijst']) {
    const form = render(<AccountPage {...base} profile={profile} route={route} />)
    assert.match(form, /name="consent"/)
    assert.match(form, /leerling@example.org/)
    assert.doesNotMatch(form, /type="password"/)
    assert.match(render(<AccountPage {...base} route={route} />), /Inloggen met ChatGPT/)
  }
  assert.match(render(<Policy route="privacy" />), /Privacy/)
  assert.match(render(<Policy route="voorwaarden" />), /Gebruiks\u00ad?voorwaarden/)
} else if (!pages) {
  assert.match(render(<LocalAccount {...base} route="registreren" />), /Maak je account/)
}
console.log(
  'Schermcontrole geslaagd voor ' +
    (pages ? 'GitHub Pages' : hosted ? 'de leeromgeving' : 'de lokale app') +
    '.',
)
