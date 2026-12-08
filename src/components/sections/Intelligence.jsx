import { useRef, useState } from 'react'
import { SECTION_IDS, useContent } from '../../data/content'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { PRODUCTS } from '../../data/ecosystem'
import { useReveal } from '../animations/useReveal'
import { ProductArt } from '../ecosystem/ProductArt'
import { ProductLogo } from '../ui/ProductLogo'

const ORDER = ['selica', 'selora', 'selfit', 'seledoc']

function LogoPlate({ product, size = 'md' }) {
  const height = size === 'md' ? (product === 'selica' ? 34 : 26) : product === 'selica' ? 30 : 24
  return (
    <span className="inline-flex h-[52px] items-center rounded-[14px] bg-white px-4 shadow-sm">
      <ProductLogo product={product} height={height} />
    </span>
  )
}

export function Intelligence() {
  const { intelligence, products } = useContent()
  const scope = useRef(null)
  const [open, setOpen] = useState('selica')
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

        <div data-reveal-group className="mt-14 hidden h-[560px] gap-3 xl:flex">
          {ORDER.map((key, index) => {
            const isOpen = open === key
            const copy = products[key]
            return (
              <article
                key={key}
                data-reveal
                tabIndex={0}
                aria-label={`${PRODUCTS[key].name} — ${copy.positioning}`}
                onMouseEnter={() => setOpen(key)}
                onFocus={() => setOpen(key)}
                onClick={() => setOpen(key)}
                className="intel-panel group relative min-w-0 basis-0 cursor-pointer overflow-hidden rounded-[28px] outline-offset-4"
                style={{ flexGrow: isOpen ? 2.4 : 1 }}
              >
                <ProductArt product={key} top="36%" scale={isOpen ? 1 : 0.84} animate={!reduced && isOpen} className="absolute inset-0" />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(2,11,38,0)_30%,rgba(2,11,38,0.62)_100%)]" />
                <div className="absolute inset-x-7 top-7 flex items-start justify-between gap-3 font-mono text-[12px] font-medium tracking-[0.12em] text-white/85 uppercase">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <span
                    className={`intel-reveal text-right ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'}`}
                  >
                    {intelligence.focus} · {copy.focus}
                  </span>
                </div>
                <div className="absolute inset-x-7 top-[316px]">
                  <LogoPlate product={key} />
                  <h3 className="mt-4 max-w-[380px] font-display text-[24px] leading-[1.2] font-semibold tracking-[-0.02em] text-white">
                    {copy.positioning}
                  </h3>
                  <p
                    className={`intel-reveal mt-3 w-[360px] max-w-full text-[15px] leading-[1.65] text-white/85 ${
                      isOpen ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                    }`}
                  >
                    {copy.intro}
                  </p>
                </div>
              </article>
            )
          })}
        </div>

        <div data-reveal-group className="mt-12 grid gap-4 sm:grid-cols-2 xl:hidden">
          {ORDER.map((key, index) => {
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
    </section>
  )
}
