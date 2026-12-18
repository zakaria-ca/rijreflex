import React, { useEffect, useRef, useState } from 'react'
import { asphalt, Car, Caption, Crossing, Cyclist, ink, mine, other, Tree, Walker } from './Scene.jsx'
import { at, kijkScenes, value } from './kijk.js'

const paving = '#faeddc'
const curb = '#46516c'
const grass = '#c6e8cd'

function Roof({ x, y, w, h, color }) {
  return (
    <g>
      <rect x={x + 4} y={y + 5} width={w} height={h} rx="8" fill={ink} opacity=".16" />
      <rect x={x} y={y} width={w} height={h} rx="8" fill={color} stroke={curb} strokeWidth="2" />
      <path
        d={`M${x + 10} ${y + h / 2}H${x + w - 10}`}
        stroke="#fff"
        strokeOpacity=".6"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  )
}

function Tiles({ y, height }) {
  const d = Array.from({ length: 20 }, (_, i) => `M${i * 30 + 14} ${y + 3}v${height - 6}`).join('')
  return <path d={d} stroke="#ddcfbb" strokeWidth="1.5" />
}

// Een woonstraat van links naar rechts. Jij rijdt op de onderste rijstrook naar rechts.
function Street({ zebra, stop, side }) {
  const houses = [
    [12, 96, '#e7a98f'],
    [150, 96, '#c9ced8'],
    [288, 104, '#f0c27b'],
    [430, 116, '#e7a98f'],
  ].filter(([x, w]) => !side || x + w < side - 40 || x > side + 40)
  const topCurb = side
    ? `M0 96H${side - 44}Q${side - 32} 96 ${side - 32} 84V0M${side + 32} 0V84Q${side + 32} 96 ${side + 44} 96H560`
    : 'M0 96H560'
  return (
    <>
      <rect width="560" height="288" fill={grass} />
      {houses.map(([x, w, color]) => (
        <Roof key={x} x={x} y={8} w={w} h={46} color={color} />
      ))}
      <Tree x={132} y={34} size={0.62} light />
      <Tree x={side ? 530 : 410} y={30} size={0.7} />
      <rect y="70" width="560" height="26" fill={paving} />
      <Tiles y={70} height={26} />
      <rect y="214" width="560" height="24" fill={paving} />
      <Tiles y={214} height={24} />
      <rect y="96" width="560" height="88" fill={asphalt} />
      <rect y="184" width="560" height="30" fill="#6b7490" />
      {side && (
        <>
          <path
            d={`M${side - 44} 97Q${side - 32} 96 ${side - 32} 84V0H${side + 32}V84Q${side + 32} 96 ${side + 44} 97Z`}
            fill={asphalt}
          />
          <path
            d={`M${side} 0V84`}
            stroke="#fff"
            opacity=".85"
            strokeWidth="3"
            strokeDasharray="14 12"
          />
        </>
      )}
      {zebra && (
        <>
          <rect x={zebra - 30} y="184" width="60" height="31" fill={paving} />
          <path
            d={`M${zebra - 30} 214V184H${zebra + 30}V214`}
            stroke={curb}
            strokeWidth="3"
            fill="none"
          />
          {[100, 117, 134, 151, 168].map((y) => (
            <rect key={y} x={zebra - 20} y={y} width="40" height="10" rx="2" fill="#fff" />
          ))}
        </>
      )}
      <path d={topCurb} stroke={curb} strokeWidth="3" fill="none" />
      <path
        d={zebra ? `M0 214H${zebra - 30}M${zebra + 30} 214H560` : 'M0 214H560'}
        stroke={curb}
        strokeWidth="3"
      />
      <path d="M0 184H560" stroke="#fff" strokeOpacity=".35" strokeWidth="2" strokeDasharray="6 8" />
      <path
        d={zebra ? `M0 140H${zebra - 34}M${zebra + 34} 140H560` : 'M0 140H560'}
        stroke="#fff"
        opacity=".85"
        strokeWidth="3"
        strokeDasharray="16 14"
      />
      {zebra &&
        [
          [zebra - 40, 226],
          [zebra + 40, 82],
        ].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <rect
              x="-8"
              y="-8"
              width="16"
              height="16"
              rx="4"
              fill={mine}
              stroke="#fff"
              strokeWidth="1.5"
            />
            <path d="M0 -5L5 4H-5Z" fill="#fff" />
          </g>
        ))}
      {stop && (
        <g>
          <rect
            x={stop + 14}
            y="218"
            width="52"
            height="14"
            rx="7"
            fill="#d6e6ff"
            stroke={curb}
            strokeWidth="2"
          />
          <circle cx={stop} cy="225" r="6" fill="#ffd23f" stroke={ink} strokeWidth="2" />
        </g>
      )}
      <Roof x={40} y={250} w={110} h={46} color="#c9ced8" />
      <Roof x={330} y={250} w={120} h={46} color="#f0c27b" />
      <Tree x={232} y={262} size={0.72} light />
      <Tree x={512} y={264} size={0.8} />
    </>
  )
}

