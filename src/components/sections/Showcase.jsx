import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import phones from '../../assets/apps/selica-phones.webp'
import stand from '../../assets/apps/selica-scene.webp'
import dashboard from '../../assets/apps/selora-dashboard.webp'
import report from '../../assets/apps/selfit-report.webp'
import ring from '../../assets/apps/selfit-ring.webp'
import scan from '../../assets/apps/selfit-scan.webp'
import selfitFront from '../../assets/people/selfit-front.webp'
import seloraFront from '../../assets/people/selora-front.webp'
import { SECTION_IDS, useContent } from '../../data/content'
import { APPS, PRODUCTS } from '../../data/ecosystem'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useMotion } from '../../hooks/useMotion'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { useLang } from '../../i18n/lang'
import { gsap, NARROW, ScrollTrigger, STAGED } from '../../utils/gsap'
import { registerAnchor } from '../../utils/layout'
import { Icon } from '../ui/Icon'
import { ProductLogo } from '../ui/ProductLogo'

function Copy({ app, copy, ui }) {
  return (
    <div className="sheet-copy">
      <ProductLogo product={app} size={40} />
      <h3>{copy.positioning}</h3>
      <p>{copy.text}</p>
      <a href={PRODUCTS[app].url} target="_blank" rel="noopener noreferrer" className="link">
        {copy.visit}
        <Icon name="arrowUpRight" size={16} />
        <span className="sr-only">{ui.opensNewTab}</span>
      </a>
    </div>
  )
}

function Arcs() {
  return (
    <svg viewBox="0 0 800 800" fill="none" aria-hidden="true" className="selica-arcs">
      {[150, 230, 310, 390].map((r, i) => (
        <circle key={r} cx="400" cy="400" r={r} stroke="#12a386" strokeOpacity={0.34 - i * 0.06} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      ))}
      <path d="M96 428h206l22-58 34 124 32-92 18 26h296" stroke="#12a386" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" data-pulse />
    </svg>
  )
}

