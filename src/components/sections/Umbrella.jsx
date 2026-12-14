import { useRef } from 'react'
import selica from '../../assets/design/ecosystem/phone-selica.webp'
import selora from '../../assets/design/ecosystem/phone-selora.webp'
import selfit from '../../assets/design/ecosystem/phone-selfit.webp'
import { SECTION_IDS, useContent } from '../../data/content'
import { APPS, PRODUCTS } from '../../data/ecosystem'
import { useReveal } from '../../hooks/useReveal'
import { BlueCurves } from '../ornaments/WaveLines'
import { EcosystemIcon } from '../ui/EcosystemIcon'
import { SELEDOC_LOGO } from '../ui/ProductLogo'
import { AccentText, FeatureList } from '../ui/SectionText'
import { SmartLink } from '../ui/SmartLink'

const PHONES = { selica: [selica, 1293], selora: [selora, 1280], selfit: [selfit, 1278] }
const ICONS = ['layers', 'bolt', 'shield']
const BODY = 'M55 640 L36 506 A476 476 0 0 1 988 506 L970 640 Q512 700 55 640 Z'
const RIM = 'M55 640 L36 506 A476 476 0 0 1 988 506 L970 640'
const LINES = 'M530 250 V317 M530 284 H296 Q267 284 267 306 V317 M530 284 H776 Q805 284 805 306 V317'
const PULSES = {
  selica: 'M530 252 V284 H296 Q267 284 267 306 V317',
  selora: 'M530 252 V317',
  selfit: 'M530 252 V284 H776 Q805 284 805 306 V317',
}
const PLINTHS = {
  selica: { x: 267, top: '#e6fbf6', side: '#93e2d1', glow: '#2fd3b8' },
  selora: { x: 530, top: '#fdeaf8', side: '#f3b7e1', glow: '#f07fd2' },
  selfit: { x: 805, top: '#e5f2ff', side: '#a3d2ff', glow: '#3f9eff' },
}

