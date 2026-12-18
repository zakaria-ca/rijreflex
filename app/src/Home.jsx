import { pages, hosted, schoolUrl } from './edition'
import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Menu, X, Plus } from 'lucide-react'
import { Logo, DrivingPhoto } from './Art'
import { lessons, modules, order, lessonHref, lessonNumber } from './lessons'
import { questions, lessonSize } from './practice'
import { signCount } from './signs'
import { examSize, examMinutes, examPass } from './exam'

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
    route.startsWith('les') ||
    ['mijn', 'herhalen', 'oefentoets', 'weekcheck', 'kijktraining', 'methode'].includes(route)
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
                <a href="#lessen" aria-current={route.startsWith('les') ? 'page' : undefined}>
                  Alle theorielessen
                </a>
                <a href="#mijn" aria-current={here('mijn')}>
                  Mijn voortgang
                </a>
                <a href="#herhalen" aria-current={here('herhalen')}>
                  Slim herhalen
                </a>
                <a href="#kijktraining" aria-current={here('kijktraining')}>
                  Kijktraining
                </a>
                <a href="#oefentoets" aria-current={here('oefentoets')}>
                  Oefentoets
                </a>
                <a href="#methode" aria-current={here('methode')}>
                  Zo leer je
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

// Lessen als kaarten, in de volgorde van het leerpad.
export function Topics({ scores, drafts, ids }) {
  return (
    <div className="grid topics">
      {ids.map((id) => {
        const lesson = lessons[id]
        const score = scores[id]
        const size = lessonSize(id)
        const state =
          score === size
            ? 'Alles goed'
            : score !== undefined
              ? 'Gemaakt'
              : drafts?.[id]
                ? 'Bezig'
                : 'Nieuw'
        return (
          <a key={id} href={lessonHref(id)} className="topic">
            <span className="topicHead">
              <span className="num">
                <span className="visually-hidden">Les </span>
                {lessonNumber(id)}
              </span>
              <span className={'pill' + (score === size ? ' done' : state !== 'Nieuw' ? ' busy' : '')}>
                {state}
              </span>
            </span>
            <span className="topicTitle">{lesson.title}</span>
            <span className="topicMeta">
              {score !== undefined ? score + ' van ' + size + ' goed' : size + ' vragen'}
              <span className="bar" aria-hidden="true">
                <i style={{ width: ((score ?? 0) / size) * 100 + '%' }} />
              </span>
            </span>
          </a>
        )
      })}
    </div>
  )
}

