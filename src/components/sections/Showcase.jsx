import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import selicaLeft from '../../assets/design/showcase/selica-kiri.webp'
import selicaCenter from '../../assets/design/showcase/selica-tengah.webp'
import selicaRight from '../../assets/design/showcase/selica-kanan.webp'
import seloraLeft from '../../assets/design/showcase/selora-kiri.webp'
import seloraCenter from '../../assets/design/showcase/selora-tengah.webp'
import seloraRight from '../../assets/design/showcase/selora-kanan.webp'
import selfitLeft from '../../assets/design/showcase/selfit-kiri.webp'
import selfitCenter from '../../assets/design/showcase/selfit-tengah.webp'
import selfitRight from '../../assets/design/showcase/selfit-kanan.webp'
import { SECTION_IDS, useContent } from '../../data/content'
import { APPS, PRODUCTS } from '../../data/ecosystem'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useMotion } from '../../hooks/useMotion'
import { useReveal } from '../../hooks/useReveal'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { ScrollTrigger, STAGED, STAGED_COMPACT } from '../../utils/gsap'
import { registerAnchor } from '../../utils/layout'
import { Icon } from '../ui/Icon'
import { ProductLogo } from '../ui/ProductLogo'
import { AccentText } from '../ui/SectionText'
import { SmartLink } from '../ui/SmartLink'

const SCENES = {
  selica: { height: 922, layers: [selicaLeft, selicaRight, selicaCenter] },
  selora: { height: 911, layers: [seloraLeft, seloraRight, seloraCenter] },
  selfit: { height: 911, layers: [selfitLeft, selfitRight, selfitCenter] },
}

function appFromHash() {
  return APPS.find((app) => window.location.hash === `#app-${app}`)
}

