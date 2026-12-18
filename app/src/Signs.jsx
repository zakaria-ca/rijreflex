import { lessonHref } from './lessons.js'
import { signGroups } from './signs'

const red = '#d0201a'
const blue = '#1a4fa3'
const black = '#111'

const triangle = (children) => (
  <>
    <path d="M50 8L94 86H6Z" fill="#fff" stroke={red} strokeWidth="9" strokeLinejoin="round" />
    {children}
  </>
)
const ring = (children, fill = '#fff') => (
  <>
    <circle cx="50" cy="50" r="42" fill={fill} stroke={red} strokeWidth="11" />
    {children}
  </>
)
const disc = (children) => (
  <>
    <circle cx="50" cy="50" r="46" fill={blue} stroke="#fff" strokeWidth="2.5" />
    {children}
  </>
)
const square = (children) => (
  <>
    <rect x="6" y="6" width="88" height="88" rx="8" fill={blue} stroke="#fff" strokeWidth="3" />
    {children}
  </>
)

// Een auto van achteren gezien, voor het inhaalverbod.
const backCar = (x, fill) => (
  <g fill={fill}>
    <path d={`M${x + 4} 47L${x + 8} 35H${x + 20}L${x + 24} 47Z`} />
    <path d={`M${x + 8} 45L${x + 10.5} 38H${x + 17.5}L${x + 20} 45Z`} fill="#fff" />
    <rect x={x} y="46" width="28" height="17" rx="4" />
    <rect x={x + 1} y="60" width="6" height="9" rx="2" />
    <rect x={x + 21} y="60" width="6" height="9" rx="2" />
  </g>
)

// Drie pijlen tegen de klok in, zoals op het rotondebord.
const roundArrows = [0, 120, 240].map((turn) => {
  const r = 24
  const point = (deg) => {
    const a = (deg * Math.PI) / 180
    return [50 + r * Math.sin(a), 50 - r * Math.cos(a)]
  }
  const [sx, sy] = point(turn + 100)
  const [ex, ey] = point(turn + 34)
  const a = ((turn + 34) * Math.PI) / 180
  const d = [-Math.cos(a), -Math.sin(a)]
  const n = [Math.sin(a), -Math.cos(a)]
  const tip = [ex + d[0] * 13, ey + d[1] * 13]
  const b1 = [ex + n[0] * 10, ey + n[1] * 10]
  const b2 = [ex - n[0] * 10, ey - n[1] * 10]
  const f = (v) => v.toFixed(1)
  return {
    arc: `M${f(sx)} ${f(sy)}A${r} ${r} 0 0 0 ${f(ex)} ${f(ey)}`,
    head: `M${f(tip[0])} ${f(tip[1])}L${f(b1[0])} ${f(b1[1])}L${f(b2[0])} ${f(b2[1])}Z`,
  }
})

