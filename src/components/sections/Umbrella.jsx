import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import screening from '../../assets/people/screening.webp'
import selfitLook from '../../assets/people/selfit-look.webp'
import seloraSmile from '../../assets/people/selora-smile.webp'
import { SECTION_IDS, useContent } from '../../data/content'
import { APPS, PRODUCTS } from '../../data/ecosystem'
import { useMotion } from '../../hooks/useMotion'
import { useLang } from '../../i18n/lang'
import { gsap, MOTION_OK } from '../../utils/gsap'
import { ProductLogo, SELEDOC_LOGO } from '../ui/ProductLogo'
import { SmartLink } from '../ui/SmartLink'

const PEOPLE = {
  selica: { src: screening, width: 918, height: 724, left: -692, tall: 400, hang: 0.47, drop: 52 },
  selora: { src: seloraSmile, width: 770, height: 760, left: -176, tall: 418, hang: 0.16, drop: 46 },
  selfit: { src: selfitLook, width: 667, height: 800, left: 330, tall: 436, hang: 0.18, drop: 60 },
}
const RIBS = [-1, -1 / 3, 1 / 3, 1]
const BANDS = [0.34, 0.57, 0.8]
const mix = (a, b, t) => a + (b - a) * t
const round = (n) => Math.round(n * 10) / 10

function frameFor(width) {
  if (width >= 1024) {
    const k = Math.min(Math.max(width / 1440, 0.7), 1.22)
    return { wide: true, width, k, height: 1000 * k, apex: 128 * k, reach: Math.min(width * 0.462, 800), edge: 520 * k, sag: 34 * k, lift: 74 * k }
  }
  const reach = Math.min(width * 0.47, 330)
  const k = reach / 330
  return { wide: false, width, k, height: 40 + reach * 0.9, apex: 44, reach, edge: 44 + reach * 0.66, sag: 12 + 8 * k, lift: 18 + 22 * k }
}

function ribAt(frame, f, open) {
  const reach = frame.reach * mix(0.07, 1, open)
  const edge = mix(frame.edge + frame.reach * 0.2, frame.edge, open)
  const drop = edge - frame.apex
  const cx = frame.width / 2
  const inner = 1 - Math.abs(f)
  return [
    [cx, frame.apex],
    [cx + reach * f * 0.36, frame.apex + drop * 0.03],
    [cx + reach * f * 0.88, frame.apex + drop * mix(0.34, 0.46, inner)],
    [cx + reach * f, edge + frame.sag * Math.min(1, inner * 1.5) * open],
  ]
}

function onCurve([a, b, c, d], t) {
  const s = 1 - t
  return [0, 1].map((i) => s * s * s * a[i] + 3 * s * s * t * b[i] + 3 * s * t * t * c[i] + t * t * t * d[i])
}

const at = ([x, y]) => `${round(x)} ${round(y)}`
const forward = (rib) => `C${at(rib[1])} ${at(rib[2])} ${at(rib[3])}`
const backward = (rib) => `C${at(rib[2])} ${at(rib[1])} ${at(rib[0])}`
const valley = (a, b, lift) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - lift]