function Layer({ src, alt = '', width, height, className, shift }) {
  return (
    <div className={`layer ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" data-shift={shift} />
    </div>
  )
}

const SCENES = {
  selica: (copy) => (
    <>
      <Arcs />
      <Layer src={stand} alt={copy.sceneAlt} width={900} height={675} className="selica-stand petal" />
      <Layer src={phones} alt={copy.screenAlt} width={1200} height={923} className="selica-phones" shift="6" />
    </>
  ),
  selora: (copy) => (
    <>
      <span aria-hidden="true" className="selora-halo" />
      <Layer src={seloraFront} alt={copy.sceneAlt} width={1138} height={1100} className="selora-woman" shift="-4" />
      <Layer src={dashboard} alt={copy.screenAlt} width={1200} height={800} className="selora-laptop" shift="12" />
    </>
  ),
  selfit: (copy) => (
    <>
      <span aria-hidden="true" className="selfit-ring" style={{ backgroundImage: `url(${ring})` }} />
      <Layer src={scan} width={255} height={499} className="selfit-scan" shift="-22" />
      <Layer src={selfitFront} alt={copy.sceneAlt} width={1000} height={1000} className="selfit-woman" shift="4" />
      <Layer src={report} alt={copy.screenAlt} width={406} height={811} className="selfit-report" shift="20" />
    </>
  ),
}

export function Showcase() {
  const { showcase, apps, ui } = useContent()
  const lang = useLang()
  const staged = useMediaQuery(STAGED)
  const { scrollTo } = useSmoothScroll()
  const scope = useRef(null)
  const view = useRef(null)
  const track = useRef(null)
  const [active, setActive] = useState(-1)

  const sheets = () => Array.from(track.current?.querySelectorAll('[data-sheet]') ?? [])
  const travel = () => Math.max(0, track.current.scrollWidth - window.innerWidth)
  const sheetTop = (index) => {
    const sheet = sheets()[index]
    const start = scope.current.getBoundingClientRect().top + window.scrollY
    return start + Math.min(travel(), Math.max(0, sheet.offsetLeft - window.innerWidth * 0.07))
  }

  useLayoutEffect(() => {
    const section = scope.current
    if (!staged) {
      section.style.removeProperty('--travel')
      return
    }
    const fit = () => section.style.setProperty('--travel', `${travel()}px`)
    fit()
    ScrollTrigger.addEventListener('refreshInit', fit)
    return () => ScrollTrigger.removeEventListener('refreshInit', fit)
  }, [staged, lang])

  useMotion(
    scope,
    (mm, q, root) => {
      mm.add(STAGED, () => {
        const pages = sheets()
        const slide = gsap.to(track.current, {
          x: () => -travel(),
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate(self) {
              root.style.setProperty('--progress', self.progress.toFixed(4))
              const edge = self.progress * travel() + window.innerWidth * 0.5
              const index = pages.reduce((found, page, i) => (page.offsetLeft <= edge ? i : found), -1)
              setActive((current) => (current === index ? current : index))
            },
          },
        })
        pages.forEach((page) => {
          page.querySelectorAll('[data-shift]').forEach((node) => {
            const amount = Number(node.dataset.shift)
            gsap.fromTo(
              node,
              { xPercent: amount },
              { xPercent: -amount, ease: 'none', scrollTrigger: { trigger: page, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true } },
            )
          })
        })
        const pulse = q('[data-pulse]')[0]
        const length = pulse.getTotalLength()
        const pen = { at: 0 }
        const draw = () => {
          pulse.style.strokeDashoffset = (length - pen.at).toFixed(2)
        }
        pulse.style.strokeDasharray = `${length} ${length}`
        draw()
        gsap.to(pen, { at: length, ease: 'none', onUpdate: draw, scrollTrigger: { trigger: pages[0], containerAnimation: slide, start: 'left 70%', end: 'left 0%', scrub: true } })
        return () => {
          pulse.style.strokeDasharray = ''
          pulse.style.strokeDashoffset = ''
        }
      })
      mm.add(NARROW, () => {
        sheets().forEach((page) => {
          const shot = page.querySelector('.sheet-scene')
          gsap.from(shot, { y: 60, autoAlpha: 0, duration: 1.1, scrollTrigger: { trigger: shot, start: 'top 84%', once: true } })
        })
      })
    },
    [lang],
  )

  useEffect(() => {
    if (!staged) return
    const releases = APPS.map((key, index) => registerAnchor(`app-${key}`, () => sheetTop(index)))
    return () => releases.forEach((release) => release())
  }, [staged])

  const show = (index) => scrollTo(sheetTop(Math.min(APPS.length - 1, Math.max(0, index))), { duration: 1.1 })

  const onFocus = (event) => {
    if (!staged) return
    view.current.scrollLeft = 0
    const index = sheets().findIndex((sheet) => sheet.contains(event.target))
    if (index >= 0 && index !== active && event.target.matches(':focus-visible')) show(index)
  }

  return (
    <section id={SECTION_IDS.intelligence} ref={scope} aria-labelledby="showcase-title" data-staged={staged || undefined} data-anchor-offset={staged ? 0 : undefined} className="showcase">
      <div ref={view} className="showcase-view">
        <div ref={track} className="showcase-track" onFocus={onFocus}>
          <header className="showcase-intro">
            <h2 id="showcase-title" className="title">
              {showcase.title}
            </h2>
            <p className="lede">{showcase.body}</p>
          </header>
          {APPS.map((key) => (
            <article key={key} id={`app-${key}`} data-sheet data-anchor-offset="60" className={`sheet sheet-${key}`}>
              <div className="sheet-scene">{SCENES[key](apps[key])}</div>
              <Copy app={key} copy={apps[key]} ui={ui} />
            </article>
          ))}
        </div>

        {staged && (
          <div role="group" aria-label={showcase.progress} className="showcase-bar">
            <button type="button" onClick={() => show(active - 1)} disabled={active <= 0} aria-label={showcase.previous} className="showcase-arrow">
              <Icon name="arrowLeft" size={18} />
            </button>
            <ul>
              {APPS.map((key, index) => (
                <li key={key}>
                  <button type="button" onClick={() => show(index)} aria-current={active === index ? 'true' : undefined} className="showcase-name">
                    {PRODUCTS[key].name}
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => show(active + 1)} disabled={active >= APPS.length - 1} aria-label={showcase.next} className="showcase-arrow">
              <Icon name="arrowRight" size={18} />
            </button>
            <span aria-hidden="true" className="showcase-progress" />
          </div>
        )}
      </div>
    </section>
  )
}
