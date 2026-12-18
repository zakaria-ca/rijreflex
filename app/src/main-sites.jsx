import { createRoot } from 'react-dom/client'
import { useEffect, useRef, useState } from 'react'
import { Header, Home, Footer } from './Home'
import { AccountPage, Dialog, Policy } from './SitesForms'
import { School } from './School'
import { anchor, lessonFromRoute } from './lessons'
import { day, initial } from './practice.js'
import { safeProgress } from './progress.js'
import { cleanProgress } from './backup.js'
import { useGuest } from './guest.js'
import { accountSync, mergeProgress } from './sync.js'
import {
  api,
  readDestination,
  chatGPTSignInPath,
  chatGPTSignOutPath,
  preserveForSignIn,
  resumeAfterSignIn,
  sameGeneration,
} from './sites-auth.js'
import './main.css'
import './school.css'

const returning = readDestination()
const page = () => location.hash.slice(1) || 'home'
const titles = {
  home: 'Autotheorie voor rijbewijs B',
  mijn: 'Mijn Rijreflex',
  oefentoets: 'Oefentoets',
  lessen: 'Theorielessen',
  les: 'Autotheorie',
  inloggen: 'Inloggen',
  pakketten: 'Pakketten',
  vragen: 'Veelgestelde vragen',
  privacy: 'Privacy',
  voorwaarden: 'Voorwaarden',
  herhalen: 'Slim herhalen',
  weekcheck: 'Weekcheck',
  examen: 'Oefenexamen',
  borden: 'Verkeersborden',
  kijktraining: 'Kijktraining',
  methode: 'Zo leer je met Rijreflex',
  contact: 'Contact',
  wachtlijst: 'Wachtlijst',
}

