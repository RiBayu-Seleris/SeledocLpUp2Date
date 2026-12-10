import { motion } from 'framer-motion'
import { useRef } from 'react'
import { SECTION_IDS, useContent } from '../../data/content'
import { PRODUCTS } from '../../data/ecosystem'
import { useReveal } from '../animations/useReveal'
import { Icon } from '../ui/Icon'
import { PartnershipLink } from '../ui/PartnershipLink'
import { SectionHeading } from '../ui/SectionHeading'

const CARD_ICONS = ['network', 'spark', 'layers', 'handshake']
const CARD_ACCENTS = ['#16b9e2', '#5cc8f0', '#3ad6b4', '#d58be0']

function Constellation() {
  const nodes = [
    { key: 'seledoc', x: 300, y: 210, r: 10 },
    { key: 'selica', x: 120, y: 90, r: 6 },
    { key: 'selora', x: 500, y: 110, r: 6 },
    { key: 'selfit', x: 420, y: 360, r: 6 },
  ]
  const extra = [
    [60, 260], [180, 380], [250, 40], [560, 250], [380, 30], [520, 400], [40, 120],
  ]
  return (
    <svg viewBox="0 0 600 440" className="h-full w-full" aria-hidden="true">
      {extra.map(([x, y], i) => (
        <line key={`x-${i}`} x1="300" y1="210" x2={x} y2={y} stroke="#8fd6f2" strokeOpacity="0.08" />
      ))}
      {nodes.slice(1).map((n) => (
        <line key={n.key} x1="300" y1="210" x2={n.x} y2={n.y} stroke={PRODUCTS[n.key].glow} strokeOpacity="0.35" className="dash-flow" />
      ))}
      <path d="M120 90 Q300 0 500 110 Q560 260 420 360 Q200 420 120 90Z" fill="none" stroke="#8fd6f2" strokeOpacity="0.12" />
      {extra.map(([x, y], i) => (
        <circle key={`c-${i}`} cx={x} cy={y} r="2" fill="#8fd6f2" opacity="0.35" />
      ))}
      {nodes.map((n) => (
        <g key={`n-${n.key}`}>
          <circle cx={n.x} cy={n.y} r={n.r * 2.6} fill={PRODUCTS[n.key].glow} opacity="0.12" />
          <circle cx={n.x} cy={n.y} r={n.r} fill={PRODUCTS[n.key].glow} />
        </g>
      ))}
    </svg>
  )
}

export function Business() {
  const { business } = useContent()
  const scope = useRef(null)
  useReveal(scope)

  return (
    <section
      id={SECTION_IDS.partners}
      ref={scope}
      aria-labelledby="partners-title"
      className="relative isolate overflow-hidden bg-abyss py-24 text-white sm:py-28 lg:py-36"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(160deg,#020b26_0%,#03174a_55%,#04245f_100%)]" />
        <div className="bg-grid-dark mask-fade-y absolute inset-0" />
        <div className="absolute -top-[20%] right-[-10%] h-[80%] w-[60%] rounded-full bg-[radial-gradient(closest-side,rgba(22,185,226,0.2),rgba(22,185,226,0))]" />
        <div className="absolute bottom-[-30%] left-[-10%] h-[70%] w-[50%] rounded-full bg-[radial-gradient(closest-side,rgba(11,132,223,0.18),rgba(11,132,223,0))]" />
        <div className="absolute top-[8%] right-[2%] hidden h-[440px] w-[600px] opacity-70 lg:block">
          <Constellation />
        </div>
      </div>

      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="lg:sticky lg:top-[calc(var(--nav-clear)+24px)] lg:self-start">
            <SectionHeading
              id="partners-title"
              kicker={business.kicker}
              title={business.title}
              body={business.body}
              tone="dark"
            />
            <div data-reveal className="mt-9">
              <PartnershipLink className="btn btn-light w-full sm:w-auto">
                {business.cta}
                <Icon name="arrowRight" size={18} className="btn-arrow" />
              </PartnershipLink>
            </div>
          </div>

          <div data-reveal-group className="grid gap-4 sm:grid-cols-2 lg:pt-40">
            {business.cards.map((card, index) => (
              <div data-reveal key={card.title}>
                <div className={index % 2 ? 'sm:translate-y-10' : ''}>
                  <motion.article
                    whileHover={{ y: -6 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    className="partner-card glass-dark relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-[24px] p-6 sm:p-7"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-40"
                      style={{ background: `radial-gradient(closest-side, ${CARD_ACCENTS[index]}66, transparent)` }}
                    />
                    <div className="flex items-start justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/[0.08] text-[#8fd6f2] ring-1 ring-white/10">
                        <Icon name={CARD_ICONS[index]} size={20} />
                      </span>
                      <span className="font-mono text-[11.5px] tracking-[0.12em] text-white/40">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <div className="mt-10">
                      <h3 className="font-display text-[19px] leading-snug font-semibold tracking-[-0.015em] text-white">{card.title}</h3>
                      <p className="mt-2 text-[15px] leading-[1.6] text-[#b8c6e3]">{card.body}</p>
                    </div>
                  </motion.article>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
