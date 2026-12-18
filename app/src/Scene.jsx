import React from 'react'

// Kleuren van de verkeerstekeningen. Jij rijdt altijd in de blauwe auto.
export const ink = '#14213d'
export const mine = '#1f5eff'
export const other = '#ffb020'
export const asphalt = '#5d667e'
const navy = ink
const orange = mine
const blue = other

// Routes in the picture only indicate direction. The green ring is feedback.
const scenes = [
  {
    label:
      'Je rijdt naar boven. Een fietser komt van rechts uit een smallere straat en fietst naar links.',
    other: 'de fietser',
    x: 427,
    y: 101,
    width: 76,
    route: 'M308 193 V134',
    tip: [308, 128, 0],
    otherRoute: 'M382 101 H338',
    otherTip: [332, 101, -90],
  },
  {
    label:
      'Je nadert haaientanden en rijdt naar boven. Van links komt een gele auto die rechtdoor rijdt.',
    other: 'de gele auto',
    x: 138,
    y: 146,
    rotation: 90,
    route: 'M308 166 V121',
    tip: [308, 115, 0],
    otherRoute: 'M184 146 H253',
    otherTip: [259, 146, 90],
  },
  {
    label:
      'Je rijdt naar boven en slaat rechtsaf. Rechts van je loopt een voetganger rechtdoor langs dezelfde weg. Er is geen zebrapad.',
    other: 'de voetganger',
    x: 350,
    y: 214,
    route: 'M308 193 Q308 146 348 146 H419',
    tip: [425, 146, 90],
    otherRoute: 'M350 183 V83',
    otherTip: [350, 77, 0],
  },
  {
    label:
      'Je rijdt naar boven en slaat linksaf. Een gele auto komt je tegemoet en slaat rechtsaf dezelfde straat in.',
    other: 'de tegenligger',
    x: 252,
    y: 48,
    rotation: 180,
    route: 'M308 200 Q308 131 250 131 H213',
    tip: [207, 131, -90],
    otherRoute: 'M252 92 Q252 106 233 106 H162',
    otherTip: [156, 106, -90],
  },
]

export function Tree({ x, y, size, light }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <circle cx="4" cy="8" r="22" fill="#287766" opacity=".22" />
      <circle r="23" fill={light ? '#70b788' : '#41957a'} />
      <ellipse cx="-3" cy="-4" rx="20" ry="18" fill={light ? '#93d393' : '#5aba90'} />
      <path
        d="M-15 -6 Q-12 -14 -5 -14 M2 -15 l2 1"
        stroke="#ddf4bb"
        opacity=".6"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  )
}

