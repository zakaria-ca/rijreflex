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
          <p>Oefen met vragen over voorrang, borden en snelheid.</p>
        </div>
        <a className="btn" href="#les/3">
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
