import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { SECTION_IDS, useContent } from '../../data/content'
import { partnershipHref } from '../../data/site.config'
import { useReveal } from '../animations/useReveal'
import { Icon } from '../ui/Icon'
import { PartnershipLink } from '../ui/PartnershipLink'
import { SmartLink } from '../ui/SmartLink'

const HALO_CLASS = 'absolute top-1/2 left-1/2 h-[180%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 sm:h-[160%]'
const HALO_COLORS = ['#3ad6b4', '#d58be0', '#5cc8f0', '#ffffff']

function Halo() {
  return (
    <>
      <svg viewBox="0 0 800 800" className={HALO_CLASS} aria-hidden="true">
        {[120, 190, 260, 330, 400].map((r, i) => (
          <circle key={r} cx="400" cy="400" r={r} fill="none" stroke="#ffffff" strokeOpacity={0.2 - i * 0.03} strokeDasharray={i % 2 ? '2 8' : undefined} />
        ))}
      </svg>
      <svg viewBox="0 0 800 800" className={`spin-slow ${HALO_CLASS}`} aria-hidden="true">
        {[0, 90, 180, 270].map((deg, i) => {
          const rad = (deg * Math.PI) / 180
          return <circle key={deg} cx={400 + Math.cos(rad) * 260} cy={400 + Math.sin(rad) * 260} r="6" fill={HALO_COLORS[i]} />
        })}
      </svg>
    </>
  )
}

export function FinalCta() {
  const { final } = useContent()
  const scope = useRef(null)
  const [noted, setNoted] = useState(false)
  const hasContact = Boolean(partnershipHref())
  useReveal(scope)

  return (
    <section id={SECTION_IDS.contact} ref={scope} aria-labelledby="final-title" className="relative bg-white pt-20 sm:pt-24 lg:pt-32">
      <div className="shell">
        <div
          data-reveal
          className="relative isolate overflow-hidden rounded-[32px] bg-[linear-gradient(125deg,#021a4d_0%,#0a4ea3_45%,#0a68bf_75%,#1190cf_100%)] px-6 py-16 text-center sm:px-12 sm:py-20 lg:rounded-[40px] lg:py-28"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="bg-grid-dark absolute inset-0 opacity-80" />
            <Halo />
            <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_50%,rgba(2,26,77,0.45),rgba(2,26,77,0))]" />
          </div>
          <h2 id="final-title" className="mx-auto max-w-[760px] font-display text-[clamp(1.9rem,1.3rem+2vw,3rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-white">
            {final.title}
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] text-[16px] leading-[1.75] text-white/90 sm:text-[17px]">{final.body}</p>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <SmartLink href={`#${SECTION_IDS.ecosystem}`} className="btn btn-light">
              {final.primary}
              <Icon name="arrowRight" size={18} className="btn-arrow" />
            </SmartLink>
            <PartnershipLink className="btn btn-outline-light" onPending={hasContact ? undefined : () => setNoted(true)}>
              {final.secondary}
            </PartnershipLink>
          </div>
          {!hasContact && (
            <div aria-live="polite" className="mx-auto mt-6 max-w-[520px]">
              <motion.p
                animate={noted ? { scale: [1, 1.04, 1] } : { scale: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className={`inline-flex items-start gap-2.5 rounded-[18px] px-4 py-2 text-left text-[13.5px] leading-snug transition-colors duration-500 ${
                  noted ? 'bg-white/15 text-white' : 'text-[#d6e6fb]'
                }`}
              >
                <span className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#f2c36b]" />
                {final.pending}
              </motion.p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