const art = {
  priorityRoad: (
    <>
      <path d="M50 4L96 50L50 96L4 50Z" fill="#fff" stroke="#999" strokeWidth="1.5" />
      <path d="M50 22L78 50L50 78L22 50Z" fill="#f6c200" />
    </>
  ),
  priorityEnd: (
    <>
      <path d="M50 4L96 50L50 96L4 50Z" fill="#fff" stroke="#999" strokeWidth="1.5" />
      <path d="M50 22L78 50L50 78L22 50Z" fill="#f6c200" />
      <path d="M22 50L50 22M31 59L59 31M41 69L69 41M50 78L78 50" stroke={black} strokeWidth="4" />
    </>
  ),
  priorityCross: triangle(
    <>
      <path d="M50 36V78" stroke={black} strokeWidth="9" />
      <path d="M33 55H67" stroke={black} strokeWidth="4" />
    </>,
  ),
  yield: <path d="M6 14H94L50 92Z" fill="#fff" stroke={red} strokeWidth="9" strokeLinejoin="round" />,
  stop: (
    <>
      <path d="M31 4H69L96 31V69L69 96H31L4 69V31Z" fill={red} stroke="#fff" strokeWidth="3" />
      <text
        x="50"
        y="60"
        textAnchor="middle"
        fontSize="28"
        fontWeight="800"
        fill="#fff"
        fontFamily="Arial, sans-serif"
      >
        STOP
      </text>
    </>
  ),
  closed: ring(null),
  noEntry: (
    <>
      <circle cx="50" cy="50" r="46" fill={red} />
      <rect x="18" y="42" width="64" height="16" fill="#fff" />
    </>
  ),
  speed50: ring(
    <text
      x="50"
      y="62"
      textAnchor="middle"
      fontSize="34"
      fontWeight="800"
      fill={black}
      fontFamily="Arial, sans-serif"
    >
      50
    </text>,
  ),
  speedEnd: (
    <>
      <circle cx="50" cy="50" r="45" fill="#fff" stroke="#999" strokeWidth="1.5" />
      <text
        x="50"
        y="62"
        textAnchor="middle"
        fontSize="34"
        fontWeight="800"
        fill="#888"
        fontFamily="Arial, sans-serif"
      >
        50
      </text>
      <path d="M22 78L78 22M28 84L84 28M16 72L72 16" stroke="#777" strokeWidth="3" />
    </>
  ),
  noOvertaking: ring(
    <>
      {backCar(20, red)}
      {backCar(52, black)}
    </>,
  ),
  zone30: (
    <>
      <rect x="12" y="3" width="76" height="94" rx="7" fill="#fff" stroke="#999" strokeWidth="1.5" />
      <text
        x="50"
        y="24"
        textAnchor="middle"
        fontSize="17"
        fontWeight="800"
        fill={black}
        fontFamily="Arial, sans-serif"
      >
        ZONE
      </text>
      <circle cx="50" cy="61" r="27" fill="#fff" stroke={red} strokeWidth="8" />
      <text
        x="50"
        y="71"
        textAnchor="middle"
        fontSize="27"
        fontWeight="800"
        fill={black}
        fontFamily="Arial, sans-serif"
      >
        30
      </text>
    </>
  ),
  noParking: ring(<path d="M21 21L79 79" stroke={red} strokeWidth="10" />, blue),
  noStopping: ring(<path d="M21 21L79 79M79 21L21 79" stroke={red} strokeWidth="10" />, blue),
  keepRight: disc(
    <path
      d="M32 32L62 62M62 62V40M62 62H40"
      stroke="#fff"
      strokeWidth="9"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />,
  ),
  ahead: disc(
    <path
      d="M50 78V26M50 24L32 44M50 24L68 44"
      stroke="#fff"
      strokeWidth="9"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />,
  ),
  roundabout: disc(
    <>
      {roundArrows.map((a) => (
        <g key={a.arc}>
          <path d={a.arc} stroke="#fff" strokeWidth="8" fill="none" />
          <path d={a.head} fill="#fff" />
        </g>
      ))}
    </>,
  ),
  motorway: square(
    <>
      <path d="M16 28Q50 18 84 28V37Q50 27 16 37Z" fill="#fff" />
      <path d="M21 37V48M79 37V48" stroke="#fff" strokeWidth="5" />
      <path d="M20 88L44 44H48L40 88Z" fill="#fff" />
      <path d="M80 88L56 44H52L60 88Z" fill="#fff" />
    </>,
  ),
  danger: triangle(
    <>
      <path d="M50 36V62" stroke={black} strokeWidth="8" strokeLinecap="round" />
      <circle cx="50" cy="73" r="4.5" fill={black} />
    </>,
  ),
  lights: triangle(
    <>
      <rect x="41" y="32" width="18" height="48" rx="4" fill={black} />
      <circle cx="50" cy="41" r="5" fill="#e3261b" />
      <circle cx="50" cy="56" r="5" fill="#f6b500" />
      <circle cx="50" cy="71" r="5" fill="#1eaa4b" />
    </>,
  ),
  parking: square(
    <text
      x="50"
      y="73"
      textAnchor="middle"
      fontSize="62"
      fontWeight="800"
      fill="#fff"
      fontFamily="Arial, sans-serif"
    >
      P
    </text>,
  ),
  deadEnd: square(
    <>
      <rect x="42" y="38" width="16" height="44" fill="#fff" />
      <rect x="26" y="22" width="48" height="14" fill={red} />
    </>,
  ),
}