function canopy(frame, open) {
  const ribs = RIBS.map((f) => ribAt(frame, f, open))
  const lift = frame.lift * 2 * mix(0.2, 1, open)
  const panels = [0, 1, 2].map((i) => {
    const left = ribs[i]
    const right = ribs[i + 1]
    return `M${at(left[0])}${forward(left)}Q${at(valley(left[3], right[3], lift))} ${at(right[3])}${backward(right)}Z`
  })
  const sheens = [0, 1, 2].map((i) => {
    const a = ribAt(frame, RIBS[i] + 0.07, open)
    const b = ribAt(frame, RIBS[i] + 0.17, open)
    const rise = lift * 0.34
    const low = [a[3][0], a[3][1] - rise * 0.7]
    const high = [b[3][0], b[3][1] - rise * 1.25]
    return `M${at(a[0])}C${at(a[1])} ${at(a[2])} ${at(low)}L${at(high)}C${at(b[2])} ${at(b[1])} ${at(b[0])}Z`
  })
  const bands = BANDS.map((t) => {
    const points = ribs.map((rib) => onCurve(rib, t))
    return points.reduce((d, point, i) => (i ? `${d}Q${at(valley(points[i - 1], point, lift * t * 0.5))} ${at(point)}` : `M${at(point)}`), '')
  })
  const hooks = APPS.map((key, i) => {
    const t = PEOPLE[key].hang
    const a = ribs[i][3]
    const b = ribs[i + 1][3]
    const c = valley(a, b, lift)
    const s = 1 - t
    return [s * s * a[0] + 2 * s * t * c[0] + t * t * b[0], s * s * a[1] + 2 * s * t * c[1] + t * t * b[1]]
  })
  const rims = [0, 1, 2].map((i) => `M${at(ribs[i][3])}Q${at(valley(ribs[i][3], ribs[i + 1][3], lift))} ${at(ribs[i + 1][3])}`)
  return { ribs: ribs.map((rib) => `M${at(rib[0])}${forward(rib)}`), panels, sheens, bands, rims, hooks }
}

