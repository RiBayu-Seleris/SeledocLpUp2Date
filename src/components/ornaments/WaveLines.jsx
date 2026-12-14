const COMETS = { hero: [8, 19], plain: [4, 11] }

function linePath(i, hero) {
  return hero
    ? `M-24 ${354 + i * 2}C208 ${173 + i * 5} 385 ${487 + i * 1.8} 595 ${331 + i * 2.6}S940 ${-112 + i * 7} 1200 ${29 + i * 3}Q1350 ${76 + i * 5} 1464 ${130 + i * 5}`
    : `M-24 ${136 + i * 7}C174 ${-18 + i * 15} 405 ${484 - i * 2} 766 ${303 + i * 3}S1299 ${-30 + i * 10} 1464 ${103 + i * 8}`
}

export function WaveLines({ className = '', hero = false }) {
  const comets = hero ? COMETS.hero : COMETS.plain

  return (
    <svg className={`wave-lines ${className}`} viewBox="0 0 1440 440" preserveAspectRatio="none" fill="none" aria-hidden="true" focusable="false">
      {Array.from({ length: hero ? 26 : 16 }, (_, i) => {
        const d = linePath(i, hero)
        const comet = comets.indexOf(i)
        return (
          <g key={i}>
            <path stroke="currentColor" strokeOpacity={0.26 + i * 0.018} d={d} />
            {comet >= 0 && (
              <g className="wave-comet" style={{ '--c': comet }}>
                <path d={d} pathLength="1" strokeWidth="6" />
                <path d={d} pathLength="1" strokeWidth="2" />
              </g>
            )}
          </g>
        )
      })}
    </svg>
  )
}

export function BlueCurves({ className = '' }) {
  return (
    <svg className={`blue-curves ${className}`} viewBox="0 0 1440 520" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path fill="#f5fbff" fillOpacity=".74" d="M420 0h973c-160 34-245 150-440 83C720 3 547 14 420 112Z" />
      <path fill="#c6e0fa" fillOpacity=".62" d="M0 435c134 10 150 98 293 66 129-30 235-31 347-5 281 67 502-23 661-80 63-22 110-23 139-27v131H0Z" />
      <path fill="#fff" fillOpacity=".73" d="M0 460c157 0 206 74 371 42 163-32 236-28 383 4 267 58 454-57 686-96v47c-154 30-235 63-363 63H205C110 505 63 481 0 485Z" />
    </svg>
  )
}
