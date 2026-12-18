import { useState, useRef, useEffect } from 'react'
import { LockKeyhole, X, Check } from 'lucide-react'
import { chatGPTSignInPath } from './sites-auth.js'
import { Dialog as PracticeDialog } from './StaticForms'

function SignIn({ next, active }) {
  return (
    <>
      <i className="round">
        <LockKeyhole />
      </i>
      <h1>Inloggen</h1>
      <p>
        {next === 'contact'
          ? 'Log in om een bericht te sturen.'
          : next === 'wachtlijst'
            ? 'Log in om je aan te melden voor de wachtlijst.'
            : 'Bewaar je resultaten en ga op een ander apparaat verder waar je gebleven was.'}
      </p>
      {active && (
        <p className="note">Na het inloggen kun je je gastresultaten toevoegen via Mijn voortgang.</p>
      )}
      <div className="actions">
        <a className="btn" href={chatGPTSignInPath(next)} target="_top">
          Inloggen met ChatGPT
        </a>
      </div>
      <p className="note">
        Je logt in bij ChatGPT. Rijreflex krijgt een accountkenmerk en je e-mailadres. Je wachtwoord en
        gesprekken blijven privé.
      </p>
      <p className="note">
        <a href="#privacy">Privacy</a> · <a href="#voorwaarden">Voorwaarden</a>
      </p>
      <a className="link" href="#lessen">
        Verder als gast
      </a>
    </>
  )
}

function Message({ profile, type }) {
  const { viewer, send, unsubscribe } = profile
  const [sent, done] = useState(false),
    [busy, wait] = useState(false),
    [error, fail] = useState('')
  const list = type === 'wachtlijst'
  async function submit(event) {
    event.preventDefault()
    if (busy) return
    const values = new FormData(event.currentTarget)
    wait(true)
    fail('')
    try {
      await send(type, {
        consent: values.has('consent'),
        ...(list ? {} : { message: values.get('message') }),
      })
      done(true)
    } catch (e) {
      fail(e.message)
    } finally {
      wait(false)
    }
  }
  if (sent || (list && viewer.subscribed))
    return (
      <>
        <i className="round">
          <Check />
        </i>
        <h1>{list ? 'Je staat op de wachtlijst' : 'Je bericht is opgeslagen'}</h1>
        <p>
          {list
            ? 'We hebben je aanmelding voor één bericht over Rijreflex Compleet ontvangen.'
            : 'Je vraag staat bij Rijreflex klaar om te lezen. Je ontvangt geen automatische e-mail.'}
        </p>
        {list && (
          <button
            className="underline"
            onClick={async () => {
              try {
                await unsubscribe()
                done(false)
              } catch (e) {
                fail(e.message)
              }
            }}
          >
            Afmelden voor de wachtlijst
          </button>
        )}
        {error && <p role="alert">{error}</p>}
        <a className="link" href="#mijn">
          Naar Mijn voortgang
        </a>
      </>
    )
  return (
    <>
      <h1>{list ? 'Rijreflex Compleet' : 'Neem contact op'}</h1>
      <p>
        {list
          ? 'Uitgebreide oefenexamens en extra lessen zijn in ontwikkeling. Je kunt je vrijblijvend aanmelden voor één bericht.'
          : 'Heb je een vraag over een verkeerssituatie of over de website? Deel geen wachtwoorden of gevoelige gegevens.'}
      </p>
      {viewer.email ? (
        <form onSubmit={submit}>
          {!list && (
            <label>
              Je bericht
              <textarea required name="message" rows="5" maxLength="3000" />
            </label>
          )}
          <label className="check">
            <input name="consent" type="checkbox" required />
            <span>
              {list
                ? 'Ik wil één bericht over Rijreflex Compleet ontvangen op '
                : 'Rijreflex mag mijn vraag beantwoorden via '}
              <strong>{viewer.email}</strong>.
            </span>
          </label>
          <p className="note">
            {list
              ? 'Je kunt je afmelden via Mijn voortgang.'
              : 'Alleen de beheerder kan je bericht lezen.'}{' '}
            <a href="#privacy">Lees het privacybeleid</a>.
          </p>
          {error && <p role="alert">{error}</p>}
          <button disabled={busy} className="btn">
            {busy ? 'Even geduld…' : list ? 'Schrijf me in' : 'Verstuur bericht'}
          </button>
        </form>
      ) : (
        <p>Er is geen e-mailadres beschikbaar bij je account. Je kunt wel alle lessen gebruiken.</p>
      )}
      <a href="#home" className="link">
        Terug naar Rijreflex
      </a>
    </>
  )
}
export function AccountPage({ route, profile, progress }) {
  return (
    <div className="wrap section narrow">
      <div className="box formBox sign-in">
        {profile.viewer ? (
          <Message profile={profile} type={route} />
        ) : (
          <SignIn active={progress.started != null} next={route} />
        )}
      </div>
    </div>
  )
}

