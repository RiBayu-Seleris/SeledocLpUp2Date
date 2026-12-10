import { motion } from 'framer-motion'
import { useLayoutEffect, useRef, useState } from 'react'
import { PRODUCTS, SATELLITES } from '../../data/ecosystem'
import { ProductLogo } from '../ui/ProductLogo'
import { PhoneConcept } from './PhoneConcept'

const LAYOUTS = {
  wide: {
    width: 720,
    height: 640,
    center: [360, 322],
    phone: { x: 232, y: 58, scale: 1 },
    rings: [248, 318],
    cards: {
      selica: { x: 0, y: 84, w: 210, anchor: [105, 178], exit: 1, port: [232, 248] },
      selfit: { x: 510, y: 120, w: 208, anchor: [614, 214], exit: 1, port: [488, 282] },
      selora: { x: 0, y: 440, w: 214, anchor: [107, 440], exit: -1, port: [232, 352] },
      hub: { x: 506, y: 470, w: 212, anchor: [612, 470], exit: -1, port: [488, 392] },
    },
  },
  compact: {
    width: 380,
    height: 556,
    center: [190, 284],
    phone: { x: 90, y: 78, scale: 0.78 },
    rings: [158, 198],
    cards: {
      selica: { x: 0, y: 14, w: 132, anchor: [44, 60], exit: 1, port: [90, 170] },
      selfit: { x: 248, y: 196, w: 132, anchor: [336, 242], exit: 1, port: [290, 312] },
      selora: { x: 0, y: 404, w: 132, anchor: [44, 404], exit: -1, port: [90, 344] },
      hub: { x: 228, y: 500, w: 152, anchor: [336, 500], exit: -1, port: [290, 420] },
    },
  },
}

function route(card) {
  const [ax, ay] = card.anchor
  const [px, py] = card.port
  const enter = px > ax ? 1 : -1
  const k1 = Math.min(64, Math.abs(py - ay) * 0.75)
  const k2 = Math.abs(px - ax) * 0.55
  return `M${ax} ${ay} C${ax} ${ay + card.exit * k1} ${px - enter * k2} ${py} ${px} ${py}`
}

