import { useState, useRef, useEffect } from 'react'
import {
  Check,
  LockKeyhole,
  Eye,
  EyeOff,
  X,
  BookOpen,
  CalendarCheck,
  MessageCircleQuestion,
  ShieldCheck,
} from 'lucide-react'
export async function api(endpoint, data) {
  let res, result
  try {
    res = await fetch('/api/' + endpoint, {
      method: !data ? 'GET' : endpoint === 'progress' ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Rijreflex': '1' },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(20000),
      keepalive: endpoint === 'progress',
    })
    result = await res.json()
  } catch {
    throw Error('Controleer je verbinding en probeer het opnieuw.')
  }
  if (!res.ok || !result.ok) {
    const error = Error(result.error || 'Dat is niet gelukt. Probeer het nog eens.')
    error.status = res.status
    if (res.status === 409 && 'revision' in result && 'progress' in result) error.latest = result
    throw error
  }
  return result
}
function Email() {
  return (
    <label>
      E-mailadres
      <input
        type="email"
        name="email"
        required
        autoComplete="email"
        maxLength="254"
        placeholder="jij@voorbeeld.nl"
      />
    </label>
  )
}
function Password({ fresh = false, confirm = false }) {
  const [show, toggle] = useState(false)
  return (
    <label>
      {confirm ? 'Herhaal je wachtwoord' : fresh ? 'Nieuw wachtwoord' : 'Wachtwoord'}
      <span className="pass">
        <input
          type={show ? 'text' : 'password'}
          name={confirm ? 'confirmation' : 'password'}
          required
          minLength="12"
          maxLength="128"
          placeholder={fresh ? 'Minimaal 12 tekens' : ''}
          autoComplete={fresh ? 'new-password' : 'current-password'}
        />
        <button
          type="button"
          aria-label={show ? 'Verberg wachtwoord' : 'Toon wachtwoord'}
          onClick={() => toggle(!show)}
        >
          {show ? <EyeOff /> : <Eye />}
        </button>
      </span>
    </label>
  )
}
export function Account({ route, login, progress }) {
  const [busy, wait] = useState(false),
    [error, fail] = useState('')
  const signup = route === 'registreren',
    reset = route === 'herstel'
  const title = reset ? 'Wachtwoord herstellen' : signup ? 'Maak je account' : 'Inloggen'
  async function submit(e) {
    e.preventDefault()
    if (busy) return
    const { email, password, recoveryCode, confirmation, take } = Object.fromEntries(
      new FormData(e.target),
    )
    if ((signup || reset) && confirmation !== password) return fail('De wachtwoorden verschillen.')
    wait(true)
    fail('')
    try {
      const data = await api(signup ? 'register' : reset ? 'reset' : 'login', {
        email,
        password,
        recoveryCode,
      })
      await login(data, signup && !!take)
    } catch (e) {
      fail(e.message)
      wait(false)
    }
  }
  return (
    <div className="wrap section narrow">
      <div className="box formBox">
        <i className="round">
          <LockKeyhole />
        </i>
        <h1>{title}</h1>
        <p>
          {signup
            ? 'Oefen gratis verder op al je apparaten. Je e-mailadres is je gebruikersnaam.'
            : reset
              ? 'Gebruik de persoonlijke herstelcode die je bij je registratie kreeg. Je wordt op alle andere apparaten uitgelogd.'
              : 'Ga verder met je eigen lessen en herhalingen.'}
        </p>
        <form onSubmit={submit}>
          <Email />
          {reset && (
            <label>
              Herstelcode
              <input required name="recoveryCode" autoComplete="off" maxLength="64" />
            </label>
          )}
          <Password fresh={reset || signup} />
          {(signup || reset) && <Password fresh confirm />}
          {signup && progress.started != null && (
            <label className="check">
              <input name="take" type="checkbox" defaultChecked />
              Verplaats mijn gastvoortgang naar dit account.
            </label>
          )}
          {signup && (
            <p className="minor">
              Door een account te maken ga je akkoord met de{' '}
              <a href="#voorwaarden" target="_blank">
                voorwaarden
              </a>
              . Lees ook hoe we omgaan met{' '}
              <a href="#privacy" target="_blank">
                je gegevens
              </a>
              .
            </p>
          )}
          {!signup && !reset && (
            <a href="#herstel" className="underline minor">
              Wachtwoord vergeten?
            </a>
          )}
          {error && <p role="alert">{error}</p>}
          <button disabled={busy} className="btn">
            {busy
              ? 'Even geduld…'
              : signup
                ? 'Gratis registreren'
                : reset
                  ? 'Wachtwoord wijzigen'
                  : 'Inloggen'}
          </button>
        </form>
        <p className="center">
          {signup || reset ? (
            <a className="underline" href="#inloggen">
              Terug naar inloggen
            </a>
          ) : (
            <>
              Nog geen account? <a href="#registreren">Registreer gratis</a>
            </>
          )}
        </p>
      </div>
    </div>
  )
}
function Contact({ waitlist, close }) {
  const [done, setDone] = useState(false),
    [busy, wait] = useState(false),
    [error, fail] = useState('')
  async function submit(e) {
    e.preventDefault()
    if (busy) return
    const values = Object.fromEntries(new FormData(e.target))
    wait(true)
    fail('')
    try {
      await api(waitlist ? 'wachtlijst' : 'contact', { ...values, consent: !!values.consent })
      setDone(true)
    } catch (e) {
      fail(e.message)
    } finally {
      wait(false)
    }
  }
  return done ? (
    <>
      <i className="round">
        <Check />
      </i>
      <h2 id="modalTitle">{waitlist ? 'Je staat op de lijst!' : 'Bericht ontvangen'}</h2>
      <p>
        {waitlist
          ? 'Je aanmelding voor de eenmalige melding is opgeslagen.'
          : 'Je bericht staat bij ons klaar. Bedankt voor je vraag.'}
      </p>
      <button className="btn" onClick={close}>
        Sluiten
      </button>
    </>
  ) : (
    <>
      <h2 id="modalTitle">{waitlist ? 'Rijreflex Compleet' : 'Neem contact op'}</h2>
      <p>
        {waitlist
          ? 'We werken aan het uitgebreide pakket. Schrijf je vrijblijvend in voor een bericht zodra het beschikbaar is.'
          : 'Heb je een vraag of een tip over een les? Laat het ons hier weten.'}
      </p>
      <form onSubmit={submit}>
        {!waitlist && (
          <label>
            Je naam
            <input required name="name" autoComplete="name" maxLength="100" />
          </label>
        )}
        <Email />
        {waitlist ? (
          <label className="check">
            <input name="consent" type="checkbox" required />
            Ik wil één e-mail ontvangen zodra Rijreflex Compleet beschikbaar is.
          </label>
        ) : (
          <label>
            Je bericht
            <textarea required name="message" rows="4" maxLength="3000" />
          </label>
        )}
        <p className="minor">
          {waitlist
            ? 'Je kunt je afmelden via het contactformulier. We bewaren je adres maximaal 180 dagen.'
            : 'Deel geen wachtwoorden of herstelcodes. We bewaren je bericht maximaal 90 dagen.'}{' '}
          <a href="#privacy" target="_blank">
            Privacy
          </a>
        </p>
        {error && <p role="alert">{error}</p>}
        <button disabled={busy} className="btn">
          {busy ? 'Even geduld…' : waitlist ? 'Schrijf me in' : 'Verstuur bericht'}
        </button>
      </form>
    </>
  )
}
export function Dialog({ type, close, signout, code, save, email, reconnect }) {
  const ref = useRef()
  const [busy, wait] = useState(false),
    [error, fail] = useState('')
  useEffect(() => {
    const d = ref.current
    d.showModal()
    return () => d.close()
  }, [])
  async function exit(e) {
    e.preventDefault()
    if (busy) return
    wait(true)
    try {
      const password = new FormData(e.target).get('password')
      if (type === 'reauth') {
        await reconnect(await api('login', { email, password }))
        close()
      } else await signout(password)
    } catch (e) {
      fail(e.message)
      wait(false)
    }
  }
  const secure = type === 'code'
  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault()
        if (!secure) close()
      }}
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === ref.current && !secure) close()
      }}
    >
      <div className="dialogBody">
        {!secure && (
          <button className="close" aria-label="Sluiten" onClick={close}>
            <X />
          </button>
        )}
        {secure ? (
          <>
            <i className="round">
              <ShieldCheck />
            </i>
            <h2 id="modalTitle">Bewaar je herstelcode</h2>
            <p>
              Dit is de enige manier om een vergeten wachtwoord te herstellen. Bewaar de code nu in je
              wachtwoordmanager. Je ziet hem maar één keer. Een eerdere code vervalt.
            </p>
            <code>{code}</code>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                close()
              }}
            >
              <label className="check">
                <input type="checkbox" required />
                Ik heb mijn herstelcode veilig bewaard.
              </label>
              <button className="btn">Naar Mijn Rijreflex</button>
            </form>
          </>
        ) : type === 'uitleg' ? (
          <>
            <h2 id="modalTitle">Zo werkt Rijreflex</h2>
            {[
              [
                BookOpen,
                'Kies een les',
                'Lees drie korte stukken over één verkeerssituatie. Leg de regel daarna hardop uit in je eigen woorden.',
              ],
              [
                MessageCircleQuestion,
                'Probeer het zelf',
                'Beantwoord vier vragen. Je krijgt direct uitleg, ook als je antwoord goed is.',
              ],
              [
                CalendarCheck,
                'Kom morgen terug',
                'In Mijn voortgang staan je herhalingen. Na een week krijg je acht nieuwe situaties in de weekcheck.',
              ],
            ].map(([Icon, title, text]) => (
              <div className="step" key={title}>
                <i className="round">
                  <Icon />
                </i>
                <div>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </div>
              </div>
            ))}
            <a className="btn" href="#les/1" onClick={close}>
              Start gratis proefles
            </a>
          </>
        ) : type === 'reauth' ? (
          <>
            <h2 id="modalTitle">Opnieuw inloggen</h2>
            <p>Je sessie is verlopen. Log in om je antwoorden uit dit tabblad alsnog op te slaan.</p>
            <form onSubmit={exit}>
              <label>
                E-mailadres
                <input type="email" autoComplete="username" value={email} readOnly />
              </label>
              <Password />
              {error && <p role="alert">{error}</p>}
              <button className="btn" disabled={busy}>
                {busy ? 'Even geduld…' : 'Inloggen en opslaan'}
              </button>
            </form>
          </>
        ) : type === 'delete' ? (
          <>
            <h2 id="modalTitle">Account verwijderen?</h2>
            <p>
              Je toegang en alle opgeslagen resultaten van dit account verdwijnen definitief. Je wordt op
              alle apparaten uitgelogd.
            </p>
            <form onSubmit={exit}>
              <Password />
              {error && <p role="alert">{error}</p>}
              <button disabled={busy} className="btn danger">
                Definitief verwijderen
              </button>
              <button type="button" className="cancel" onClick={close}>
                Annuleren
              </button>
            </form>
          </>
        ) : type === 'clear' ? (
          <>
            <h2 id="modalTitle">Opnieuw beginnen?</h2>
            <p>Al je gastresultaten en herhalingen in deze browser worden verwijderd.</p>
            <button
              className="btn danger"
              onClick={() => {
                save({ scores: {}, cards: {}, started: null, test: null, week: null, lastLesson: null })
                close()
              }}
            >
              Voortgang wissen
            </button>
          </>
        ) : (
          <Contact waitlist={type === 'wachtlijst'} close={close} />
        )}
      </div>
    </dialog>
  )
}

