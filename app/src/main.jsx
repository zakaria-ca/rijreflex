import { createRoot } from 'react-dom/client'
import { useEffect, useRef, useState } from 'react'
import { Header, Home, Footer } from './Home'
import { Account, Dialog, Policy, api } from './Forms'
import { School } from './School'
import { anchor, lessonFromRoute } from './lessons'
import { day } from './practice'
import { safeProgress } from './progress'
import { useGuest } from './guest'
import { accountSync } from './sync'
import './main.css'
import './school.css'

const page = () => location.hash.slice(1) || 'home'
const labels = {
  home: 'Gratis online autotheorie voor rijbewijs B',
  mijn: 'Mijn Rijreflex',
  oefentoets: 'Oefentoets',
  lessen: 'Theorielessen',
  les: 'Autotheorie',
  registreren: 'Account maken',
  herstel: 'Wachtwoord herstellen',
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
}
function App() {
  const [route, go] = useState(page)
  const [modal, open] = useState('')
  const [email, user] = useState(null)
  const [pending, loading] = useState(true)
  const [message, warn] = useState('')
  const { guest, progress, set, reset, resetSession, saveGuest } = useGuest(
    open,
    warn,
    !email && !pending,
  )
  const [today, time] = useState(day)
  const sync = useRef(null)
  const [failure, setFailure] = useState(null)
  const session = useRef(0)
  const [code, recover] = useState('')
  const notice = useRef(null)
  useEffect(() => {
    if (!('BroadcastChannel' in window)) return
    const changes = new BroadcastChannel('rijreflex-session')
    notice.current = changes
    changes.onmessage = async (event) => {
      if (event.data === 'renew' && sync.current) {
        const data = await api('session').catch(() => null)
        if (data?.email && data.email === sync.current?.email) {
          await sync.current.reconnect(data)
          return
        }
      }
      location.reload()
    }
    return () => changes.close()
  }, [])
  useEffect(() => {
    const update = () => {
      go(page())
      open('')
      time(day())
    }
    window.addEventListener('hashchange', update)
    const interval = setInterval(() => time(day()), 30000)
    const token = session.current
    api('session')
      .then((data) => {
        if (token === session.current && data.email) loadProfile(data)
      })
      .catch(() => warn('Geen verbinding met je account. Je oefent nu als gast.'))
      .finally(() => loading(false))
    return () => {
      clearInterval(interval)
      window.removeEventListener('hashchange', update)
    }
  }, [])
  useEffect(() => {
    const timer = requestAnimationFrame(() => {
      const target = anchor(route) && document.getElementById(anchor(route))
      if (target) target.scrollIntoView()
      else window.scrollTo(0, 0)
    })
    document.title = (labels[route.split('/')[0]] || 'Autotheorie') + ' | Rijreflex'
    return () => cancelAnimationFrame(timer)
  }, [route])
  function loadProfile(data, importGuest = false) {
    setFailure(null)
    warn('')
    user(data.email)
    const account = accountSync(data, {
      write: (request) => api('progress', request),
      onMerge(updated, blocked) {
        if (sync.current !== account) return
        set(updated)
        if (blocked.includes(lessonFromRoute(page()))) {
          resetSession((x) => x + 1)
          window.scrollTo(0, 0)
        }
      },
      onSaved(blocked) {
        if (sync.current !== account) return
        setFailure(null)
        if (blocked.length) {
          importGuest = false
          warn(
            'Deze les is al verder op een ander apparaat of in een ander tabblad. Je ziet de bewaarde voortgang.',
          )
          return
        }
        warn('')
        if (importGuest) {
          importGuest = false
          guest.removeImported(progress).then((removed) => {
            if (sync.current === account && !removed)
              warn('Overzetten gelukt. De gastkopie is gewijzigd of kon niet worden gewist.')
          })
        }
      },
      onError(error) {
        if (sync.current !== account) return
        setFailure(
          error.status === 401 ? 'expired' : error.status === 409 && !error.latest ? 'changed' : 'retry',
        )
        warn('Voortgang niet opgeslagen. ' + error.message)
      },
    })
    sync.current = account
    if (importGuest) account.save(progress)
    else set(safeProgress(data.progress))
  }
  function save(change) {
    if (!sync.current) {
      const token = session.current
      return saveGuest(change, () => !sync.current && session.current === token)
    }
    const next = typeof change === 'function' ? change(progress) : change
    if (!next) {
      resetSession((x) => x + 1)
      warn('Je voortgang is intussen gewijzigd. De les is bijgewerkt.')
      return
    }
    set(next)
    sync.current.save(next)
  }
  async function reconnect(data) {
    setFailure(null)
    warn('')
    await sync.current.reconnect(data)
    notice.current?.postMessage('renew')
  }
  async function login(data, importGuest) {
    notice.current?.postMessage('renew')
    session.current++
    loadProfile(data, importGuest)
    if (data.recoveryCode) recover(data.recoveryCode)
    location.hash = 'mijn'
  }
  async function signout(password) {
    const saved = await sync.current?.wait()
    if (password) await api('delete', { email, password })
    else {
      if (
        !saved &&
        !window.confirm(
          'Je hebt nog niet opgeslagen antwoorden. Toch uitloggen en die antwoorden verliezen?',
        )
      )
        return
      await api('logout', {})
    }
    sync.current = null
    setFailure(null)
    session.current++
    notice.current?.postMessage('ended')
    user(null)
    set(guest.value())
    recover('')
    open('')
    warn('')
    location.hash = 'home'
  }
  const main = route.split('/')[0]
  const props = { progress, save, email, open, today, route, signout, reconnect }
  return (
    <>
      <Header email={email} route={route} pending={pending} />
      {message && (
        <div className="notice" role="alert">
          {message}{' '}
          {failure === 'expired' && (
            <button className="underline" onClick={() => open('reauth')}>
              Opnieuw inloggen
            </button>
          )}
          {failure === 'changed' && (
            <button className="underline" onClick={() => location.reload()}>
              Vernieuw de pagina
            </button>
          )}
          {failure === 'retry' && (
            <button className="underline" onClick={() => sync.current.retry()}>
              Opnieuw proberen
            </button>
          )}
        </div>
      )}
      <main>
        {['home', 'pakketten', 'vragen'].includes(route) ? (
          <Home {...props} />
        ) : ['privacy', 'voorwaarden'].includes(route) ? (
          <Policy route={route} open={open} />
        ) : pending ? (
          <div className="wrap section">Even geduld…</div>
        ) : !email && ['registreren', 'inloggen', 'herstel'].includes(route) ? (
          <Account key={route} {...props} login={login} />
        ) : (
          <School
            {...props}
            route={['registreren', 'inloggen', 'herstel'].includes(main) ? 'mijn' : route}
            key={route + ':' + reset}
          />
        )}
      </main>
      <Footer open={open} />
      {(modal || code) && (
        <Dialog
          {...props}
          type={code ? 'code' : modal}
          code={code}
          close={() => {
            open('')
            recover('')
          }}
          key={modal || code}
        />
      )}
    </>
  )
}
createRoot(document.querySelector('#root')).render(<App />)