export function Umbrella() {
  const { ecosystem, apps } = useContent()
  const lang = useLang()
  const scope = useRef(null)
  const scene = useRef(null)
  const [width, setWidth] = useState(1440)
  const [active, setActive] = useState(null)
  const frame = useMemo(() => frameFor(width), [width])
  const shape = useMemo(() => canopy(frame, 1), [frame])
  const { wide, k } = frame

  useLayoutEffect(() => {
    const node = scene.current
    const measure = () => setWidth(Math.round(node.clientWidth))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useMotion(
    scope,
    (mm, q) => {
      mm.add(MOTION_OK, () => {
        const state = { open: 0 }
        const groups = { ribs: q('[data-rib]'), panels: q('[data-panel]'), sheens: q('[data-sheen]'), bands: q('[data-band]'), rims: q('[data-rim]') }
        const render = () => {
          const next = canopy(frame, state.open)
          Object.entries(groups).forEach(([name, nodes]) => nodes.forEach((node, i) => node.setAttribute('d', next[name][i])))
        }
        render()
        const line = gsap.timeline({
          scrollTrigger: { trigger: scene.current, start: wide ? 'top 78%' : 'top 82%', end: wide ? 'top 4%' : 'top 30%', scrub: 0.6 },
        })
        line.to(state, { open: 1, duration: 1, ease: 'power2.out', onUpdate: render }, 0).from(q('[data-hub]'), { autoAlpha: 0, y: 24, duration: 0.3 }, 0)
        if (wide) {
          line
            .from(q('[data-person]'), { yPercent: 46, autoAlpha: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' }, 0.22)
            .from(q('[data-string]'), { scaleY: 0, duration: 0.3, stagger: 0.07, ease: 'power2.out' }, 0.64)
            .from(q('[data-tag]'), { autoAlpha: 0, y: -22, duration: 0.3, stagger: 0.07, ease: 'power2.out' }, 0.7)
        }
        gsap.from(q('[data-row]'), { autoAlpha: 0, y: 22, stagger: 0.1, scrollTrigger: { trigger: q('[data-rows]')[0], start: 'top 88%', once: true } })
      })
    },
    [lang, frame],
  )

  const bind = (key) => ({
    onMouseEnter: () => setActive(key),
    onMouseLeave: () => setActive(null),
    onFocus: () => setActive(key),
    onBlur: () => setActive(null),
  })
  const cx = width / 2

  return (
    <section id={SECTION_IDS.ecosystem} ref={scope} aria-labelledby="ecosystem-title" className="umbrella">
      <div className="shell umbrella-head">
        <h2 id="ecosystem-title" className="title">
          {ecosystem.title}
        </h2>
        <p className="lede">{ecosystem.body}</p>
      </div>

      <div ref={scene} className="umbrella-scene" data-active={active ?? undefined} style={{ height: frame.height }}>
        <svg width={width} height={frame.height} viewBox={`0 0 ${width} ${frame.height}`} role="img" aria-label={ecosystem.sceneLabel} className="umbrella-canopy">
          <defs>
            {APPS.map((key) => (
              <linearGradient key={key} id={`canopy-${key}`} gradientUnits="userSpaceOnUse" x1={cx} y1={frame.apex} x2={cx} y2={frame.edge + frame.sag}>
                <stop offset="0" stopColor="#ffffff" stopOpacity="0.96" />
                <stop offset="0.36" stopColor={PRODUCTS[key].tint} stopOpacity="0.42" />
                <stop offset="1" stopColor={PRODUCTS[key].tint} stopOpacity="0.86" />
              </linearGradient>
            ))}
            <linearGradient id="canopy-sheen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="0.55" stopColor="#ffffff" stopOpacity="0.62" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <path d={`M${cx} ${frame.apex}V${frame.apex - (wide ? 26 * k : 14)}`} stroke="#7fb3e4" strokeWidth={wide ? 5 : 3} strokeLinecap="round" />
          {APPS.map((key, i) => (
            <g key={key} data-canopy={key} className="umbrella-panel">
              <path data-panel d={shape.panels[i]} fill={`url(#canopy-${key})`} />
              <path data-sheen d={shape.sheens[i]} fill="url(#canopy-sheen)" />
            </g>
          ))}
          <g fill="none" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1.1">
            {shape.bands.map((d, i) => (
              <path key={i} data-band d={d} />
            ))}
          </g>
          <g fill="none" stroke="#ffffff" strokeWidth={wide ? 4 : 2.5} strokeLinecap="round">
            {shape.rims.map((d, i) => (
              <path key={i} data-rim d={d} />
            ))}
          </g>
          <g fill="none" stroke="#8fbfea" strokeWidth={wide ? 2.4 : 1.6} strokeLinecap="round">
            {shape.ribs.map((d, i) => (
              <path key={i} data-rib d={d} />
            ))}
          </g>
        </svg>

        <div className="umbrella-hub" style={{ top: frame.apex - (wide ? 26 * k : 14) }}>
          <div data-hub className="umbrella-logo">
            <img src={SELEDOC_LOGO.src} alt="SELEDOC" width={SELEDOC_LOGO.width} height={SELEDOC_LOGO.height} decoding="async" />
          </div>
        </div>

        {wide &&
          APPS.map((key, i) => {
            const person = PEOPLE[key]
            const [hookX, hookY] = shape.hooks[i]
            const drop = person.drop * k
            return (
              <div key={key} data-app={key} className="umbrella-app" {...bind(key)}>
                <div className="umbrella-person" style={{ left: cx + person.left * k, height: person.tall * k, aspectRatio: `${person.width} / ${person.height}` }}>
                  <img data-person src={person.src} alt={apps[key].personAlt} width={person.width} height={person.height} loading="lazy" decoding="async" />
                </div>
                <span data-string aria-hidden="true" className="umbrella-string" style={{ left: hookX, top: hookY, height: drop }} />
                <div className="umbrella-tag" style={{ left: hookX, top: hookY + drop }}>
                  <div data-tag>
                    <SmartLink href={`#app-${key}`} aria-label={`${ecosystem.open}: ${PRODUCTS[key].name}`} className="umbrella-tag-link">
                      <ProductLogo product={key} size={25} alt="" />
                    </SmartLink>
                  </div>
                </div>
              </div>
            )
          })}
      </div>

      <div className="umbrella-ground">
        <ul data-rows className="shell umbrella-rows">
          {APPS.map((key) => (
            <li key={key} data-row>
              <SmartLink href={`#app-${key}`} className="umbrella-row" style={{ '--tone': PRODUCTS[key].color }} {...bind(key)}>
                {!wide && (
                  <span className="umbrella-face" style={{ background: PRODUCTS[key].tint }}>
                    <img src={PEOPLE[key].src} alt="" loading="lazy" decoding="async" data-face={key} />
                  </span>
                )}
                <span className="umbrella-row-text">
                  {!wide && <ProductLogo product={key} size={24} />}
                  <span className="umbrella-row-title">{apps[key].positioning}</span>
                  {wide && <span className="umbrella-row-open">{ecosystem.open}</span>}
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