function ProductPhones({ app, label }) {
  const reduce = useReducedMotion()
  const { layers, height } = SCENES[app]

  return (
    <div className="showcase-art" role="img" aria-label={label}>
      <div className="showcase-float">
        <AnimatePresence initial={false}>
          <m.div
            key={app}
            className="showcase-phones"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.32 }}
          >
            {layers.map((layer, index) => (
              <m.img
                key={layer}
                src={layer}
                alt=""
                width="1500"
                height={height}
                loading="lazy"
                decoding="async"
                initial={reduce ? false : { x: [-22, 22, 0][index], y: 10 }}
                animate={{ x: 0, y: 0 }}
                transition={{ duration: reduce ? 0 : 0.48, delay: reduce ? 0 : index * 0.035 }}
              />
            ))}
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export function Showcase() {
  const scope = useRef(null)
  const tabs = useRef([])
  const { showcase, apps } = useContent()
  const [app, setApp] = useState(() => appFromHash() ?? APPS[0])
  const selected = APPS.indexOf(app)
  const wide = useMediaQuery(STAGED)
  const compact = useMediaQuery(STAGED_COMPACT)
  const staged = wide || compact
  const pin = useRef(null)
  const steering = useRef(false)
  const release = useRef(0)
  const { scrollTo } = useSmoothScroll()
  useReveal(scope)

  const stepTop = (index) => {
    const trigger = pin.current
    if (trigger) return trigger.start + (trigger.end - trigger.start) * ((index + 0.5) / APPS.length)
    const root = scope.current
    const travel = root.offsetHeight - window.innerHeight
    return root.getBoundingClientRect().top + window.scrollY + travel * ((index + 0.5) / APPS.length)
  }

  useMotion(scope, (media, select, root) => {
    const track = (range) => {
      const [bar] = select('.showcase-progress i')
      pin.current = ScrollTrigger.create({
        ...range,
        onUpdate(self) {
          bar?.style.setProperty('--fill', String((1 + self.progress * (APPS.length - 1)) / APPS.length))
          if (steering.current) return
          const next = APPS[Math.min(APPS.length - 1, Math.floor(self.progress * APPS.length))]
          setApp((current) => (current === next ? current : next))
        },
      })
      return () => {
        pin.current = null
        bar?.style.removeProperty('--fill')
      }
    }
    media.add(STAGED, () => track({ trigger: root, start: 'top top', end: 'bottom bottom' }))
    media.add(STAGED_COMPACT, () => track({ trigger: select('.showcase-pin')[0], start: 'top top', endTrigger: root, end: 'bottom bottom' }))
  })

  useLayoutEffect(() => {
    if (!staged) return
    const releases = APPS.map((key, index) => registerAnchor(`app-${key}`, () => stepTop(index)))
    return () => releases.forEach((release) => release())
  }, [staged])

  useEffect(() => {
    const update = () => {
      const next = appFromHash()
      if (next) setApp(next)
    }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  const choose = (next) => {
    setApp(next)
    if (appFromHash()) history.replaceState(history.state, '', `#app-${next}`)
    if (!staged) return
    const unlock = () => {
      clearTimeout(release.current)
      steering.current = false
    }
    steering.current = true
    clearTimeout(release.current)
    release.current = setTimeout(unlock, 1200)
    scrollTo(stepTop(APPS.indexOf(next)), { duration: 0.9, onComplete: unlock })
  }

  const onKey = (event) => {
    let next
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        next = (selected + 1) % APPS.length
        break
      case 'ArrowUp':
      case 'ArrowLeft':
        next = (selected + APPS.length - 1) % APPS.length
        break
      case 'Home':
        next = 0
        break
      case 'End':
        next = APPS.length - 1
        break
      default:
        return
    }
    event.preventDefault()
    choose(APPS[next])
    tabs.current[next]?.focus()
  }

  return (
    <section ref={scope} id={SECTION_IDS.intelligence} aria-labelledby="showcase-title" className="showcase" data-app={app} data-staged={wide ? 'wide' : compact ? 'compact' : undefined} data-ambient>
      {APPS.map((key) => <span key={key} id={`app-${key}`} className="showcase-anchor" tabIndex={-1} />)}
      <div className="showcase-shell shell">
        <div data-reveal="0">
          <p className="section-kicker">{showcase.eyebrow}</p>
          <h2 id="showcase-title" className="title"><AccentText parts={showcase.title} /></h2>
        </div>
        <span className="showcase-pin" aria-hidden="true" />
        <div className="showcase-stage">
          <div className="showcase-layout">
            <div className="product-tabs" role="tablist" aria-label={showcase.progress} onKeyDown={onKey}>
              {APPS.map((key, index) => (
                <button
                  key={key}
                  ref={(node) => { tabs.current[index] = node }}
                  type="button"
                  role="tab"
                  id={`tab-${key}`}
                  aria-selected={app === key}
                  aria-controls={`panel-${key}`}
                  tabIndex={app === key ? 0 : -1}
                  onClick={() => choose(key)}
                >
                  {PRODUCTS[key].name}
                </button>
              ))}
            </div>
            <div className="product-panels">
              {APPS.map((key) => (
                <div
                  key={key}
                  role="tabpanel"
                  id={`panel-${key}`}
                  aria-labelledby={`tab-${key}`}
                  aria-hidden={app !== key}
                  inert={app !== key}
                  className="product-panel"
                >
                  <ProductLogo product={key} size={34} />
                  <h3>{apps[key].positioning}</h3>
                  <p className="lede">{apps[key].text}</p>
                  <SmartLink className="product-link" href={PRODUCTS[key].url}>
                    {apps[key].visit}<Icon name="arrowUpRight" size={18} />
                  </SmartLink>
                </div>
              ))}
            </div>
            <ProductPhones app={app} label={apps[app].screenAlt} />
          </div>
          <div className="showcase-progress" aria-hidden="true">
            <i style={{ '--progress': (selected + 1) / APPS.length }} />
          </div>
        </div>
      </div>
    </section>
  )
}