// Een snelweg met twee rijstroken naar rechts, eventueel met een invoegstrook.
function Highway({ merge }) {
  const posts = Array.from({ length: 24 }, (_, i) => `M${i * 24 + 6} 34v12`).join('')
  return (
    <>
      <rect width="560" height="288" fill={grass} />
      <Tree x={60} y={14} size={0.55} />
      <Tree x={300} y={12} size={0.5} light />
      <Tree x={480} y={14} size={0.58} />
      <path d={posts} stroke={curb} strokeWidth="3" />
      <rect y="36" width="560" height="6" rx="3" fill="#c9ced8" stroke={curb} strokeWidth="1.5" />
      <rect y="48" width="560" height="96" fill={asphalt} />
      <rect x={merge ? 380 : 0} y="144" width={merge ? 180 : 560} height="34" fill="#6b7490" />
      {merge && <path d="M0 144H470L380 190H0Z" fill={asphalt} />}
      <g stroke="#fff" fill="none" strokeWidth="3" opacity=".9">
        <path d="M0 52H560" />
        <path d="M0 96H560" strokeDasharray="34 46" />
        {merge ? (
          <>
            <path d="M0 144H470" strokeWidth="5" strokeDasharray="12 10" />
            <path d="M470 144H560" />
            <path d="M0 187H380L466 146" />
          </>
        ) : (
          <path d="M0 144H560" />
        )}
      </g>
      <path d={merge ? 'M380 178H560' : 'M0 178H560'} stroke={curb} strokeWidth="2" />
      <path
        d="M0 236C120 226 220 246 330 236S500 228 560 238"
        stroke="#8fc9e8"
        strokeWidth="12"
        fill="none"
      />
      <Tree x={90} y={268} size={0.8} light />
      <Tree x={250} y={272} size={0.66} />
      <Tree x={430} y={266} size={0.86} light />
    </>
  )
}

// Een gelijkwaardig kruispunt met een hoge heg op de hoek rechtsonder.
function Junction() {
  const bumps = [
    ...Array.from({ length: 10 }, (_, i) => [386 + i * 19, 210]),
    ...Array.from({ length: 4 }, (_, i) => [380, 230 + i * 18]),
  ]
  return (
    <>
      <Crossing center={120} width={104} />
      <path d="M370 288V212Q370 200 382 200H560V222H392V288Z" fill="#2f7d5b" />
      {bumps.map(([x, y]) => (
        <circle key={x + '-' + y} cx={x} cy={y} r="9" fill="#3c9068" />
      ))}
    </>
  )
}

function Bus({ x, y, rotation }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotation})`}>
      <rect x="-16" y="-56" width="38" height="120" rx="12" fill={ink} opacity=".3" />
      <rect
        x="-19"
        y="-60"
        width="38"
        height="120"
        rx="12"
        fill="#0f9f6e"
        stroke={ink}
        strokeWidth="2"
      />
      <rect x="-14" y="-55" width="28" height="12" rx="5" fill="#a2cde1" />
      <rect x="-13" y="-36" width="26" height="86" rx="7" fill="#dff7ea" />
      <path
        d="M-7 -26H7M-7 -8H7M-7 10H7M-7 28H7"
        stroke="#a6e3c3"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M-14 56L-10 58M14 56L10 58" stroke="#e45145" strokeWidth="4" strokeLinecap="round" />
    </g>
  )
}

function Ball({ x, y, spin }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${spin})`}>
      <circle r="9.5" fill="#ff5a3c" stroke={ink} strokeWidth="2" />
      <path
        d="M-6 -7.2C-1.5 -2.5 -1.5 2.5 -6 7.2M6 -7.2C1.5 -2.5 1.5 2.5 6 7.2"
        fill="none"
        stroke="#fff"
        strokeWidth="2.2"
      />
    </g>
  )
}

