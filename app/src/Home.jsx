import { pages, hosted, schoolUrl } from './edition'
import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Menu, X, Plus } from 'lucide-react'
import { Logo, DrivingPhoto } from './Art'
import { lessons } from './lessons'
import { questions } from './practice'
import { signCount } from './signs'
import { examSize, examMinutes } from './exam'

const questionCount = questions.length

export function Header({ email, route, pending }) {
  const [menu, setMenu] = useState(false)
  const [drop, setDrop] = useState(false)
  const bar = useRef(null)
  const toggleMenu = useRef(null)
  const toggleLessons = useRef(null)
  useEffect(() => {
    if (menu) toggleLessons.current?.focus({ preventScroll: true })
  }, [menu])
  const close = () => {
    setMenu(false)
    setDrop(false)
  }
  useEffect(() => {
    function out(e) {
      if (!bar.current.contains(e.target)) close()
    }
    function esc(e) {
      if (e.key !== 'Escape') return
      if (toggleMenu.current?.getAttribute('aria-expanded') === 'true') toggleMenu.current.focus()
      else if (toggleLessons.current?.getAttribute('aria-expanded') === 'true')
        toggleLessons.current.focus()
      close()
    }
    document.addEventListener('pointerdown', out)
    document.addEventListener('focusin', out)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', out)
      document.removeEventListener('focusin', out)
      document.removeEventListener('keydown', esc)
    }
  }, [])
  useEffect(close, [route])
  const here = (name) => (name === route ? 'page' : undefined)
  const learning =
    route === 'lessen' ||
    route === 'mijn' ||
    route === 'herhalen' ||
    route === 'oefentoets' ||
    route.startsWith('les/')
  return (
    <header
      id="home"
      ref={bar}
      onClick={(e) => {
        if (e.target.closest('a')) close()
      }}
    >
      <div className="nav">
        <Logo />
        <nav id="navigation" aria-label="Hoofdnavigatie" className={menu ? 'visible' : ''}>
          <div className="drop">
            <button
              ref={toggleLessons}
              className={learning ? 'current' : undefined}
              aria-controls={drop ? 'lesson-links' : undefined}
              aria-expanded={drop}
              onClick={() => setDrop(!drop)}
            >
              Theorie leren <ChevronDown size={16} />
            </button>
            {drop && (
              <div id="lesson-links" className="dropdown">
                <a
                  href="#lessen"
                  aria-current={route === 'lessen' || route.startsWith('les/') ? 'page' : undefined}
                >
                  Alle theorielessen
                </a>
                <a href="#mijn" aria-current={here('mijn')}>
                  Mijn voortgang
                </a>
                <a href="#herhalen" aria-current={here('herhalen')}>
                  Slim herhalen
                </a>
                <a href="#oefentoets" aria-current={here('oefentoets')}>
                  Oefentoets
                </a>
              </div>
            )}
          </div>
          <a href="#examen" aria-current={here('examen')}>
            Oefenexamen
          </a>
          <a href="#borden" aria-current={here('borden')}>
            Verkeersborden
          </a>
          <a href="#pakketten" aria-current={here('pakketten')}>
            Pakketten
          </a>
          <a href="#vragen" aria-current={here('vragen')}>
            Vragen
          </a>
        </nav>
        <a
          href={pages ? (schoolUrl ? schoolUrl + '#inloggen' : '#mijn') : email ? '#mijn' : '#inloggen'}
          className="btn small"
        >
          {pages
            ? schoolUrl
              ? 'Inloggen'
              : 'Voortgang'
            : pending
              ? 'Even geduld'
              : email
                ? 'Mijn Rijreflex'
                : 'Inloggen'}
        </a>
        <button
          ref={toggleMenu}
          aria-controls="navigation"
          className="menu"
          aria-label="Menu"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

const topics = [
  'Voorrang',
  'Afslaan',
  'Verkeers\u00adborden',
  'Snelheid',
  'Inhalen',
  'Parkeren',
  'Verlichting',
  'Veiligheid',
]
export function Topics({ scores, all = false }) {
  return (
    <div className="grid topics">
      {lessons.slice(0, all ? 8 : 4).map((l, n) => {
        const score = scores[n]
        return (
          <a key={l.title} href={'#les/' + (n + 1)} className="topic">
            <span className="topicHead">
              <span className="num" aria-label={'Les ' + (n + 1)}>
                {n + 1}
              </span>
              <span className={'pill' + (score === 4 ? ' done' : score !== undefined ? ' busy' : '')}>
                {score === undefined ? 'Nieuw' : score === 4 ? 'Alles goed' : 'Gemaakt'}
              </span>
            </span>
            <span className="topicTitle">{all ? l.title : topics[n]}</span>
            <span className="topicMeta">
              {score !== undefined ? score + ' van 4 goed' : '4 vragen'}
              <span className="bar" aria-hidden="true">
                <i style={{ width: ((score ?? 0) / 4) * 100 + '%' }} />
              </span>
            </span>
          </a>
        )
      })}
    </div>
  )
}

const faq = [
  [
    'Kan ik zonder account beginnen?',
    pages
      ? 'Ja. Je kunt alle acht lessen en de oefentoets direct maken. Je voortgang blijft bewaard in deze browser. Je kunt een kopie opslaan bij Mijn voortgang.'
      : hosted
        ? 'Ja. Je kunt meteen oefenen. Log in met ChatGPT om verder te gaan op een ander apparaat. Je kunt je eigen gastresultaten daarna zelf overnemen.'
        : 'Ja. Alle acht lessen en de oefentoets zijn gratis. Zonder account blijft je voortgang in deze browser op dit apparaat staan.',
  ],
  [
    'Hoe werkt slim herhalen?',
    'Na je eerste antwoord komt een vraag de volgende dag terug. Gaat het goed, dan wordt de tijd ertussen langer. Bij een fout krijg je direct uitleg en kun je de vraag ook meteen opnieuw oefenen. In Mijn voortgang zie je wanneer er weer vragen klaarstaan.',
  ],
  [
    'Zijn dit officiële CBR-vragen?',
    'Rijreflex is onafhankelijk. We maken onze eigen oefenvragen voor het Nederlandse autorijbewijs B. De oefentoets bestaat uit tien vragen en voorspelt je examenuitslag niet. Kijk voor het officiële theorie-examen op de website van het CBR.',
  ],
  [
    'Is het gratis pakket genoeg voor mijn theorie-examen?',
    'Het startpakket behandelt een selectie verkeersregels. Gebruik het naast je theorieboek of rijopleiding. Bespreek lastige situaties met je instructeur en controleer of je alle examenonderwerpen hebt behandeld.',
  ],
  [
    'Wanneer komt Rijreflex Compleet uit?',
    'We werken aan extra lessen en langere toetsen. De prijs en startdatum staan nog niet vast. Je kunt de huidige acht lessen kosteloos blijven gebruiken.',
  ],
]

export function Home({ open, progress }) {
  const active = progress.started != null
  return (
    <>
      <div className="heroBand">
        <div className="hero wrap">
          <div className="intro">
            <div className="category">
              Autotheorie <span aria-hidden="true">/</span> Rijbewijs B
            </div>
            <h1>
              Haal je theorie. <span>Stap voor stap.</span>
            </h1>
            <p>
              Oefen herkenbare verkeerssituaties in korte lessen. Je ziet direct waarom een antwoord goed
              of fout is en je herhaalt precies wat je nog lastig vindt.
            </p>
            <div className="actions">
              <a className="btn" href={active ? '#mijn' : '#les/1'}>
                {active ? 'Verder leren' : 'Start gratis proefles'}
              </a>
              <button className="how" onClick={() => open('uitleg')}>
                Zo werkt het
              </button>
            </div>
            <ul className="stats">
              <li>
                <b>8</b>lessen
              </li>
              <li>
                <b>{questionCount}</b>oefenvragen
              </li>
              <li>
                <b>{signCount}</b>verkeersborden
              </li>
              <li>
                <b>€ 0</b>om te beginnen
              </li>
            </ul>
          </div>
          <DrivingPhoto />
        </div>
      </div>
      <section className="white">
        <div className="wrap section">
          <div className="row sectionHead">
            <div>
              <span className="overline">Theorielessen</span>
              <h2>Wat wil je oefenen?</h2>
            </div>
            <a href="#lessen" className="link">
              Alle lessen
            </a>
          </div>
          <Topics scores={progress.scores} />
        </div>
      </section>
      <section className="wrap section">
        <span className="overline">Zo werkt het</span>
        <h2>In drie stappen klaar voor je examen</h2>
        <ol className="grid steps" style={{ marginTop: '1.75rem' }}>
          <li>
            <h3>Leer de regel</h3>
            <p>Elke les legt één onderwerp kort en duidelijk uit, met voorbeelden uit het verkeer.</p>
          </li>
          <li>
            <h3>Oefen met uitleg</h3>
            <p>Na elke vraag zie je meteen waarom het antwoord klopt. Een hint helpt als je twijfelt.</p>
          </li>
          <li>
            <h3>Herhaal en test</h3>
            <p>Fouten komen vanzelf terug. Daarna test je jezelf met een oefenexamen op tijd.</p>
          </li>
        </ol>
      </section>
      <section className="white">
        <div className="wrap section grid features">
          <article className="box dark feature">
            <span className="tag">Nieuw</span>
            <h3>Oefenexamen op tijd</h3>
            <p>
              {examSize} vragen uit alle onderwerpen, {examMinutes} minuten de tijd en pas aan het eind
              je uitslag. Zo went je aan het echte examengevoel.
            </p>
            <a className="btn" href="#examen">
              Start oefenexamen
            </a>
          </article>
          <article className="box feature">
            <span className="tag blue">Naslag</span>
            <h3>Verkeersborden</h3>
            <p>
              Bekijk de belangrijkste borden per soort: waarschuwing, verbod, gebod en voorrang. Met bij
              elk bord een korte uitleg.
            </p>
            <a className="btn blue" href="#borden">
              Bekijk de borden
            </a>
          </article>
        </div>
      </section>
      <section className="wrap section" id="pakketten">
        <span className="overline">Pakketten</span>
        <h2>Welk pakket past bij jou?</h2>
        <div className="grid plans" style={{ marginTop: '1.75rem' }}>
          <article className="box">
            <span className="tag">Gratis</span>
            <h3>Rijreflex Start</h3>
            <p>Leg je basis met korte lessen voor de auto.</p>
            <ul>
              {[
                '8 lessen en 32 oefenvragen',
                'Persoonlijke herhaling met uitleg',
                'Oefentoets, oefenexamen en weekcheck',
              ].map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <a className="btn" href="#lessen">
              Bekijk alle lessen
            </a>
          </article>
          <article className="box featured">
            <span className="tag blue">In ontwikkeling</span>
            <h3>Rijreflex Compleet</h3>
            <p>Meer oefenmateriaal voor je voorbereiding op het theorie-examen.</p>
            <ul>
              {[
                'Alles uit Rijreflex Start',
                'Meer onderwerpen en kijkoefeningen',
                'Uitgebreide oefenexamens',
              ].map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {pages ? (
              schoolUrl ? (
                <a className="btn blue" href={schoolUrl + '#wachtlijst'}>
                  Bekijk de wachtlijst
                </a>
              ) : (
                <p className="soon">De startdatum is nog niet bekend.</p>
              )
            ) : (
              <button className="btn blue" onClick={() => open('wachtlijst')}>
                Houd me op de hoogte
              </button>
            )}
          </article>
        </div>
      </section>
      <section className="white" id="vragen">
        <div className="wrap section faq">
          <div>
            <span className="overline">Vragen</span>
            <h2>Veelgestelde vragen</h2>
            {pages ? (
              schoolUrl && (
                <a className="link" href={schoolUrl + '#contact'}>
                  Neem contact op
                </a>
              )
            ) : (
              <button className="link" onClick={() => open('contact')}>
                Neem contact op
              </button>
            )}
          </div>
          <div>
            {faq.map(([q, a], i) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus />
                </summary>
                <p>
                  {a}
                  {i === 2 && (
                    <>
                      {' '}
                      <a href="https://www.cbr.nl/" target="_blank" rel="noopener noreferrer">
                        Naar het CBR
                      </a>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap section">
        <div className="box dark cta">
          <div>
            <h2>Klaar om te beginnen?</h2>
            <p>De eerste les duurt maar een paar minuten. Je hebt geen account nodig.</p>
          </div>
          <a className="btn" href={active ? '#mijn' : '#les/1'}>
            {active ? 'Verder leren' : 'Start gratis proefles'}
          </a>
        </div>
      </section>
    </>
  )
}

export function Footer({ open }) {
  return (
    <footer>
      <div className="wrap">
        <div className="row">
          <Logo />
          <div className="footLinks">
            <a href="#lessen">Lessen</a>
            <a href="#examen">Oefenexamen</a>
            <a href="#borden">Verkeersborden</a>
            <a href="#mijn">Mijn voortgang</a>
            <button onClick={() => open('uitleg')}>Zo werkt het</button>
            {pages ? (
              schoolUrl && <a href={schoolUrl + '#contact'}>Contact</a>
            ) : (
              <button onClick={() => open('contact')}>Contact</button>
            )}
          </div>
        </div>
        <div className="row fine">
          <small>
            © {new Date().getFullYear()} Rijreflex · Onafhankelijke oefensite voor rijbewijs B
          </small>
          <div className="footLinks">
            <a href="#privacy">Privacy</a>
            <a href="#voorwaarden">Voorwaarden</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
