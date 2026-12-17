export function Logo() {
  return (
    <a className="logo" href="#home" aria-label="Rijreflex home">
      <svg aria-hidden="true" viewBox="0 0 52 42">
        <g fill="currentColor">
          <path d="M5 8Q5 6 8 6H27L22 12H7Q4 12 5 8M0 19Q0 17 3 17H20L18 23H3Q0 23 0 19M6 30Q6 28 9 28H20L21 34H9Q6 34 6 30" />
          <path
            fillRule="evenodd"
            d="M31 1a20 20 0 1 1 0 40 20 20 0 1 1 0-40M16 21a15 15 0 1 0 30 0 15 15 0 1 0-30 0"
          />
          <g transform="rotate(-16 31 21)">
            <path d="M15 16Q31 12 47 16V21C37 21 34 27 34 37H28C28 27 25 21 15 21Z" />
            <circle cx="31" cy="20" r="2" fill="white" />
          </g>
        </g>
      </svg>
      <span>rijreflex</span>
    </a>
  )
}

export function Collage() {
  return (
    <div className="collage">
      <div className="portrait">
        <img
          src="/rijles.webp"
          alt="Een leerling en haar rijinstructeur in de lesauto"
          fetchPriority="high"
        />
      </div>
      <div className="strips">
        <img src="/borden.webp" alt="Een stopbord en een bord voor de verplichte rijrichting" />
        <img src="/kust.webp" alt="Een weg langs de kust, van bovenaf gezien" />
      </div>
    </div>
  )
}

export function Sign({ n }) {
  const red = '#cd322c',
    blue = '#1656bc',
    ink = '#142338'
  return (
    <svg className="sign" aria-hidden="true" viewBox="0 0 110 110" fill="white">
      {
        [
          <g>
            <path stroke="white" strokeWidth="18" strokeLinejoin="round" d="M13 21H97L55 94Z" />
            <path stroke={red} strokeWidth="12" strokeLinejoin="round" d="M13 21H97L55 94Z" />
          </g>,
          <g>
            <circle cx="55" cy="55" r="46" stroke="white" strokeWidth="6" fill={blue} />
            <path d="M33 84V52Q33 41 45 41H62V24L86 48 62 72V55H48V84Z" />
          </g>,
          <g>
            <rect
              x="26"
              width="58"
              y="3"
              height="104"
              rx="14"
              strokeWidth="6"
              stroke="white"
              fill={ink}
            />
            {[red, '#ffcd42', '#59cf99'].map((c, i) => (
              <circle key={i} cx="55" cy={24 + i * 31} r="12" fill={c} />
            ))}
          </g>,
          <g>
            <circle cx="55" cy="55" r="49" />
            <circle cx="55" cy="55" r="41" stroke={red} strokeWidth="11" />
            <text x="55" y="69" fill={ink} textAnchor="middle" fontSize="40" fontWeight="800">
              50
            </text>
          </g>,
          <g>
            <circle cx="55" cy="55" r="46" stroke="white" strokeWidth="6" fill={blue} />
            <path d="M29 40L41 28 68 55 80 43V80H43L56 67Z" />
          </g>,
          <g>
            <rect
              x="12"
              y="12"
              width="86"
              height="86"
              rx="10"
              stroke="white"
              strokeWidth="6"
              fill={blue}
            />
            <text x="55" y="81" fontSize="72" fontWeight="800" textAnchor="middle">
              P
            </text>
          </g>,
          <g stroke={ink} strokeWidth="6" strokeLinecap="round">
            <path d="M54 26A30 30 0 1 1 54 84Z" fill="#ffd26b" />
            {[35, 52, 69].map((y) => (
              <path key={y} d={`M11 ${y + 6}l28 -6`} />
            ))}
          </g>,
          <g>
            <circle cx="55" cy="55" r="47" fill="#fff" />
            <path fill={ink} d="M15 47Q55 35 95 47V59Q62 55 62 94H48Q48 55 15 59Z" />
            <circle cx="55" cy="55" r="38" fill="none" stroke={ink} strokeWidth="10" />
          </g>,
        ][n]
      }
    </svg>
  )
}