// De zes modules van het leerpad als grote, gekleurde kaarten.
export function Modules({ scores }) {
  return (
    <div className="grid modules">
      {modules.map((m, i) => {
        const done = m.lessons.filter((id) => scores[id] != null).length
        return (
          <a key={m.id} href={'#lessen/' + m.id} className={'moduleCard tone' + i}>
            <span className="moduleNum" aria-hidden="true">
              {i + 1}
            </span>
            <span className="moduleTitle">{m.title}</span>
            <span className="moduleText">{m.text}</span>
            <span className="moduleMeta">
              {m.lessons.length} lessen{done ? ' · ' + done + ' gedaan' : ''}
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
      ? 'Ja. Je kunt alle ' +
        lessons.length +
        ' lessen, de kijktraining en het oefenexamen direct maken. Je voortgang blijft bewaard in deze browser. Je kunt een kopie opslaan bij Mijn voortgang.'
      : hosted
        ? 'Ja. Je kunt meteen oefenen. Log in met ChatGPT om verder te gaan op een ander apparaat. Je kunt je eigen gastresultaten daarna zelf overnemen.'
        : 'Ja. Alle ' +
          lessons.length +
          ' lessen, de kijktraining en het oefenexamen zijn gratis. Zonder account blijft je voortgang in deze browser op dit apparaat staan.',
  ],
  [
    'Hoe werkt slim herhalen?',
    'Na je eerste antwoord komt een vraag de volgende dag terug. Gaat het goed, dan wordt de tijd ertussen langer: drie, zeven en veertien dagen. Bij een fout krijg je direct uitleg en begin je weer bij één dag. Wist je het zeker maar was het fout, dan noemen we dat een blinde vlek. Die oefen je extra.',
  ],
  [
    'Zijn dit officiële CBR-vragen?',
    'Rijreflex is onafhankelijk. We maken onze eigen oefenvragen voor het Nederlandse autorijbewijs B. Het oefenexamen heeft dezelfde opzet als het CBR-examen (' +
      examSize +
      ' vragen, ' +
      examMinutes +
      ' minuten, ' +
      examPass +
      ' goed), maar voorspelt je uitslag niet. Kijk voor het officiële theorie-examen op de website van het CBR.',
  ],
  [
    'Is het gratis pakket genoeg voor mijn theorie-examen?',
    'Rijreflex Start heeft ' +
      lessons.length +
      ' lessen over de belangrijkste onderwerpen van het theorie-examen. Gebruik het naast je theorieboek of rijopleiding. Bespreek lastige situaties met je instructeur en kijk bij het CBR welke onderwerpen er op het examen komen.',
  ],
  [
    'Wanneer komt Rijreflex Compleet uit?',
    'We werken aan nog meer kijkoefeningen en oefenexamens. De prijs en startdatum staan nog niet vast. Je kunt alle huidige lessen kosteloos blijven gebruiken.',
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
              Korte lessen met echte verkeerssituaties. Je voorspelt eerst, oefent daarna en zegt hoe
              zeker je bent. Rijreflex laat precies terugkomen wat je nog lastig vindt.
            </p>
            <div className="actions">
              <a className="btn" href={active ? '#mijn' : lessonHref(order[0])}>
                {active ? 'Verder leren' : 'Start gratis proefles'}
              </a>
              <button className="how" onClick={() => open('uitleg')}>
                Zo werkt het
              </button>
            </div>
            <ul className="stats">
              <li>
                <b>{lessons.length}</b>lessen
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
              <span className="overline">Leerpad</span>
              <h2>Alles voor je theorie, in zes modules</h2>
            </div>
            <a href="#lessen" className="link">
              Alle {lessons.length} lessen
            </a>
          </div>
          <Modules scores={progress.scores} />
        </div>
      </section>
      <section className="wrap section">
        <div className="row sectionHead">
          <div>
            <span className="overline">Zo leer je</span>
            <h2>Een methode die écht blijft hangen</h2>
          </div>
          <a href="#methode" className="link">
            Waarom dit werkt
          </a>
        </div>
        <ol className="grid steps">
          <li>
            <h3>Voorspel eerst</h3>
            <p>
              Elke les begint met een vraag. Ook een foute gok helpt je de uitleg beter te onthouden.
            </p>
          </li>
          <li>
            <h3>Leer de regel</h3>
            <p>Korte uitleg met voorbeelden uit het verkeer en een samenvatting om te onthouden.</p>
          </li>
          <li>
            <h3>Zeker of twijfel?</h3>
            <p>Bij elke vraag zeg je hoe zeker je bent. Zo vind je je blinde vlekken.</p>
          </li>
          <li>
            <h3>Herhaal op tijd</h3>
            <p>Vragen komen terug na 1, 3, 7 en 14 dagen. Precies als je ze bijna vergeten bent.</p>
          </li>
        </ol>
      </section>
      <section className="white">
        <div className="wrap section grid features">
          <article className="box dark feature">
            <span className="tag">Nieuw</span>
            <h3>Kijktraining</h3>
            <p>
              Bewegende verkeerssituaties die bevriezen op het spannendste moment. Jij voorspelt wat er
              gebeurt. Zo leer je gevaar eerder zien.
            </p>
            <a className="btn" href="#kijktraining">
              Start de kijktraining
            </a>
          </article>
          <article className="box mint feature">
            <span className="tag green">Zoals het CBR</span>
            <h3>Oefenexamen op tijd</h3>
            <p>
              {examSize} vragen uit alle lessen, {examMinutes} minuten de tijd en {examPass} goed om te
              slagen. Zo went je aan het echte examengevoel.
            </p>
            <a className="btn green" href="#examen">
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
            <p>Alle onderwerpen van het theorie-examen auto in korte lessen.</p>
            <ul>
              {[
                lessons.length + ' lessen en ' + questionCount + ' oefenvragen',
                'Kijktraining met bewegende situaties',
                'Slim herhalen, oefentoets, oefenexamen en weekcheck',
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
              {['Alles uit Rijreflex Start', 'Nog meer kijkoefeningen', 'Extra oefenexamens'].map(
                (t) => (
                  <li key={t}>{t}</li>
                ),
              )}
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
          <a className="btn" href={active ? '#mijn' : lessonHref(order[0])}>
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
            <a href="#kijktraining">Kijktraining</a>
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