export function Policy({ route, open }) {
  return (
    <div className="section wrap reading">
      <div className="box prose">
        {route === 'privacy' ? (
          <>
            <h1>Privacy</h1>
            <p>
              Deze proefversie van Rijreflex gebruikt geen advertentiecookies of externe analysetools.
              Gebruik bij het testen een testadres en een uniek wachtwoord.
            </p>
            <h3>Leren zonder account</h3>
            <p>
              Je gastvoortgang blijft alleen in deze browser staan tot je die wist via Mijn voortgang, de
              sitegegevens verwijdert of de resultaten verplaatst naar een nieuw account.
            </p>
            <h3>Je account</h3>
            <p>
              We gebruiken je e-mailadres als gebruikersnaam en bewaren je scores, les en herhaalplanning
              om de dienst te leveren. Je wachtwoord en herstelcode worden als cryptografische hashes
              bewaard. Een noodzakelijke sessiecookie houdt je tot 14 dagen ingelogd. De accountgegevens
              verdwijnen na 24 maanden inactiviteit of wanneer je je account verwijdert via Mijn
              voortgang.
            </p>
            <h3>Contact en wachtlijst</h3>
            <p>
              We gebruiken je naam, e-mailadres en bericht om je vraag af te handelen en bewaren ze tot
              90 dagen. Voor de wachtlijst verwerken we met je toestemming je e-mailadres en het
              aanmeldmoment voor één e-mail, maximaal 180 dagen. Je kunt je toestemming altijd intrekken
              via Contact. Deze gegevens staan los van je leeraccount.
            </p>
            <h3>Beveiliging en rechten</h3>
            <p>
              De server verwerkt tijdelijk je netwerkadres om misbruik te beperken. Wil je je gegevens
              inzien, wijzigen, meenemen of verwijderen? Gebruik het contactformulier. Je kunt ook een
              klacht indienen bij de Autoriteit Persoonsgegevens.
            </p>
          </>
        ) : (
          <>
            <h1>Gebruiks&shy;voorwaarden</h1>
            <h3>Een gratis startcursus</h3>
            <p>
              Rijreflex is een proefversie voor de Nederlandse autotheorie B. Je kunt de startcursus
              gratis en voor persoonlijk gebruik volgen. Er is geen abonnement. Aanmelden voor de
              wachtlijst is vrijblijvend.
            </p>
            <h3>Jouw voorbereiding</h3>
            <p>
              De cursus geeft een eerste kennismaking met een selectie van de verkeersregels. Gebruik
              actuele lesmaterialen en bespreek vragen met je instructeur. Rijreflex is onafhankelijk van
              het CBR. De vragen zijn zelfgeschreven. Een score geeft geen garantie dat je slaagt of dat
              je veilig kunt rijden. Oefen alleen als je niet aan het verkeer deelneemt.
            </p>
            <h3>Je gegevens</h3>
            <p>
              Maak alleen een account met je eigen e-mailadres. Bewaar je wachtwoord en herstelcode
              veilig en deel ze met niemand. Bekijk ons <a href="#privacy">privacybeleid</a> voor meer
              informatie over gegevensgebruik. Probeer geen toegang te krijgen tot de accounts van
              anderen.
            </p>
          </>
        )}
        <button className="link" onClick={() => open('contact')}>
          Neem contact op
        </button>
      </div>
    </div>
  )
}
