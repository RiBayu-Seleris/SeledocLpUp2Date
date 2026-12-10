import { useId } from 'react'

const CX = 200
const CY = 168
const R = 84
const ORBIT_RX = 140
const ORBIT_RY = 34
const ORBIT_TILT = `rotate(-14 ${CX} ${CY})`
const ORBIT_PATH = `M ${CX - ORBIT_RX} ${CY} a ${ORBIT_RX} ${ORBIT_RY} 0 1 0 ${ORBIT_RX * 2} 0 a ${ORBIT_RX} ${ORBIT_RY} 0 1 0 ${-ORBIT_RX * 2} 0`
const SPARKLE = 'M0 -9C1 -2 2 -1 9 0C2 1 1 2 0 9C-1 2 -2 1 -9 0C-2 -1 -1 -2 0 -9Z'

const PARTICLES = [
  [72, 92, 1.6],
  [336, 78, 2.2],
  [352, 214, 1.4],
  [56, 232, 2],
  [120, 300, 1.4],
  [290, 310, 1.8],
  [100, 46, 1.2],
  [292, 34, 1.4],
  [36, 158, 1.2],
  [368, 138, 1.6],
]

const PALETTES = {
  seledoc: { glow: '#8fd8ff', light: '#cdeeff', deep: '#021a4d' },
  selica: { glow: '#8ff5d6', light: '#d4fff2', deep: '#03382f' },
  selora: { glow: '#f5b8f7', light: '#ffe4fb', deep: '#330b45' },
  selfit: { glow: '#9fe6ff', light: '#ddf6ff', deep: '#04284f' },
}

const BACKDROPS = {
  seledoc:
    'radial-gradient(120% 70% at 18% 0%, rgba(143,216,255,0.5), transparent 58%), radial-gradient(90% 60% at 100% 100%, rgba(2,11,38,0.7), transparent 62%), linear-gradient(160deg, #1b8fe4 0%, #0a54ab 48%, #05214f 100%)',
  selica:
    'radial-gradient(120% 70% at 18% 0%, rgba(160,255,226,0.48), transparent 58%), radial-gradient(90% 60% at 100% 100%, rgba(2,32,26,0.65), transparent 62%), linear-gradient(160deg, #2cc9a5 0%, #12a386 45%, #07463c 100%)',
  selora:
    'radial-gradient(120% 70% at 18% 0%, rgba(255,208,250,0.5), transparent 58%), radial-gradient(90% 60% at 100% 100%, rgba(32,6,46,0.65), transparent 62%), linear-gradient(160deg, #d67be0 0%, #a945b8 45%, #4a1663 100%)',
  selfit:
    'radial-gradient(120% 70% at 18% 0%, rgba(190,240,255,0.5), transparent 58%), radial-gradient(90% 60% at 100% 100%, rgba(3,25,56,0.65), transparent 62%), linear-gradient(160deg, #4cc4f2 0%, #1297cf 45%, #0a3a72 100%)',
}

function rimPoint(x, y, offset = 0) {
  const angle = Math.atan2(y - CY, x - CX)
  return [CX + Math.cos(angle) * (R + offset), CY + Math.sin(angle) * (R + offset)]
}