export function Crossing({ center, width, priority }) {
  const edges = [center - width / 2, center + width / 2]
  return (
    <>
      <rect width="560" height="288" fill={asphalt} />
      {edges.map((y, row) =>
        [224, 336].map((x, col) => (
          <g
            key={row + '-' + col}
            transform={`translate(${x} ${y}) scale(${col ? 1 : -1} ${row ? 1 : -1})`}
          >
            <path d="M0 180V24Q0 0 24 0H224V180Z" fill="#faeddc" stroke="#46516c" strokeWidth="3" />
            <path d="M5 180V24Q5 5 24 5H224" stroke="#ddcfbb" strokeWidth="2" fill="none" />
            <path d="M28 180V40Q28 26 42 26H224V180Z" fill="#c6e8cd" />
            <g stroke="#ddcfbb" strokeWidth="1.5">
              <path d="M5 42H28 M5 75H28 M5 108H28 M11 11L31 31" />
              {[45, 78, 111, 144, 177, 210].map((i) => (
                <path key={i} d={`M${i} 5v21`} />
              ))}
            </g>
          </g>
        )),
      )}
      <g stroke="white" opacity=".85" strokeDasharray="16 14" strokeWidth="3">
        <path d={`M280 0V${edges[0] - 10}M280 ${edges[1] + 10}V288`} />
        {width > 80 && <path d={`M0 ${center}H202M560 ${center}H358`} />}
      </g>
      {priority &&
        [0, 180].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 280 ${center})`}>
            {[284, 301, 318].map((x) => (
              <path key={x} d={`M${x} ${edges[1] + 4}h15l-7.5 15Z`} fill="#fff" />
            ))}
          </g>
        ))}
      <Tree x={53} y={edges[0] - 65} size={1.6} />
      <Tree x={97} y={edges[0] - 50} size={0.85} light />
      <Tree x={376} y={edges[0] - 56} size={1.13} light />
      <Tree x={508} y={edges[0] - 75} size={1.48} />
      <Tree x={488} y={edges[0] - 45} size={0.74} light />
      <Tree x={132} y={edges[1] + 86} size={1.52} light />
      <Tree x={83} y={edges[1] + 63} size={1.04} />
      <Tree x={487} y={edges[1] + 75} size={1.32} />
      <Tree x={525} y={edges[1] + 64} size={0.76} light />
    </>
  )
}

// door: hoek van het bestuurdersportier in graden (0 is dicht). person: er zit iemand achter het stuur.
export function Car({ x, y, rotation = 0, color, brake = false, door = 0, person = false }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotation})`}>
      {brake && <ellipse cy="38" rx="19" ry="10" fill="#ff2d2d" opacity=".42" />}
      <rect x="-15" y="-29" width="36" height="68" rx="11" fill={navy} opacity=".35" />
      <rect
        x="-17"
        y="-34"
        width="34"
        height="68"
        rx="10"
        fill={color}
        stroke={navy}
        strokeWidth="1.8"
      />
      <path d="M-14 -23 Q0 -27 14 -23 V23 Q0 28 -14 23Z" fill={navy} />
      <path d="M-12 -21Q0 -24 12 -21L9 -13H-9Z" fill="#597698" />
      <path d="M-11 -20L-5 -21L-10 -15Z" fill="#a2cde1" />
      <rect x="-10.5" y="-11" width="21" height="28" rx="4" fill={color} />
      <path d="M-14 3H-10 M10 3H14" stroke={color} strokeWidth="1.8" />
      <path d="M-15 -13H-20M15 -13H20" stroke={navy} strokeWidth="4" strokeLinecap="round" />
      <path d="M-12 -29L-8 -31 M12 -29L8 -31" stroke="#fffbe0" strokeWidth="4" strokeLinecap="round" />
      <path
        d="M-12 30L-8 31M12 30L8 31"
        stroke={brake ? '#ff2d2d' : '#e45145'}
        strokeWidth={brake ? 6 : 4}
        strokeLinecap="round"
      />
      {person && <circle cx="-5" cy="-16" r="5.5" fill="#ffb584" stroke={navy} strokeWidth="1.5" />}
      {door > 1 && (
        <g transform={`translate(-17 -13) rotate(${door})`}>
          <rect
            x="-4"
            y="0"
            width="7"
            height="28"
            rx="3.5"
            fill="#e8ecf4"
            stroke={navy}
            strokeWidth="2"
          />
        </g>
      )}
    </g>
  )
}

export function Cyclist() {
  return (
    <>
      <g strokeLinecap="round" fill="none">
        <path d="M-26 0H26 M-13 -10V10" stroke={navy} strokeWidth="5" />
        <path d="M-13 -9L3 -7V7L-13 9" stroke={navy} strokeWidth="9" strokeLinejoin="round" />
        <path d="M-13 -9L3 -7V7L-13 9" stroke={blue} strokeWidth="6" strokeLinejoin="round" />
      </g>
      <circle r="8" fill="#ffe280" stroke={navy} strokeWidth="2" />
      <path d="M-4 -3H3 M-4 2H4" stroke="#ba8037" strokeWidth="1.5" />
    </>
  )
}