function App() {
  const [route, go] = useState(page),
    [modal, toggle] = useState('')
  const [pending, loading] = useState(true),
    [viewer, identify] = useState(null)
  const [locked, lock] = useState(false)
  const [message, warn] = useState(''),
    [status, statusOf] = useState(''),
    [failed, failure] = useState('')
  const [today, time] = useState(day),
    [localGuest, updateGuest] = useState(null)
  const sync = useRef(null),
    channel = useRef(null),
    saves = useRef(0),
    closing = useRef(false)
  const { guest, progress, set, reset, resetSession, saveGuest } = useGuest(
    toggle,
    warn,
    !viewer && !pending,
  )
  const refresh = () => resetSession((x) => x + 1)
  function open(value) {
    if (['contact', 'wachtlijst'].includes(value)) location.hash = value
    else toggle(value)
  }
  function attach(data) {
    const { actor, email, subscribed } = data
    const stored = safeProgress(data.progress)
    identify({ actor, email, subscribed })
    set(stored)
    const local = guest.value()
    updateGuest(local.started === null ? null : local)
    statusOf(
      stored.started == null
        ? 'Je voortgang wordt na je eerste antwoord bewaard.'
        : 'Je voortgang is opgeslagen.',
    )
    const account = accountSync(
      { ...data, email: actor },
      {
        write: ({ progress, revision }) => api('progress', { actor, progress, revision }),
        onMerge(latest, blocked) {
          if (sync.current !== account) return
          set(latest)
          if (blocked.includes(lessonFromRoute(page()))) {
            refresh()
            window.scrollTo(0, 0)
          }
        },
        onSaved(blocked) {
          if (sync.current !== account) return
          failure('')
          statusOf('Je voortgang is opgeslagen.')
          warn(
            blocked.length
              ? 'De les is op een ander apparaat of in een ander tabblad verder gevorderd. Je ziet de bewaarde versie.'
              : '',
          )
        },
        onError(e) {
          if (sync.current !== account) return
          statusOf('Nog niet opgeslagen.')
          failure(e.status === 401 ? 'expired' : e.status === 409 && !e.latest ? 'changed' : 'retry')
          warn('Voortgang niet opgeslagen. ' + e.message)
        },
      },
    )
    sync.current = account
    const draft = resumeAfterSignIn(data)
    if (draft) {
      try {
        const conflicts = new Set()
        const recovered = mergeProgress(
          safeProgress(draft.base.progress),
          cleanProgress(draft.current),
          stored,
          conflicts,
        )
        set(recovered)
        statusOf('Aan het opslaan…')
        account.save(recovered).then(() => {
          if (conflicts.size) warn('Een nieuwer resultaat uit je account is behouden.')
        })
      } catch {
        warn('Je opgeslagen resultaten zijn geladen. De tijdelijke kopie kon niet worden verwerkt.')
      }
    }
  }

  useEffect(() => {
    let active = true
    const update = () => {
      go(page())
      toggle('')
      time(day())
    }
    window.addEventListener('hashchange', update)
    const interval = setInterval(() => time(day()), 30000)
    if ('BroadcastChannel' in window) {
      const bus = new BroadcastChannel('rijreflex-sites')
      channel.current = bus
      bus.onmessage = (e) => {
        if (e.data === 'ingelogd' && !sync.current && !closing.current) location.reload()
        if (e.data === 'afgesloten' && sync.current) {
          closing.current = true
          sync.current = null
          identify(null)
          set(initial)
          toggle('')
          lock(true)
        }
      }
    }
    api('session')
      .then((data) => {
        if (!active) return
        if (data.actor) {
          attach(data)
          if (returning) channel.current?.postMessage('ingelogd')
        } else if (returning)
          warn('We konden je aanmelding niet bevestigen. Probeer opnieuw in te loggen.')
      })
      .catch(() => {
        if (active) {
          warn('Je account is niet bereikbaar. Je oefent voorlopig als gast.')
          failure('connection')
        }
      })
      .finally(() => {
        if (active) loading(false)
      })
    const back = (e) => {
      if (e.persisted) location.reload()
    }
    window.addEventListener('pageshow', back)
    return () => {
      active = false
      clearInterval(interval)
      window.removeEventListener('hashchange', update)
      window.removeEventListener('pageshow', back)
      channel.current?.close()
    }
  }, [])
  useEffect(() => {
    document.title = (titles[route.split('/')[0]] || 'Autotheorie') + ' | Rijreflex'
    const frame = requestAnimationFrame(() => {
      const target = anchor(route) && document.getElementById(anchor(route))
      if (target) target.scrollIntoView()
      else window.scrollTo(0, 0)
    })
    return () => cancelAnimationFrame(frame)
  }, [route])
  // Update the dashboard when a student switches devices. Never apply an old
  // response over an answer saved while the request was in flight.
  useEffect(() => {
    if (!viewer || failed || !['mijn', 'lessen', 'inloggen'].includes(route)) return
    let active = true
    const reload = async () => {
      const account = sync.current
      if (!account || closing.current || document.hidden || !(await account.wait())) return
      const epoch = saves.current
      const revision = account.snapshot().revision
      try {
        const data = await api('session')
        if (
          !active ||
          epoch !== saves.current ||
          account !== sync.current ||
          revision !== account.snapshot().revision
        )
          return
        if (data.actor !== viewer.actor || !sameGeneration(revision, data.revision)) {
          location.reload()
          return
        }
        if (data.revision !== revision) await account.reconnect({ ...data, email: data.actor })
        if (viewer.subscribed !== data.subscribed)
          identify((old) => ({ ...old, subscribed: data.subscribed }))
      } catch {
        /* Keep the last confirmed state while offline. */
      }
    }
    document.addEventListener('visibilitychange', reload)
    window.addEventListener('focus', reload)
    return () => {
      active = false
      document.removeEventListener('visibilitychange', reload)
      window.removeEventListener('focus', reload)
    }
  }, [viewer, failed, route])

  async function save(change) {
    if (closing.current) return false
    const account = sync.current
    if (!account) return saveGuest(change, () => !sync.current && !closing.current)
    const next = typeof change === 'function' ? change(progress) : change
    if (!next) {
      refresh()
      warn('Deze les is intussen gewijzigd. De bewaarde versie is geladen.')
      return false
    }
    saves.current++
    set(next)
    statusOf('Aan het opslaan…')
    await account.save(next)
    return account.wait()
  }
  async function removeLocal(snapshot) {
    const removed = await guest.removeImported(snapshot)
    const newCopy = guest.value()
    updateGuest(newCopy.started == null ? null : newCopy)
    return removed
  }
  async function send(kind, fields) {
    await api(kind, { ...fields, actor: viewer.actor })
    if (kind === 'wachtlijst' || kind === 'afmelden')
      identify((v) => ({ ...v, subscribed: kind === 'wachtlijst' }))
  }
  async function remove() {
    closing.current = true
    try {
      await sync.current?.wait()
      await api('delete', { actor: viewer.actor, confirm: true })
      sync.current = null
      set(initial)
      toggle('')
      channel.current?.postMessage('afgesloten')
      location.replace(chatGPTSignOutPath())
    } catch (e) {
      closing.current = false
      throw e
    }
  }
  function signout(event) {
    // Keep the sign-out as a normal top-level navigation for Sites.
    if (closing.current) {
      event.preventDefault()
      return
    }
    if (
      sync.current?.hasPending() &&
      !window.confirm(
        'Er zijn nog niet opgeslagen antwoorden. Toch uitloggen en die antwoorden verliezen?',
      )
    ) {
      event.preventDefault()
      return
    }
    channel.current?.postMessage('afgesloten')
  }
  function preserve(event) {
    if (!preserveForSignIn(viewer.actor, sync.current.snapshot(), progress)) {
      event.preventDefault()
      warn(
        'De tijdelijke kopie kan niet worden bewaard. Open de leeromgeving in een tweede tabblad, log daar in en probeer hier opnieuw.',
      )
      failure('retry')
    }
  }
  if (locked)
    return (
      <main className="wrap section narrow">
        <div className="box formBox sign-in">
          <h1>Sessie beëindigd</h1>
          <p>Je bent in een ander tabblad uitgelogd of je hebt je gegevens verwijderd.</p>
          <a className="link" href="/">
            Terug naar Rijreflex
          </a>
        </div>
      </main>
    )
  const area = route === 'inloggen' && viewer ? 'mijn' : route
  const profile = {
    viewer,
    localGuest,
    removeLocal,
    unsubscribe: () => send('afmelden', {}),
    send,
    remove,
    saving: status,
  }
  const props = {
    progress: pending ? initial : progress,
    save,
    open,
    today,
    route: area,
    profile,
    signout,
    email: viewer?.email || (viewer ? 'ChatGPT' : null),
  }
  return (
    <>
      <Header route={area} email={props.email} pending={pending} />
      {message && (
        <div className="notice" role="alert">
          {message}{' '}
          {failed === 'retry' && (
            <button className="underline" onClick={() => sync.current?.retry()}>
              Opnieuw proberen
            </button>
          )}
          {failed === 'expired' && (
            <a className="underline" href={chatGPTSignInPath()} target="_top" onClick={preserve}>
              Opnieuw inloggen
            </a>
          )}
          {['connection', 'changed'].includes(failed) && (
            <button className="underline" onClick={() => location.reload()}>
              Vernieuw de pagina
            </button>
          )}
        </div>
      )}
      <main>
        {['home', 'pakketten', 'vragen'].includes(area) ? (
          <Home {...props} />
        ) : ['privacy', 'voorwaarden'].includes(area) ? (
          <Policy route={area} />
        ) : pending ? (
          <div className="wrap section" role="status">
            Voortgang ophalen…
          </div>
        ) : ['inloggen', 'wachtlijst', 'contact'].includes(area) ? (
          <AccountPage key={area} {...props} />
        ) : (
          <School {...props} key={area + ':' + reset} />
        )}
      </main>
      <Footer open={open} />
      {modal && <Dialog {...props} type={modal} close={() => toggle('')} />}
    </>
  )
}
createRoot(document.querySelector('#root')).render(<App />)