function useStageScale(ref) {
  const [state, setState] = useState({ mode: 'wide', scale: 0.8 })
  useLayoutEffect(() => {
    const node = ref.current
    if (!node) return
    const measure = () => {
      const width = node.clientWidth
      const mode = width >= 540 ? 'wide' : 'compact'
      const scale = Math.min(1, width / LAYOUTS[mode].width)
      setState((prev) => (prev.mode === mode && Math.abs(prev.scale - scale) < 0.001 ? prev : { mode, scale }))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [ref])
  return state
}

const cardHover = { y: -5, transition: { type: 'spring', stiffness: 320, damping: 22 } }
const KEYS = [...SATELLITES, 'hub']

export function HeroStage({ copy, products, conceptLabel, reduced }) {
  const host = useRef(null)
  const { mode, scale } = useStageScale(host)
  const layout = LAYOUTS[mode]
  const compact = mode === 'compact'
  const [cx, cy] = layout.center
  const viewBox = `0 0 ${layout.width} ${layout.height}`

  return (
    <div ref={host} className="relative w-full" style={{ height: layout.height * scale }}>
      <div
        className="absolute top-0 left-1/2 origin-top"
        style={{ width: layout.width, height: layout.height, transform: `translateX(-50%) scale(${scale})` }}
      >
        <svg className="absolute inset-0 overflow-visible" width={layout.width} height={layout.height} viewBox={viewBox} aria-hidden="true">
          <defs>
            <radialGradient id="hero-core" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#16b9e2" stopOpacity="0.3" />
              <stop offset="0.6" stopColor="#0b84df" stopOpacity="0.08" />
              <stop offset="1" stopColor="#0b84df" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle data-hero-glow cx={cx} cy={cy} r={layout.rings[1] + 30} fill="url(#hero-core)" />
        </svg>
        <div data-hero-rings className="absolute inset-0">
          <svg
            className="hero-rings absolute inset-0 overflow-visible"
            width={layout.width}
            height={layout.height}
            viewBox={viewBox}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
            aria-hidden="true"
          >
            <circle cx={cx} cy={cy} r={layout.rings[0]} fill="none" stroke="#0a54ab" strokeOpacity="0.16" />
            <circle
              cx={cx}
              cy={cy}
              r={layout.rings[1]}
              fill="none"
              stroke="#0b84df"
              strokeOpacity="0.24"
              strokeDasharray="2 7"
            />
            {[18, 96, 164, 238, 312].map((deg) => {
              const rad = (deg * Math.PI) / 180
              return (
                <circle
                  key={deg}
                  cx={cx + Math.cos(rad) * layout.rings[1]}
                  cy={cy + Math.sin(rad) * layout.rings[1]}
                  r="3"
                  fill="#16b9e2"
                  opacity="0.55"
                />
              )
            })}
          </svg>
        </div>
        <svg className="absolute inset-0 overflow-visible" width={layout.width} height={layout.height} viewBox={viewBox} aria-hidden="true">
          <defs>
            <linearGradient id="hero-line" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#16b9e2" stopOpacity="0.9" />
              <stop offset="1" stopColor="#0a54ab" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          {KEYS.map((key, index) => {
            const d = route(layout.cards[key])
            return (
              <g key={key}>
                <path data-hero-line d={d} fill="none" stroke="#0b84df" strokeOpacity="0.14" strokeWidth="5" strokeLinecap="round" pathLength="1" />
                <path data-hero-line d={d} fill="none" stroke="url(#hero-line)" strokeWidth="1.6" strokeLinecap="round" pathLength="1" />
                {!reduced && (
                  <circle r="3.2" fill="#16b9e2">
                    <animateMotion dur="2.8s" repeatCount="indefinite" path={d} begin={`${index * -0.7}s`} />
                  </circle>
                )}
              </g>
            )
          })}
        </svg>

        <div
          className="absolute"
          style={{ left: layout.phone.x, top: layout.phone.y, width: 256 * layout.phone.scale, height: 528 * layout.phone.scale }}
        >
          <div data-hero-phone className="h-full w-full">
            <div className="hero-float-slow h-full w-full">
              <div className="origin-top-left" style={{ transform: `scale(${layout.phone.scale})` }}>
                <PhoneConcept
                  title={copy.phoneTitle}
                  subtitle={copy.phoneSub}
                  doctorLabel={copy.doctor}
                  youLabel={copy.you}
                  conceptLabel={conceptLabel}
                />
              </div>
            </div>
          </div>
        </div>

        <svg className="pointer-events-none absolute inset-0 overflow-visible" width={layout.width} height={layout.height} viewBox={viewBox} aria-hidden="true">
          {KEYS.map((key) => {
            const card = layout.cards[key]
            return (
              <g key={key} data-hero-node>
                <circle cx={card.port[0]} cy={card.port[1]} r="7" fill="#16b9e2" opacity="0.18" />
                <circle cx={card.port[0]} cy={card.port[1]} r="3.6" fill="#ffffff" stroke="#0b84df" strokeWidth="1.6" />
              </g>
            )
          })}
        </svg>

        {KEYS.map((key, index) => {
          const card = layout.cards[key]
          return (
            <div key={key} className="absolute" style={{ left: card.x, top: card.y, width: card.w }}>
              <div data-hero-card>
                <div className="hero-float" style={{ animationDelay: `${index * -1.6}s` }}>
                  <motion.div whileHover={cardHover} className={`glass-solid rounded-[18px] ${compact ? 'px-3 py-2.5' : 'px-4 py-3.5'}`}>
                    {key === 'hub' ? (
                      <HubCard label={copy.hub} sub={copy.hubSub} compact={compact} />
                    ) : (
                      <ProductCard product={key} positioning={products[key].positioning} compact={compact} />
                    )}
                  </motion.div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function ProductCard({ product, positioning, compact }) {
  const item = PRODUCTS[product]
  const logoHeight = compact ? (product === 'selica' ? 26 : 21) : product === 'selica' ? 34 : 28
  return (
    <div>
      <div className={`flex items-center ${compact ? 'h-[26px]' : 'h-[34px]'}`}>
        <ProductLogo product={product} height={logoHeight} />
      </div>
      {!compact && (
        <p className="mt-2.5 flex items-center gap-2 text-[13.5px] font-semibold tracking-[-0.01em] text-ink">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: item.color }} />
          {positioning}
        </p>
      )}
    </div>
  )
}

function HubCard({ label, sub, compact }) {
  return (
    <div className="flex items-center gap-3">
      <span className="relative flex shrink-0 items-center -space-x-1.5">
        {['seledoc', 'selica', 'selora', 'selfit'].map((key) => (
          <span
            key={key}
            className={`block rounded-full ring-2 ring-white ${compact ? 'h-3.5 w-3.5' : 'h-4 w-4'}`}
            style={{ background: PRODUCTS[key].color }}
          />
        ))}
      </span>
      <span className={`leading-tight font-semibold text-ink ${compact ? 'text-[12px]' : 'text-[14px]'}`}>
        {label}
        {!compact && <span className="mt-0.5 block text-[12.5px] font-medium text-muted">{sub}</span>}
      </span>
    </div>
  )
}