function DomeBack() {
  return (
    <svg className="dome-layer" viewBox="0 0 1030 820" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="dome-body" cx="512" cy="506" r="476" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="0.6" stopColor="#e3f2ff" stopOpacity="0.16" />
          <stop offset="0.84" stopColor="#cfe8ff" stopOpacity="0.4" />
          <stop offset="0.95" stopColor="#e9f5ff" stopOpacity="0.68" />
          <stop offset="0.985" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="1" stopColor="#ffffff" />
        </radialGradient>
        <linearGradient id="dome-sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.38" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <pattern id="dome-hex" width="69.28" height="120" x="11" y="6" patternUnits="userSpaceOnUse">
          <path d="M34.64 0 69.28 20v40L34.64 80 0 60V20Zm0 80v40" stroke="#ffffff" strokeWidth="2" />
        </pattern>
        <radialGradient id="dome-hex-ring" cx="512" cy="506" r="476" gradientUnits="userSpaceOnUse">
          <stop offset="0.34" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.74" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="0.98" stopColor="#ffffff" />
        </radialGradient>
        <linearGradient id="dome-hex-floor" x1="0" y1="0" x2="0" y2="820" gradientUnits="userSpaceOnUse">
          <stop offset="0.34" stopColor="#000000" stopOpacity="0" />
          <stop offset="0.62" stopColor="#000000" />
        </linearGradient>
        <mask id="dome-hex-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1030" height="820">
          <rect width="1030" height="820" fill="url(#dome-hex-ring)" />
          <rect width="1030" height="820" fill="url(#dome-hex-floor)" />
        </mask>
        <clipPath id="dome-clip">
          <path d={BODY} />
        </clipPath>
        <filter id="dome-soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="dome-line-glow" x="-10%" y="-30%" width="120%" height="160%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      <path d={RIM} stroke="#ffffff" strokeOpacity="0.7" strokeWidth="60" filter="url(#dome-soft)" />
      <path d={BODY} fill="url(#dome-body)" />
      <g clipPath="url(#dome-clip)">
        <rect width="1030" height="820" fill="url(#dome-sheen)" />
        <rect width="1030" height="820" fill="url(#dome-hex)" mask="url(#dome-hex-mask)" opacity="0.85" />
        <path d="M104 476C104 300 232 150 404 90" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="13" strokeLinecap="round" filter="url(#dome-soft)" />
      </g>
      <path d={LINES} stroke="#bfe5ff" strokeWidth="10" strokeOpacity="0.7" filter="url(#dome-line-glow)" />
      <path d={LINES} stroke="#eef9ff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function DomeGlow() {
  return (
    <svg className="dome-layer dome-fx" viewBox="0 0 1030 820" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="dome-fx-clip">
          <path d={BODY} />
        </clipPath>
        <linearGradient id="dome-fx-sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.36" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g clipPath="url(#dome-fx-clip)">
        <rect className="dome-sweep" x="-420" y="0" width="260" height="820" fill="url(#dome-fx-sweep)" />
      </g>
      {APPS.map((app) => (
        <g key={app} className="dome-pulse" style={{ '--glow': PLINTHS[app].glow }}>
          <path d={PULSES[app]} strokeWidth="13" />
          <path d={PULSES[app]} strokeWidth="4.5" />
        </g>
      ))}
    </svg>
  )
}

function DomeRipples() {
  return (
    <svg className="dome-layer dome-fx dome-ripples" viewBox="0 0 1030 820" fill="none" aria-hidden="true" focusable="false">
      {APPS.map((app, index) => (
        <ellipse key={app} className="dome-ripple" cx={PLINTHS[app].x} cy="648" rx="122" ry="30" stroke={PLINTHS[app].glow} strokeWidth="2.5" style={{ '--n': index }} />
      ))}
    </svg>
  )
}

function DomeFloor() {
  return (
    <svg className="dome-layer dome-floor" viewBox="0 0 1030 820" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="floor-top" cx="0.5" cy="0.42" r="0.56">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#f1f9ff" />
          <stop offset="0.86" stopColor="#d3ecff" />
          <stop offset="1" stopColor="#a8dbff" />
        </radialGradient>
        <linearGradient id="floor-side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.45" stopColor="#d6efff" />
          <stop offset="1" stopColor="#6fcbff" />
        </linearGradient>
        <filter id="floor-blur" x="-20%" y="-80%" width="140%" height="260%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="floor-glow" x="-10%" y="-60%" width="120%" height="220%">
          <feGaussianBlur stdDeviation="4.5" />
        </filter>
        {APPS.map((app) => (
          <radialGradient key={app} id={`plinth-top-${app}`} cx="0.5" cy="0.4" r="0.6">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.6" stopColor={PLINTHS[app].top} />
            <stop offset="1" stopColor={PLINTHS[app].side} />
          </radialGradient>
        ))}
        {APPS.map((app) => (
          <linearGradient key={app} id={`plinth-side-${app}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={PLINTHS[app].side} />
            <stop offset="0.5" stopColor="#ffffff" />
            <stop offset="1" stopColor={PLINTHS[app].side} />
          </linearGradient>
        ))}
      </defs>
      <ellipse cx="512" cy="748" rx="500" ry="60" fill="#5ac6ff" fillOpacity="0.4" filter="url(#floor-blur)" />
      <ellipse cx="512" cy="728" rx="497" ry="76" fill="url(#floor-side)" />
      <ellipse cx="512" cy="700" rx="497" ry="72" fill="url(#floor-top)" />
      <path d="M15 704A497 74 0 0 0 1009 704" stroke="#5fd0ff" strokeWidth="18" filter="url(#floor-glow)" />
      <path d="M15 702A497 73 0 0 0 1009 702" stroke="#e9fbff" strokeWidth="4" />
      <ellipse cx="512" cy="700" rx="497" ry="72" stroke="#ffffff" strokeWidth="3" />
      <ellipse cx="512" cy="700" rx="440" ry="60" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="2" />
      {APPS.map((app) => {
        const { x, glow } = PLINTHS[app]
        return (
          <g key={app}>
            <ellipse cx={x} cy="700" rx="118" ry="22" fill={glow} fillOpacity="0.55" filter="url(#floor-blur)" />
            <path d={`M${x - 122} 648v30a122 30 0 0 0 244 0v-30`} fill={`url(#plinth-side-${app})`} />
            <ellipse cx={x} cy="648" rx="122" ry="30" fill={`url(#plinth-top-${app})`} stroke="#ffffff" strokeWidth="2.5" />
            <path d={`M${x - 122} 678a122 30 0 0 0 244 0`} stroke={glow} strokeOpacity="0.75" strokeWidth="2.5" />
          </g>
        )
      })}
    </svg>
  )
}

function DomeFront() {
  return (
    <svg className="dome-layer dome-front" viewBox="0 0 1030 820" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <filter id="rim-glow" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id="rim-haze" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <path d={RIM} stroke="#bfe6ff" strokeOpacity="0.55" strokeWidth="20" filter="url(#rim-haze)" />
      <path d={RIM} stroke="#ffffff" strokeWidth="10" filter="url(#rim-glow)" />
      <path d={RIM} stroke="#ffffff" strokeWidth="2.4" />
      <path d="M866 180C948 262 984 380 978 500" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="18" strokeLinecap="round" filter="url(#rim-haze)" />
    </svg>
  )
}

export function Umbrella() {
  const scope = useRef(null)
  const { ecosystem, ui } = useContent()
  useReveal(scope)

  return (
    <section id={SECTION_IDS.ecosystem} ref={scope} aria-labelledby="ecosystem-title" className="umbrella" data-ambient>
      <BlueCurves />
      <div className="umbrella-layout shell">
        <div className="umbrella-copy" data-reveal="0">
          <p className="section-kicker">{ecosystem.eyebrow}</p>
          <h2 id="ecosystem-title" className="title">
            <AccentText parts={ecosystem.title} />
          </h2>
          <p className="lede">{ecosystem.body}</p>
          <FeatureList items={ecosystem.points} icons={ICONS} />
        </div>
        <div className="dome" aria-label={ecosystem.sceneLabel} role="group">
          <DomeBack />
          <DomeGlow />
          <div className="dome-logo" data-reveal="0">
            <img src={SELEDOC_LOGO.src} width={SELEDOC_LOGO.width} height={SELEDOC_LOGO.height} alt={ui.logoAlt} loading="lazy" decoding="async" />
          </div>
          <DomeFloor />
          <DomeRipples />
          <ul className="dome-products">
            {APPS.map((app, index) => (
              <li key={app} data-app={app} data-reveal={index + 1}>
                <SmartLink href={`#app-${app}`} aria-label={`${ecosystem.open}: ${PRODUCTS[app].name}`}>
                  <img src={PHONES[app][0]} alt="" width="640" height={PHONES[app][1]} loading="lazy" decoding="async" />
                  <span className="dome-tag">
                    <EcosystemIcon product={app} />
                    {PRODUCTS[app].name}
                  </span>
                </SmartLink>
              </li>
            ))}
          </ul>
          <DomeFront />
        </div>
      </div>
    </section>
  )
}