export function Walker() {
  return (
    <>
      <g stroke={navy} strokeLinecap="round" strokeWidth="7">
        <path d="M-4 -11V0H4V11M-9 5V1H9V-5" fill="none" />
        <rect x="-10" y="-4" width="20" height="8" rx="4" strokeWidth="2" fill={blue} />
      </g>
      <circle cy="-3" r="6.5" fill="#ffb584" stroke={navy} strokeWidth="2" />
      <path d="M-6 -5Q0 -1 6 -5A6 6 0 0 1 -6 -5" fill="#663e33" />
    </>
  )
}

export function Arrow({ path, tip, color }) {
  const [x, y, angle] = tip
  return (
    <g stroke={navy} strokeLinejoin="round" strokeLinecap="round">
      <path d={path} fill="none" strokeWidth="10" />
      <path d={path} stroke={color} fill="none" strokeWidth="6" />
      <path
        d="M-10 5L0 -9L10 5Z"
        transform={`translate(${x} ${y}) rotate(${angle})`}
        strokeWidth="1.5"
        fill={color}
      />
    </g>
  )
}

// Labels stay readable when the drawing is scaled down to a phone screen.
// pointer: kant van het puntje. at: waar het puntje zit bij 'down' en 'up' (standaard in het midden).
export function Caption({ x, y, text, width, pointer, at = width / 2 }) {
  const tip = {
    right: 'M-2 -9L10 0L-2 9Z',
    left: 'M2 -9L-10 0L2 9Z',
    down: 'M-9 -2L0 8L9 -2Z',
    up: 'M-9 2L0 -8L9 2Z',
  }
  const place = {
    down: `translate(${at} 18)`,
    up: `translate(${at} -18)`,
    right: `translate(${width} 0)`,
  }
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect y="-18" width={width} height="36" fill={navy} rx="18" />
      <path d={tip[pointer]} transform={place[pointer]} fill={navy} />
      <text
        x={width / 2}
        y="7.5"
        fontSize="22"
        fontFamily="inherit"
        fontWeight="700"
        textAnchor="middle"
        fill="white"
      >
        {text}
      </text>
    </g>
  )
}

export default function Scene({ index, revealed = false }) {
  const s = scenes[index]
  if (!s) return null
  const driverY = index === 3 ? 244 : 236
  const radius = index === 2 ? 22 : index === 0 ? 35 : 41
  const label = s.label + (revealed ? ' De groene cirkel markeert ' + s.other + ' die eerst gaat.' : '')
  return (
    <svg
      viewBox="0 0 560 288"
      role="img"
      aria-label={label}
      style={{ display: 'block', width: '100%', height: 'auto', borderRadius: 18 }}
    >
      <Crossing center={index === 3 ? 144 : 120} width={s.width || 104} priority={index === 1} />
      <Arrow path={s.route} tip={s.tip} color={orange} />
      <Arrow path={s.otherRoute} tip={s.otherTip} color={blue} />
      <Car x={308} y={driverY} color={orange} />
      <Caption x={211} y={driverY} pointer="right" width={60} text="Jij" />
      {revealed && (
        <g transform={`translate(${s.x} ${s.y})`}>
          <circle r={radius} stroke="white" strokeWidth="8" fill="#54f59b" fillOpacity=".22" />
          <circle r={radius} stroke="#05804c" strokeWidth="4" fill="none" />
        </g>
      )}
      <g transform={`translate(${s.x} ${s.y})`}>
        {index === 0 ? (
          <Cyclist />
        ) : index === 2 ? (
          <Walker />
        ) : (
          <Car x={0} y={0} color={blue} rotation={s.rotation} />
        )}
      </g>
      {index === 0 && <Caption x={373} y={34} pointer="down" width={108} text="Fietser" />}
      {index === 2 && <Caption x={392} y={214} pointer="left" width={158} text="Voetganger" />}
    </svg>
  )
}
