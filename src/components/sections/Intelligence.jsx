import { useRef, useState } from 'react'
import { SECTION_IDS, useContent } from '../../data/content'
import { PRODUCTS } from '../../data/ecosystem'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { useReveal } from '../animations/useReveal'
import { ProductArt } from '../ecosystem/ProductArt'
import { ProductLogo } from '../ui/ProductLogo'

const APPS = ['selica', 'selora', 'selfit']
const OVERLAY = 'pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(2,11,38,0)_30%,rgba(2,11,38,0.62)_100%)]'

function LogoPlate({ product, size = 'md' }) {
  const height = size === 'md' ? (product === 'selica' ? 34 : 26) : product === 'selica' ? 30 : 24
  return (
    <span className="inline-flex h-[52px] items-center rounded-[14px] bg-white px-4 shadow-sm">
      <ProductLogo product={product} height={height} />
    </span>
  )
}

function Branches({ label }) {
  return (
    <div aria-hidden="true" className="relative h-[72px]">
      <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 1000 72" preserveAspectRatio="none">
        <path
          d="M500 0V30M166.67 30H833.33M166.67 30V72M500 30V72M833.33 30V72"
          fill="none"
          stroke="#0b84df"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M500 0V30H166.67V72M500 30V72M500 30H833.33V72"
          fill="none"
          stroke="#16b9e2"
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className="dash-flow"
        />
      </svg>
      {APPS.map((key, index) => (
        <span
          key={key}
          className="absolute bottom-0 h-2.5 w-2.5 -translate-x-1/2 translate-y-1/2 rounded-full ring-4 ring-ice"
          style={{ left: `${(index * 2 + 1) * (100 / 6)}%`, background: PRODUCTS[key].color }}
        />
      ))}
      <span className="absolute top-[30px] left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-line bg-white px-3 py-1 font-mono text-[11px] font-medium tracking-[0.1em] whitespace-nowrap text-royal uppercase">
        {label}
      </span>
    </div>
  )
}

function ParentPanel({ copy, intelligence, reduced, compact = false }) {
  return (
    <article
      data-reveal
      aria-label={`SELEDOC — ${copy.positioning}`}
      className={`relative overflow-hidden ${compact ? 'rounded-[24px]' : 'h-[300px] rounded-[32px]'}`}
    >
      <ProductArt
        product="seledoc"
        animate={!reduced}
        top={compact ? '22%' : '56%'}
        left={compact ? '50%' : '80%'}
        size={compact ? '64%' : '160%'}
        className="absolute inset-0"
      />
      <div className={OVERLAY} />
      <div
        className={`relative flex flex-col p-7 sm:p-8 ${
          compact ? 'min-h-[520px] justify-end sm:min-h-[440px]' : 'h-full max-w-[660px] justify-center px-10'
        }`}
      >
        <p className="font-mono text-[12px] font-medium tracking-[0.12em] text-white/85 uppercase">{intelligence.parent}</p>
        <div className="mt-4">
          <LogoPlate product="seledoc" />
        </div>
        <h3 className="mt-4 font-display text-[24px] leading-[1.2] font-semibold tracking-[-0.02em] text-white xl:text-[28px]">
          {copy.positioning}
        </h3>
        <p className="mt-3 max-w-[540px] text-[15px] leading-[1.65] text-white/85 sm:text-[16px]">{copy.intro}</p>
      </div>
    </article>
  )
}

export function Intelligence() {
  const { intelligence, products } = useContent()
  const scope = useRef(null)
  const [hovered, setHovered] = useState(null)
  const reduced = useReducedMotion()
  useReveal(scope)

  return (
    <section
      id={SECTION_IDS.intelligence}
      ref={scope}
      aria-labelledby="intelligence-title"
      className="relative bg-ice py-24 sm:py-28 lg:py-36"
    >
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <p data-reveal className="kicker">
              {intelligence.kicker}
            </p>
            <h2 id="intelligence-title" data-reveal className="display-2 mt-5 max-w-[620px] text-ink">
              {intelligence.title}
            </h2>
          </div>
          <p data-reveal className="max-w-[500px] text-[16px] leading-[1.75] text-body sm:text-[17px] lg:justify-self-end lg:pb-1.5">
            {intelligence.body}
          </p>
        </div>

        <div data-reveal-group className="mt-14 hidden xl:block">
          <ParentPanel copy={products.seledoc} intelligence={intelligence} reduced={reduced} />
          <div data-reveal>
            <Branches label={intelligence.houses} />
          </div>
          <div className="grid h-[540px] grid-cols-3 gap-4 pt-3">
            {APPS.map((key, index) => {
              const active = hovered === key
              const copy = products[key]
              return (
                <article
                  key={key}
                  data-reveal
                  tabIndex={0}
                  aria-label={`${PRODUCTS[key].name} — ${copy.positioning}`}
                  onMouseEnter={() => setHovered(key)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(key)}
                  onBlur={() => setHovered(null)}
                  className="relative overflow-hidden rounded-[28px] outline-offset-4"
                >
                  <ProductArt product={key} top="40%" scale={active ? 1 : 0.9} animate={!reduced && active} className="absolute inset-0" />
                  <div className={OVERLAY} />
                  <div className="absolute inset-x-7 top-7 flex items-start justify-between gap-3 font-mono text-[12px] font-medium tracking-[0.12em] text-white/85 uppercase">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <span className="text-right">
                      {intelligence.focus} · {copy.focus}
                    </span>
                  </div>
                  <div className="absolute inset-x-7 top-[296px]">
                    <LogoPlate product={key} />
                    <h3 className="mt-4 font-display text-[24px] leading-[1.2] font-semibold tracking-[-0.02em] text-white">
                      {copy.positioning}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.65] text-white/85">{copy.intro}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        <div data-reveal-group className="mt-12 xl:hidden">
          <ParentPanel copy={products.seledoc} intelligence={intelligence} reduced={reduced} compact />
          <div data-reveal aria-hidden="true" className="flex flex-col items-center py-3">
            <span className="h-6 w-px bg-azure/50" />
            <span className="rounded-full border border-line bg-white px-3 py-1 font-mono text-[11px] font-medium tracking-[0.1em] text-royal uppercase">
              {intelligence.houses}
            </span>
            <span className="h-6 w-px bg-azure/50" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {APPS.map((key, index) => {
              const copy = products[key]
              return (
                <article key={key} data-reveal className="overflow-hidden rounded-[24px] border border-line bg-white">
                  <div className="relative">
                    <ProductArt product={key} animate={!reduced} className="relative h-52 sm:h-56" />
                    <span className="absolute top-5 left-5 font-mono text-[12px] font-medium tracking-[0.12em] text-white/85">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="absolute bottom-4 left-5">
                      <LogoPlate product={key} size="sm" />
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="font-mono text-[11.5px] font-medium tracking-[0.12em] text-muted uppercase">
                      {intelligence.focus} · {copy.focus}
                    </p>
                    <h3 className="mt-2.5 font-display text-[20px] leading-tight font-semibold tracking-[-0.02em] text-ink">
                      {copy.positioning}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.65] text-body">{copy.intro}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
