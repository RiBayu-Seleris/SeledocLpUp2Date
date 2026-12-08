import { lazy, useLayoutEffect, useRef, useState } from 'react'
import { SECTION_IDS, useContent } from '../../data/content'
import { PRODUCTS } from '../../data/ecosystem'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { ScrollTrigger } from '../../utils/gsap'
import { useReveal } from '../animations/useReveal'
import { SceneFrame } from '../three/SceneFrame'

const ConnectScene = lazy(() => import('../three/ConnectScene'))

const DESKTOP = '(min-width: 64rem)'

function ConnectFallback({ step }) {
  const keys = ['selica', 'selora', 'selfit']
  return (
    <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <ellipse cx="200" cy="160" rx="130" ry="56" fill="none" stroke="#0b84df" strokeOpacity={step >= 1 ? 0.4 : 0.1} />
      {keys.map((key, i) => {
        const angle = [210, 330, 90][i]
        const rad = (angle * Math.PI) / 180
        const x = 200 + Math.cos(rad) * 130
        const y = 160 + Math.sin(rad) * 56
        return (
          <g key={key}>
            {step >= 2 && <line x1="200" y1="150" x2={x} y2={y} stroke="#0a54ab" strokeOpacity="0.45" />}
            <circle cx={x} cy={y} r="12" fill={PRODUCTS[key].color} />
          </g>
        )
      })}
      <circle cx="200" cy="150" r={step >= 2 ? 20 : 12} fill={PRODUCTS.seledoc.color} />
    </svg>
  )
}

export function Connect() {
  const { connect, ui } = useContent()
  const scope = useRef(null)
  const list = useRef(null)
  const target = useRef(0)
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  useReveal(scope, { selector: '[data-reveal]' })

  useLayoutEffect(() => {
    const node = list.current
    if (!node) return
    const count = connect.steps.length
    const line = () => (window.matchMedia(DESKTOP).matches ? '58%' : '82%')
    const trigger = ScrollTrigger.create({
      trigger: node,
      start: () => `top ${line()}`,
      end: () => `bottom ${line()}`,
      invalidateOnRefresh: true,
      onUpdate(self) {
        const value = Math.min(count - 1, Math.max(0, self.progress * count - 0.5))
        target.current = value
        const index = Math.round(value)
        setActive((previous) => (previous === index ? previous : index))
      },
    })
    return () => trigger.kill()
  }, [connect.steps.length])

  return (
    <section
      id={SECTION_IDS.connect}
      ref={scope}
      aria-labelledby="connect-title"
      className="relative bg-white pt-24 pb-16 sm:pt-28 lg:pt-36 lg:pb-24"
    >
      <div className="shell">
        <div className="max-w-[640px]">
          <p data-reveal className="kicker">
            {connect.kicker}
          </p>
          <h2 id="connect-title" data-reveal className="display-2 mt-5 text-ink">
            {connect.title}
          </h2>
          <p data-reveal className="concept-tag mt-6 !normal-case !tracking-normal !font-sans !text-[12.5px]">
            {connect.disclaimer}
          </p>
        </div>

        <div className="relative mt-10 lg:mt-6 lg:grid lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16">
          <div className="sticky top-[calc(var(--nav-clear)-12px)] z-10 -mx-[var(--gutter)] bg-white px-[var(--gutter)] pb-3 lg:static lg:z-auto lg:col-start-2 lg:row-start-1 lg:mx-0 lg:bg-transparent lg:px-0 lg:pb-0">
            <div className="relative h-[42svh] min-h-[280px] overflow-hidden rounded-[28px] border border-line bg-[radial-gradient(120%_90%_at_50%_10%,#ffffff_0%,#eef6ff_55%,#e2eefc_100%)] lg:sticky lg:top-[calc(var(--nav-clear)+16px)] lg:h-[min(calc(100svh-var(--nav-clear)-48px),660px)] lg:rounded-[32px]">
              <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]" />
              <SceneFrame
                className="absolute inset-0"
                fallback={<ConnectFallback step={active} />}
                render={({ active: running }) => <ConnectScene target={target} active={running} reduced={reduced} />}
              />
              <div className="pointer-events-none absolute inset-x-5 top-5 flex items-center justify-between gap-3 sm:inset-x-6 sm:top-6">
                <span className="rounded-full bg-white/85 px-3 py-1.5 font-mono text-[11.5px] font-medium tracking-[0.1em] text-ink ring-1 ring-line backdrop-blur">
                  {String(active + 1).padStart(2, '0')} / {String(connect.steps.length).padStart(2, '0')}
                </span>
                <span className="concept-tag">{ui.concept}</span>
              </div>
              <div className="pointer-events-none absolute inset-x-5 bottom-5 flex gap-1.5 sm:inset-x-6 sm:bottom-6">
                {connect.steps.map((step, index) => (
                  <span key={step.title} className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-[#cddcf0]">
                    <span
                      className="absolute inset-0 origin-left rounded-full bg-[linear-gradient(90deg,#16b9e2,#0a54ab)] transition-transform duration-700 ease-[var(--ease-out-soft)]"
                      style={{ transform: `scaleX(${index <= active ? 1 : 0})` }}
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>

          <ol ref={list} className="relative lg:col-start-1 lg:row-start-1">
            {connect.steps.map((step, index) => {
              const on = index === active
              return (
                <li
                  key={step.title}
                  aria-current={on ? 'step' : undefined}
                  className="flex min-h-[46svh] items-center py-10 lg:min-h-[64svh] lg:py-0"
                >
                  <div className={`transition-opacity duration-700 ease-[var(--ease-out-soft)] ${on ? 'opacity-100' : 'opacity-35'}`}>
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full font-mono text-[12px] font-semibold transition-colors duration-500 ${
                        on ? 'bg-[linear-gradient(135deg,#16b9e2,#0a54ab)] text-white' : 'bg-frost text-royal'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-5 font-display text-[24px] leading-tight font-semibold tracking-[-0.02em] text-ink sm:text-[28px]">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[460px] text-[16px] leading-[1.75] text-body sm:text-[17px]">{step.body}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
