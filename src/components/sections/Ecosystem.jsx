import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { SECTION_IDS, useContent } from '../../data/content'
import { PRODUCT_ORDER, PRODUCTS } from '../../data/ecosystem'
import { useInViewport } from '../../hooks/useInViewport'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { useReveal } from '../animations/useReveal'
import { EcosystemMap } from '../ecosystem/EcosystemMap'
import { Icon } from '../ui/Icon'
import { ProductLogo } from '../ui/ProductLogo'
import { SectionHeading } from '../ui/SectionHeading'

const CYCLE = ['seledoc', 'selica', 'selora', 'selfit']

export function Ecosystem() {
  const { ecosystem, products, ui } = useContent()
  const scope = useRef(null)
  const mapArea = useRef(null)
  const [active, setActive] = useState('seledoc')
  const [touched, setTouched] = useState(false)
  const reduced = useReducedMotion()
  const visible = useInViewport(mapArea, { rootMargin: '-20% 0px' })
  useReveal(scope)

  useEffect(() => {
    if (touched || reduced || !visible) return
    const timer = window.setInterval(() => {
      setActive((current) => CYCLE[(CYCLE.indexOf(current) + 1) % CYCLE.length])
    }, 3800)
    return () => window.clearInterval(timer)
  }, [touched, reduced, visible])

  const select = (key, byUser) => {
    if (byUser) setTouched(true)
    setActive(key)
  }

  const item = PRODUCTS[active]
  const copy = products[active]

  return (
    <section
      id={SECTION_IDS.ecosystem}
      ref={scope}
      aria-labelledby="ecosystem-title"
      className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-36"
    >
      <div aria-hidden="true" className="bg-grid mask-fade-y pointer-events-none absolute inset-0 opacity-60" />
      <div className="shell relative">
        <SectionHeading
          id="ecosystem-title"
          kicker={ecosystem.kicker}
          title={ecosystem.title}
          body={ecosystem.body}
          align="center"
          titleClassName="max-w-[720px]"
        />

        <div
          ref={mapArea}
          data-reveal-group
          className="mt-14 grid items-center gap-10 lg:mt-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14"
        >
          <div data-reveal>
            <EcosystemMap active={active} onSelect={select} label={ecosystem.mapLabel} reduced={reduced} />
            <p className="mt-6 flex items-center justify-center gap-2 text-center font-mono text-[11.5px] tracking-[0.1em] text-muted uppercase">
              <Icon name="spark" size={14} className="text-azure" />
              {ecosystem.hint}
            </p>
          </div>

          <div data-reveal className="relative">
            <div className="glass relative overflow-hidden rounded-[28px] p-7 sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-60 transition-[background] duration-700"
                style={{ background: `radial-gradient(closest-side, ${item.glow}55, transparent)` }}
              />
              <div aria-live="polite" className="relative grid">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="[grid-area:1/1]"
                  >
                    <p className="font-mono text-[11.5px] font-medium tracking-[0.12em] text-muted uppercase">
                      {active === 'seledoc' ? ecosystem.core : ecosystem.member}
                    </p>
                    <div className="mt-5 flex h-[48px] items-center">
                      <ProductLogo product={active} height={active === 'selica' ? 48 : 40} />
                    </div>
                    <h3 className="mt-6 font-display text-[22px] leading-tight font-semibold tracking-[-0.02em] text-ink sm:text-[24px]">
                      {copy.positioning}
                    </h3>
                    <p className="mt-3 text-[15.5px] leading-[1.7] text-body">{copy.intro}</p>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <span
                        className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[12.5px] font-semibold"
                        style={{ color: item.color, background: `${item.color}14` }}
                      >
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: item.color }} />
                        {copy.focus}
                      </span>
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-royal hover:text-ink"
                        >
                          {ui.visitSite}
                          <Icon name="arrowUpRight" size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          <span className="sr-only">{ui.opensNewTab}</span>
                        </a>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-4 gap-2" role="group" aria-label={ecosystem.role}>
              {PRODUCT_ORDER.map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active === key}
                  onClick={() => select(key, true)}
                  className="group flex min-h-11 flex-col items-start justify-center gap-1.5 rounded-[12px] px-1 text-left"
                >
                  <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-line">
                    <span
                      className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-500 ease-[var(--ease-out-soft)]"
                      style={{ width: active === key ? '100%' : '0%', background: PRODUCTS[key].color }}
                    />
                  </span>
                  <span
                    className={`text-[12.5px] font-semibold transition-colors sm:text-[13px] ${active === key ? 'text-ink' : 'text-muted group-hover:text-body'}`}
                  >
                    {PRODUCTS[key].name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