function Remove({ close, remove }) {
  const ref = useRef(null)
  const [error, warn] = useState(''),
    [busy, wait] = useState(false)
  useEffect(() => {
    const d = ref.current
    d.showModal()
    return () => d.close()
  }, [])
  async function submit(e) {
    e.preventDefault()
    if (busy) return
    wait(true)
    try {
      await remove()
    } catch (e) {
      warn(e.message)
      wait(false)
    }
  }
  return (
    <dialog
      ref={ref}
      aria-labelledby="modalTitle"
      onCancel={(e) => {
        e.preventDefault()
        if (!busy) close()
      }}
    >
      <div className="dialogBody">
        <button className="close" aria-label="Sluiten" disabled={busy} onClick={close}>
          <X />
        </button>
        <h2 id="modalTitle">Mijn gegevens verwijderen?</h2>
        <p>
          Dit verwijdert je online voortgang, contactberichten en inschrijving op de wachtlijst van deze
          leeromgeving. Je ChatGPT-account, gedownloade kopieën en gastresultaten blijven bestaan.
        </p>
        <form onSubmit={submit}>
          <label className="check">
            <input required type="checkbox" />
            Ik wil deze Rijreflex-gegevens definitief verwijderen.
          </label>
          {error && <p role="alert">{error}</p>}
          <button className="btn danger" disabled={busy}>
            Definitief verwijderen
          </button>
          <button type="button" className="cancel" disabled={busy} onClick={close}>
            Annuleren
          </button>
        </form>
      </div>
    </dialog>
  )
}

export function Dialog(props) {
  return props.type === 'delete' ? (
    <Remove close={props.close} remove={props.profile.remove} />
  ) : (
    <PracticeDialog {...props} />
  )
}

export function Policy({ route }) {
  return (
    <div className="wrap section reading">
      <article className="box prose">
        {route === 'privacy' ? (
          <>
            <h1>Privacy</h1>
            <p>
              Als gast oefen je in je browser. Je kunt je resultaten wissen bij{' '}
              <a href="#mijn">Mijn voortgang</a>. Wis ook eventuele kopieën die je zelf hebt gedownload.
              Gastresultaten op de GitHub-oefensite staan los van deze leeromgeving.
            </p>
            <h3>Inloggen en resultaten</h3>
            <p>
              ChatGPT verzorgt het inloggen. De leeromgeving ontvangt een accountkenmerk en eventueel je
              e-mailadres. Voor je voortgang bewaren we een afgeleid accountkenmerk, scores, welke
              antwoorden goed of fout waren, je herhalingen en de laatste wijziging. Na een jaar zonder
              nieuwe antwoorden vervalt deze voortgang.
            </p>
            <p>
              Bij opnieuw inloggen na een mislukte opslag kan dit tabblad je openstaande antwoorden
              tijdelijk vasthouden. Rijreflex gebruikt deze kopie alleen voor hetzelfde account en
              maximaal tien minuten. Sluit het tabblad om de kopie te wissen.
            </p>
            <h3>Contact en wachtlijst</h3>
            <p>
              Bij <a href="#contact">contact</a> bewaren we met je toestemming je bericht en e-mailadres
              voor een antwoord. Na 90 dagen vervallen die gegevens. Bij de wachtlijst gaat het om je
              adres en toestemming voor één melding. Die vervallen na 180 dagen. Verlopen gegevens worden
              opgeruimd bij het volgende ingelogde bezoek. Je kunt je altijd afmelden via Mijn voortgang.
            </p>
            <p>
              Je kunt je online gegevens zelf verwijderen via Mijn voortgang. Voor andere privacyvragen
              kun je het contactformulier gebruiken. ChatGPT Sites en Cloudflare verzorgen de hosting en
              beveiliging en kunnen daarvoor technische gegevens verwerken. We gebruiken geen
              advertentietrackers.
            </p>
          </>
        ) : (
          <>
            <h1>Gebruiks&shy;voorwaarden</h1>
            <p>
              Deze gratis startcursus voor rijbewijs B bevat eigen oefenvragen over een selectie van de
              Nederlandse verkeersregels. Gebruik de lessen ter aanvulling op je rijopleiding. Controleer
              de actualiteit met je rijinstructeur en oefen alleen buiten het verkeer.
            </p>
            <p>
              Rijreflex is onafhankelijk van het CBR. Een score voorspelt geen examenuitslag. Er zijn
              geen betaalde functies actief. Aanmelden voor de wachtlijst verplicht je tot niets.
            </p>
            <p>
              Voor het online bewaren van je voortgang gebruik je een eigen ChatGPT-account. Daarvoor
              gelden de{' '}
              <a
                href="https://openai.com/policies/terms-of-use/"
                target="_blank"
                rel="noopener noreferrer"
              >
                voorwaarden van OpenAI
              </a>
              . Je kunt ook als gast oefenen.
            </p>
          </>
        )}
        <a className="link" href="#home">
          Terug naar Rijreflex
        </a>
      </article>
    </div>
  )
}