// Wat je op het bord ziet, zonder de betekenis te verklappen. Voor schermlezers bij oefenvragen.
export const signLook = {
  priorityRoad: 'Vierkant bord op een punt, wit met een geel vlak in het midden.',
  priorityEnd: 'Wit bord op een punt met een geel vlak, doorgestreept met zwarte strepen.',
  priorityCross:
    'Driehoekig bord met een rode rand en de punt naar boven. Daarin een dikke zwarte staande streep met een dunne dwarsstreep.',
  yield: 'Driehoekig bord met een rode rand en de punt naar beneden.',
  stop: 'Rood achthoekig bord met het woord STOP.',
  closed: 'Rond wit bord met een rode rand, verder leeg.',
  noEntry: 'Rond rood bord met een witte liggende balk.',
  speed50: 'Rond wit bord met een rode rand en het getal 50.',
  speedEnd: 'Rond wit bord met een grijs getal 50, doorgestreept met grijze strepen.',
  noParking: 'Rond blauw bord met een rode rand en één rode schuine streep.',
  noStopping: 'Rond blauw bord met een rode rand en een rood kruis.',
  keepRight: 'Rond blauw bord met een witte pijl schuin naar rechtsonder.',
  ahead: 'Rond blauw bord met een witte pijl recht omhoog.',
  roundabout: 'Rond blauw bord met drie witte pijlen in een cirkel, tegen de klok in.',
  danger: 'Driehoekig bord met een rode rand en een zwart uitroepteken.',
  lights: 'Driehoekig bord met een rode rand en een verkeerslicht.',
  parking: 'Vierkant blauw bord met een witte letter P.',
  deadEnd: 'Vierkant blauw bord met een witte staande streep met een rode dwarsbalk erop.',
  noOvertaking: 'Rond wit bord met een rode rand. Daarin een rode auto links en een zwarte auto rechts.',
  zone30:
    'Rechthoekig wit bord met het woord ZONE. Daaronder een rond bord met een rode rand en het getal 30.',
  motorway: 'Vierkant blauw bord met een witte brug over een weg met twee rijbanen.',
}

export function Sign({ name, size = 88 }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" focusable="false">
      {art[name]}
    </svg>
  )
}

export function Signs() {
  return (
    <div className="wrap section signsPage">
      <span className="overline">Naslag</span>
      <h1>Verkeersborden</h1>
      <p className="lead">
        De belangrijkste borden voor je theorie-examen, per soort. Leer eerst de vorm en kleur: daaraan
        herken je al wat een bord ongeveer betekent.
      </p>
      <div className="chips" role="navigation" aria-label="Soorten borden">
        {signGroups.map((g) => (
          <a key={g.id} href={'#borden'} onClick={(e) => jump(e, g.id)}>
            {g.title}
          </a>
        ))}
      </div>
      {signGroups.map((g) => (
        <section key={g.id} id={'borden-' + g.id} className="signGroup">
          <h2>{g.title}</h2>
          <p className="lead">{g.intro}</p>
          <div className="grid signGrid">
            {g.signs.map((s) => (
              <article key={s.name} className="signCard">
                <Sign name={s.art} />
                <div>
                  <h3>{s.name}</h3>
                  {s.code && <span className="pill">{s.code}</span>}
                  <p>{s.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
      <div className="box dark cta">
        <div>
          <h2>Test of je het onthoudt</h2>
          <p>In de les over verkeersborden oefen je met vragen waarin je het bord zelf ziet.</p>
        </div>
        <a className="btn" href={lessonHref(11)}>
          Naar de les verkeersborden
        </a>
      </div>
    </div>
  )
}

function jump(e, id) {
  e.preventDefault()
  document.getElementById('borden-' + id)?.scrollIntoView({ behavior: 'smooth' })
}
