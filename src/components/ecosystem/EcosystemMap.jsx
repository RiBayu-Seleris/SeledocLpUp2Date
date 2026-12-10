import { AnimatePresence, motion } from 'framer-motion'
import { useLayoutEffect, useRef, useState } from 'react'
import { PRODUCTS } from '../../data/ecosystem'
import { ProductLogo } from '../ui/ProductLogo'

const ANGLES = { selica: -90, selora: 30, selfit: 150 }

function useSize(ref) {
  const [size, setSize] = useState(520)
  useLayoutEffect(() => {
    const node = ref.current
    if (!node) return
    const measure = () => setSize(Math.min(node.clientWidth, 600))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [ref])
  return size
}

export function EcosystemMap({ active, onSelect, label, reduced }) {
  const host = useRef(null)
  const size = useSize(host)
  const small = size < 460
  const c = size / 2
  const radius = size * (small ? 0.34 : 0.35)
  const node = small ? { w: Math.min(128, Math.round(size * 0.42)), h: 50 } : { w: 176, h: 64 }
  const core = small ? 96 : 132
  const satellites = Object.entries(ANGLES).map(([key, deg]) => {
    const rad = (deg * Math.PI) / 180
    const x = c + Math.cos(rad) * radius
    const y = c + Math.sin(rad) * radius
    return { key, x, y, left: Math.min(Math.max(x - node.w / 2, 0), size - node.w), top: y - node.h / 2 }
  })

  return (
    <div ref={host} className="relative mx-auto w-full max-w-[600px]" style={{ height: size }}>
      <svg
        className="absolute inset-0 overflow-visible"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="eco-core-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#16b9e2" stopOpacity="0.28" />
            <stop offset="1" stopColor="#16b9e2" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={c} cy={c} r={radius * 1.32} fill="url(#eco-core-glow)" />
        <circle cx={c} cy={c} r={radius} fill="none" stroke="#0a54ab" strokeOpacity="0.14" />
        <circle cx={c} cy={c} r={radius * 0.56} fill="none" stroke="#0b84df" strokeOpacity="0.12" />
        {satellites.map((sat) => {
          const on = active === sat.key || active === 'seledoc'
          const color = PRODUCTS[sat.key].color
          return (
            <g key={sat.key}>
              <line
                x1={c}
                y1={c}
                x2={sat.x}
                y2={sat.y}
                stroke={on ? color : '#0a54ab'}
                strokeOpacity={on ? 0.55 : 0.12}
                strokeWidth={on ? 1.6 : 1}
                style={{ transition: 'stroke 0.4s ease, stroke-opacity 0.4s ease' }}
              />
              {on && !reduced && (
                <line
                  x1={c}
                  y1={c}
                  x2={sat.x}
                  y2={sat.y}
                  stroke={color}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  className="dash-flow"
                />
              )}
            </g>
          )
        })}
        {satellites.map((sat, index) => {
          const next = satellites[(index + 1) % satellites.length]
          const a0 = (ANGLES[sat.key] * Math.PI) / 180
          const a1 = (ANGLES[next.key] * Math.PI) / 180 + (index === satellites.length - 1 ? Math.PI * 2 : 0)
          const mid = (a0 + a1) / 2
          return (
            <circle
              key={`dot-${sat.key}`}
              cx={c + Math.cos(mid) * radius}
              cy={c + Math.sin(mid) * radius}
              r="2.5"
              fill="#16b9e2"
              opacity="0.5"
            />
          )
        })}
      </svg>

      <svg
        className="spin-slower pointer-events-none absolute inset-0"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden="true"
      >
        <circle cx={c} cy={c} r={radius * 1.3} fill="none" stroke="#0a54ab" strokeOpacity="0.1" strokeDasharray="1 8" />
      </svg>

      <div role="group" aria-label={label} className="absolute inset-0">
        <MapButton
          product="seledoc"
          active={active === 'seledoc'}
          onSelect={onSelect}
          style={{ left: c - core / 2, top: c - core / 2, width: core, height: core }}
          className="rounded-full"
        >
          <span className="pulse-soft pointer-events-none absolute -inset-3 rounded-full border border-cyan/40" />
          <ProductLogo product="seledoc" height={small ? 18 : 24} alt="SELEDOC" />
        </MapButton>
        {satellites.map((sat) => (
          <MapButton
            key={sat.key}
            product={sat.key}
            active={active === sat.key}
            onSelect={onSelect}
            style={{ left: sat.left, top: sat.top, width: node.w, height: node.h }}
            className="rounded-[18px]"
          >
            <ProductLogo product={sat.key} height={small ? (sat.key === 'selica' ? 30 : 24) : sat.key === 'selica' ? 40 : 32} />
          </MapButton>
        ))}
      </div>
    </div>
  )
}

function MapButton({ product, active, onSelect, style, className, children }) {
  const color = PRODUCTS[product].color
  const round = product === 'seledoc'
  return (
    <motion.button
      type="button"
      aria-pressed={active}
      aria-label={PRODUCTS[product].name}
      onClick={() => onSelect(product, true)}
      onMouseEnter={() => onSelect(product, true)}
      onFocus={() => onSelect(product, true)}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className={`eco-node absolute flex items-center justify-center border bg-white px-3 ${className}`}
      style={{
        ...style,
        borderColor: active ? color : '#dce6f5',
        boxShadow: active ? `0 0 0 4px ${color}1f, var(--shadow-soft)` : 'var(--shadow-soft)',
      }}
    >
      {children}
      <AnimatePresence>
        {active && (
          <motion.span
            layoutId="eco-active-dot"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`absolute h-3 w-3 rounded-full ring-2 ring-white ${round ? 'top-[9%] right-[9%]' : '-top-1 -right-1'}`}
            style={{ background: color }}
          />
        )}
      </AnimatePresence>
    </motion.button>
  )
}