function Actor({ actor, t }) {
  const place = at(actor.path, t)
  if (!place) return null
  const [x, y, r] = place
  if (actor.type === 'car')
    return (
      <Car
        x={x}
        y={y}
        rotation={r}
        color={actor.me ? mine : actor.color || other}
        brake={value(actor.brake, t) > 0}
        door={value(actor.door, t, true)}
        person={actor.person}
      />
    )
  if (actor.type === 'bus') return <Bus x={x} y={y} rotation={r} />
  if (actor.type === 'ball') return <Ball x={x} y={y} spin={t * 420} />
  if (actor.type === 'cyclist') {
    const looking = actor.look && t >= actor.look[0] && t <= actor.look[1]
    return (
      <>
        <g transform={`translate(${x} ${y}) rotate(${r + 90})`}>
          <Cyclist />
        </g>
        {looking && <Caption x={x - 58} y={y - 46} width={116} pointer="down" text="Kijkt om" />}
      </>
    )
  }
  const scale = actor.type === 'child' ? 0.78 : 1
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${scale})`}>
      <Walker />
    </g>
  )
}

// Het label "Jij" loopt mee met je eigen auto.
function Me({ actor, t }) {
  const place = at(actor.path, t)
  if (!place) return null
  const [x, y, r] = place
  const upright = Math.abs((((r % 180) + 180) % 180) - 90) > 45
  return upright ? (
    <Caption x={x - 97} y={Math.min(y, 266)} pointer="right" width={60} text="Jij" />
  ) : (
    <Caption x={x - 30} y={y - 44} pointer="down" width={60} text="Jij" />
  )
}

// Een kijkpunt: een groene ring met een label erboven, eronder of ernaast.
function Point({ x, y, r, label, place }) {
  const width = Math.round(label.length * 12 + 32)
  const side = place || (y - r - 44 >= 0 ? 'above' : 'below')
  const ring = (
    <>
      <circle
        className="kijkPulse"
        cx={x}
        cy={y}
        r={r}
        fill="#54f59b"
        fillOpacity=".24"
        stroke="#fff"
        strokeWidth="8"
      />
      <circle cx={x} cy={y} r={r} fill="none" stroke="#05804c" strokeWidth="4" />
    </>
  )
  if (side === 'left' || side === 'right')
    return (
      <g>
        {ring}
        <Caption
          x={side === 'left' ? x - r - 14 - width : x + r + 14}
          y={y}
          pointer={side === 'left' ? 'right' : 'left'}
          width={width}
          text={label}
        />
      </g>
    )
  const left = Math.max(4, Math.min(556 - width, x - width / 2))
  return (
    <g>
      {ring}
      <Caption
        x={left}
        y={side === 'above' ? y - r - 26 : y + r + 26}
        pointer={side === 'above' ? 'down' : 'up'}
        at={Math.max(18, Math.min(width - 18, x - left))}
        width={width}
        text={label}
      />
    </g>
  )
}

export function KijkScene({ id, t, reveal = false }) {
  const scene = kijkScenes[id]
  if (!scene) return null
  const me = scene.actors.find((a) => a.me)
  return (
    <svg
      viewBox="0 0 560 288"
      role="img"
      aria-label={scene.label + (reveal ? ' ' + scene.outcome : '')}
      className="kijkSvg"
    >
      {scene.layout === 'snelweg' ? (
        <Highway merge={scene.merge} />
      ) : scene.layout === 'kruispunt' ? (
        <Junction />
      ) : (
        <Street zebra={scene.zebra} stop={scene.stop} side={scene.side} />
      )}
      {scene.actors.map((actor, i) => (
        <Actor key={i} actor={actor} t={t} />
      ))}
      {reveal && scene.points.map((p) => <Point key={p.label} {...p} />)}
      {me && <Me actor={me} t={t} />}
    </svg>
  )
}

// Speelt een situatie af tot het bevriesmoment (phase 'play') of verder tot het einde (phase 'reveal').
export default function Kijk({ id, phase = 'play', onFreeze, replay = true }) {
  const scene = kijkScenes[id]
  const reveal = phase === 'reveal'
  const [t, setT] = useState(reveal ? scene?.freeze || 0 : 0)
  const [run, setRun] = useState(0)
  const freezeRef = useRef(onFreeze)
  freezeRef.current = onFreeze
  // Bij "Opnieuw bekijken" begint de situatie vooraan. Anders gaat de uitkomst verder waar het beeld stilstond.
  const fromRef = useRef(null)
  const target = scene ? (reveal ? scene.end : scene.freeze) : 0

  useEffect(() => {
    if (!scene) return undefined
    const from = fromRef.current ?? (reveal ? scene.freeze : 0)
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (still) {
      fromRef.current = null
      setT(target)
      if (!reveal) freezeRef.current?.()
      return undefined
    }
    let frame = 0
    let begin = null
    const step = (now) => {
      if (begin === null) begin = now
      const time = Math.min(target, from + (now - begin) / 1000)
      setT(time)
      if (time < target) frame = requestAnimationFrame(step)
      else {
        fromRef.current = null
        if (!reveal) freezeRef.current?.()
      }
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [id, reveal, run, scene, target])

  if (!scene) return null
  const done = t >= target
  const status = reveal
    ? scene.outcome
    : done
      ? 'Het beeld staat stil. Wat gebeurt er nu? Kies je antwoord.'
      : 'Kijk goed. Het beeld bevriest zo.'
  return (
    <figure className={'kijk' + (reveal ? ' kijkReveal' : '')}>
      <div className="kijkStage">
        <KijkScene id={id} t={t} reveal={reveal} />
        {!reveal && done && <span className="kijkBadge">Wat gebeurt er nu?</span>}
        <span className="kijkTime" style={{ '--kijk': Math.min(1, t / scene.end) }} />
      </div>
      <figcaption className="kijkBar">
        <span aria-live="polite">{status}</span>
        {replay && done && (
          <button
            type="button"
            className="kijkReplay"
            onClick={() => {
              fromRef.current = 0
              setRun((n) => n + 1)
            }}
          >
            Opnieuw bekijken
          </button>
        )}
      </figcaption>
    </figure>
  )
}