function Orb({ id, palette, animate, behind, outside, children }) {
  return (
    <>
      <defs>
        <radialGradient id={`halo-${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={palette.glow} stopOpacity="0.5" />
          <stop offset="0.5" stopColor={palette.glow} stopOpacity="0.14" />
          <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`body-${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="0.7" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="0.92" stopColor="#ffffff" stopOpacity="0.3" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.62" />
        </radialGradient>
        <linearGradient id={`shade-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.4" stopColor={palette.deep} stopOpacity="0" />
          <stop offset="1" stopColor={palette.deep} stopOpacity="0.5" />
        </linearGradient>
        <radialGradient id={`spec-${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="0.6" stopColor="#ffffff" stopOpacity="0.3" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`floor-${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={palette.deep} stopOpacity="0.6" />
          <stop offset="1" stopColor={palette.deep} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`caustic-${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={palette.light} stopOpacity="0.75" />
          <stop offset="1" stopColor={palette.light} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`orbit-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`clip-${id}`}>
          <circle cx={CX} cy={CY} r={R - 1.5} />
        </clipPath>
      </defs>

      <circle cx={CX} cy={CY} r="176" fill={`url(#halo-${id})`} />
      {PARTICLES.map(([x, y, r], index) => (
        <circle
          key={index}
          cx={x}
          cy={y}
          r={r}
          fill="#ffffff"
          opacity="0.7"
          className="art-twinkle"
          style={{ animationDelay: `${index * -0.6}s` }}
        />
      ))}
      <ellipse cx={CX} cy={CY + R + 22} rx="100" ry="14" fill={`url(#floor-${id})`} />
      <ellipse cx={CX} cy={CY + R + 19} rx="56" ry="5.5" fill={`url(#caustic-${id})`} />
      <g transform={ORBIT_TILT}>
        <ellipse cx={CX} cy={CY} rx={ORBIT_RX} ry={ORBIT_RY} fill="none" stroke="#ffffff" strokeOpacity="0.2" />
      </g>
      {behind}
      <g className="art-float">
        <circle cx={CX} cy={CY} r={R} fill={`url(#body-${id})`} />
        <circle cx={CX} cy={CY} r={R} fill={`url(#shade-${id})`} />
        <g clipPath={`url(#clip-${id})`}>{children}</g>
        <circle cx={CX} cy={CY} r={R} fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.2" />
        <ellipse
          cx={CX - 32}
          cy={CY - 48}
          rx="30"
          ry="14"
          transform={`rotate(-30 ${CX - 32} ${CY - 48})`}
          fill={`url(#spec-${id})`}
        />
        <path
          d={`M ${CX + 46} ${CY + 62} A ${R - 9} ${R - 9} 0 0 0 ${CX + 70} ${CY + 22}`}
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.5"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {outside}
      </g>
      <g transform={ORBIT_TILT}>
        <path
          d={`M ${CX - ORBIT_RX} ${CY} A ${ORBIT_RX} ${ORBIT_RY} 0 0 0 ${CX + ORBIT_RX} ${CY}`}
          fill="none"
          stroke={`url(#orbit-${id})`}
          strokeWidth="1.6"
        />
        <circle cx={CX - ORBIT_RX * 0.62} cy={CY + ORBIT_RY * 0.78} r="3.4" fill="#ffffff" />
        {animate ? (
          <>
            <circle r="7" fill={palette.glow} opacity="0.4">
              <animateMotion dur="11s" repeatCount="indefinite" path={ORBIT_PATH} />
            </circle>
            <circle r="3.6" fill="#ffffff">
              <animateMotion dur="11s" repeatCount="indefinite" path={ORBIT_PATH} />
            </circle>
          </>
        ) : (
          <circle cx={CX + ORBIT_RX * 0.8} cy={CY + ORBIT_RY * 0.6} r="3.6" fill="#ffffff" />
        )}
      </g>
      <path d={SPARKLE} transform={`translate(${CX + 98} ${CY - 92})`} fill="#ffffff" className="art-twinkle" />
      <path
        d={SPARKLE}
        transform={`translate(${CX - 114} ${CY + 34}) scale(0.6)`}
        fill="#ffffff"
        opacity="0.85"
        className="art-twinkle"
        style={{ animationDelay: '-1.8s' }}
      />
    </>
  )
}

const SELICA_NODES = [
  [200, 110],
  [166, 126],
  [236, 124],
  [140, 160],
  [184, 154],
  [222, 150],
  [262, 160],
  [156, 196],
  [200, 184],
  [244, 198],
  [178, 224],
  [224, 226],
  [200, 250],
]
const SELICA_LINKS = [
  [0, 1],
  [0, 2],
  [1, 3],
  [1, 4],
  [2, 5],
  [2, 6],
  [4, 5],
  [0, 4],
  [0, 5],
  [3, 7],
  [4, 8],
  [5, 8],
  [6, 9],
  [7, 8],
  [8, 9],
  [7, 10],
  [8, 10],
  [8, 11],
  [9, 11],
  [10, 12],
  [11, 12],
  [4, 7],
  [5, 9],
]
const SELICA_HUBS = new Set([4, 5, 8])
const SELICA_OUTER = [
  [84, 104],
  [322, 100],
  [334, 226],
  [74, 240],
]

function SelicaArt({ id, palette, animate }) {
  const outside = (
    <g>
      {SELICA_OUTER.map(([x, y], index) => {
        const [rx, ry] = rimPoint(x, y)
        return (
          <g key={index}>
            <line x1={rx} y1={ry} x2={x} y2={y} stroke="#ffffff" strokeOpacity="0.32" strokeDasharray="2 4" />
            <circle cx={x} cy={y} r="8" fill="#ffffff" opacity="0.16" />
            <circle cx={x} cy={y} r="3" fill="#ffffff" className="art-twinkle" style={{ animationDelay: `${index * -0.9}s` }} />
          </g>
        )
      })}
    </g>
  )
  return (
    <Orb id={id} palette={palette} animate={animate} outside={outside}>
      {SELICA_LINKS.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={SELICA_NODES[a][0]}
          y1={SELICA_NODES[a][1]}
          x2={SELICA_NODES[b][0]}
          y2={SELICA_NODES[b][1]}
          stroke="#ffffff"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
      ))}
      {SELICA_NODES.map(([x, y], index) => {
        const hub = SELICA_HUBS.has(index)
        return (
          <g key={index}>
            <circle cx={x} cy={y} r={hub ? 11 : 7} fill={palette.light} opacity={hub ? 0.3 : 0.16} />
            <circle
              cx={x}
              cy={y}
              r={hub ? 3.8 : 2.6}
              fill="#ffffff"
              className={hub ? undefined : 'art-twinkle'}
              style={hub ? undefined : { animationDelay: `${index * -0.45}s` }}
            />
          </g>
        )
      })}
    </Orb>
  )
}

const PETAL = 'M0 0C18 -14 28 -58 0 -92C-28 -58 -18 -14 0 0Z'
const PETALS = [
  { angle: -100, scale: 0.56, opacity: 0.5 },
  { angle: 100, scale: 0.56, opacity: 0.5 },
  { angle: -66, scale: 0.74, opacity: 0.62 },
  { angle: 66, scale: 0.74, opacity: 0.62 },
  { angle: -34, scale: 0.88, opacity: 0.78 },
  { angle: 34, scale: 0.88, opacity: 0.78 },
  { angle: 0, scale: 1, opacity: 1 },
]
const LOTUS_BASE = [200, 214]

function SeloraArt({ id, palette, animate }) {
  const outside = (
    <g>
      {Array.from({ length: 11 }, (_, index) => {
        const angle = ((156 + index * 11) * Math.PI) / 180
        const radius = R + 18
        return (
          <circle
            key={index}
            cx={CX + Math.cos(angle) * radius}
            cy={CY + Math.sin(angle) * radius}
            r={4.2 - index * 0.3}
            fill="#ffffff"
            opacity={0.9 - index * 0.05}
          />
        )
      })}
    </g>
  )
  return (
    <Orb id={id} palette={palette} animate={animate} outside={outside}>
      <defs>
        <linearGradient id={`petal-${id}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="0.6" stopColor={palette.light} stopOpacity="0.42" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id={`pearl-${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="art-breathe" style={{ transformOrigin: `${LOTUS_BASE[0]}px ${LOTUS_BASE[1]}px` }}>
        {PETALS.map((petal) => (
          <path
            key={petal.angle}
            d={PETAL}
            transform={`translate(${LOTUS_BASE[0]} ${LOTUS_BASE[1]}) rotate(${petal.angle}) scale(${petal.scale})`}
            fill={`url(#petal-${id})`}
            stroke="#ffffff"
            strokeOpacity={0.75 * petal.opacity}
            strokeWidth="1.1"
            opacity={petal.opacity}
          />
        ))}
        <path
          d="M200 214C200 190 200 160 200 136"
          stroke="#ffffff"
          strokeOpacity="0.5"
          strokeWidth="1"
          fill="none"
        />
      </g>
      <circle cx={LOTUS_BASE[0]} cy={LOTUS_BASE[1] - 4} r="24" fill={`url(#pearl-${id})`} opacity="0.55" />
      <circle cx={LOTUS_BASE[0]} cy={LOTUS_BASE[1] - 4} r="8.5" fill="#ffffff" />
    </Orb>
  )
}

const RINGS = [
  { r: 60, width: 9, fraction: 0.78, spin: 'art-spin-a' },
  { r: 45, width: 8, fraction: 0.62, spin: 'art-spin-b' },
  { r: 30, width: 7, fraction: 0.86, spin: 'art-spin-c' },
]

function SelfitArt({ id, palette, animate }) {
  const behind = (
    <g fill="none" strokeLinecap="round">
      <path d="M-20 264C62 226 128 302 208 264S338 222 420 252" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="22" />
      <path
        d="M-20 264C62 226 128 302 208 264S338 222 420 252"
        stroke="#ffffff"
        strokeOpacity="0.55"
        strokeWidth="1.6"
        className="art-dash"
      />
      <path d="M-20 286C70 254 140 318 226 282S346 248 420 276" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1" />
    </g>
  )
  return (
    <Orb id={id} palette={palette} animate={animate} behind={behind}>
      <defs>
        <linearGradient id={`ring-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor={palette.light} stopOpacity="0.7" />
        </linearGradient>
      </defs>
      {RINGS.map((ring) => {
        const circumference = 2 * Math.PI * ring.r
        return (
          <g key={ring.r}>
            <circle cx={CX} cy={CY} r={ring.r} fill="none" stroke="#ffffff" strokeOpacity="0.14" strokeWidth={ring.width} />
            <g className={ring.spin} style={{ transformOrigin: `${CX}px ${CY}px` }}>
              <circle
                cx={CX}
                cy={CY}
                r={ring.r}
                fill="none"
                stroke={`url(#ring-${id})`}
                strokeWidth={ring.width}
                strokeLinecap="round"
                strokeDasharray={`${circumference * ring.fraction} ${circumference}`}
                transform={`rotate(-90 ${CX} ${CY})`}
              />
            </g>
          </g>
        )
      })}
      <path d={`M${CX} ${CY - 10}v20M${CX - 10} ${CY}h20`} stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
    </Orb>
  )
}

function SeledocArt({ id, palette, animate }) {
  const outside = (
    <g fill="none" stroke="#ffffff" strokeLinecap="round">
      {[12, 22, 32].map((radius, index) => (
        <path
          key={radius}
          d={`M 256 ${124 - radius} A ${radius} ${radius} 0 0 1 ${256 + radius} 124`}
          strokeWidth="2.4"
          className="art-pulse"
          style={{ animationDelay: `${index * 0.35}s` }}
        />
      ))}
    </g>
  )
  return (
    <Orb id={id} palette={palette} animate={animate} outside={outside}>
      <rect x="148" y="126" width="104" height="76" rx="14" fill="#ffffff" fillOpacity="0.16" stroke="#ffffff" strokeOpacity="0.78" strokeWidth="1.2" />
      <circle cx="161" cy="137" r="2" fill="#ffffff" opacity="0.75" />
      <circle cx="168" cy="137" r="2" fill="#ffffff" opacity="0.5" />
      <circle cx="200" cy="160" r="12" fill="#ffffff" opacity="0.92" />
      <path d="M176 202c2-16 12-24 24-24s22 8 24 24z" fill="#ffffff" opacity="0.92" />
      <rect x="226" y="178" width="40" height="30" rx="8" fill={palette.glow} fillOpacity="0.6" stroke="#ffffff" strokeOpacity="0.9" />
      <circle cx="246" cy="189" r="5" fill="#ffffff" />
      <path d="M237 208c1-7 5-10 9-10s8 3 9 10z" fill="#ffffff" />
      <path
        d="M140 230h28l7-13l9 24l8-17l6 7h52"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength="1"
        className="art-trace"
      />
    </Orb>
  )
}

const ARTS = { seledoc: SeledocArt, selica: SelicaArt, selora: SeloraArt, selfit: SelfitArt }

export function ProductArtSvg({ product, animate = true, className = '', style }) {
  const id = useId().replace(/:/g, '')
  const Art = ARTS[product]
  return (
    <svg viewBox="0 0 400 400" className={className} style={style} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <Art id={id} palette={PALETTES[product]} animate={animate} />
    </svg>
  )
}

export function ProductArt({ product, className = '', scale = 1, top = '40%', left = '50%', size = '112%', animate = true }) {
  return (
    <div
      className={`isolate overflow-hidden ${animate ? '' : 'art-still'} ${className}`}
      style={{ background: BACKDROPS[product] }}
      aria-hidden="true"
    >
      <ProductArtSvg
        product={product}
        animate={animate}
        className="absolute w-auto max-w-none -translate-x-1/2 -translate-y-1/2 transition-[scale] duration-700 ease-[var(--ease-out-soft)]"
        style={{ top, left, height: size, scale }}
      />
      <div className="art-grain pointer-events-none absolute inset-0" />
    </div>
  )
}

export { BACKDROPS as ART_BACKDROPS }
