import Scene from './Scene'
import Kijk from './Kijk'
import { Sign, signLook } from './Signs'

// Het beeld bij een vraag: een kruispunt, een verkeersbord of een bewegende kijksituatie.
export function Media({ q, checked, onFreeze, replay = true }) {
  if (q.kijk)
    return (
      <div className="media">
        <Kijk
          key={q.kijk}
          id={q.kijk}
          phase={checked ? 'reveal' : 'play'}
          onFreeze={onFreeze}
          replay={replay}
        />
      </div>
    )
  if (q.scene != null)
    return (
      <div className="media scene">
        <Scene index={q.scene} revealed={checked} />
      </div>
    )
  if (q.sign)
    return (
      <div className="media sign" role="img" aria-label={signLook[q.sign]}>
        <Sign name={q.sign} size={132} />
      </div>
    )
  return null
}
