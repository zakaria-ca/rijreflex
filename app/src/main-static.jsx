import { createRoot } from 'react-dom/client'
import { useEffect, useState } from 'react'
import { Header, Home, Footer } from './Home'
import { Dialog, Policy } from './StaticForms'
import { School } from './School'
import { anchor } from './lessons'
import { day } from './practice'
import { useGuest } from './guest'
import './main.css'
import './school.css'

const page = () => location.hash.slice(1) || 'home'
const labels = {
  home: 'Autotheorie voor rijbewijs B',
  mijn: 'Mijn Rijreflex',
  oefentoets: 'Oefentoets',
  lessen: 'Theorielessen',
  les: 'Autotheorie',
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
  const [message, warn] = useState('')
  const { progress, reset, saveGuest: save } = useGuest(open, warn)
  const [today, time] = useState(day)
  useEffect(() => {
    const update = () => {
      go(page())
      open('')
      time(day())
    }
    window.addEventListener('hashchange', update)
    const interval = setInterval(() => time(day()), 30000)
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
  const props = { progress, save, open, today, route }
  return (
    <>
      <Header route={route} />
      {message && (
        <div className="notice" role="alert">
          {message}
        </div>
      )}
      <main>
        {['home', 'pakketten', 'vragen'].includes(route) ? (
          <Home {...props} />
        ) : ['privacy', 'voorwaarden'].includes(route) ? (
          <Policy route={route} open={open} />
        ) : (
          <School {...props} route={route} key={route + ':' + reset} />
        )}
      </main>
      <Footer open={open} />
      {modal && <Dialog {...props} type={modal} close={() => open('')} />}{' '}
    </>
  )
}
createRoot(document.querySelector('#root')).render(<App />)
