import { useRef } from 'react'
import teamSmall from '../../assets/photos/collaboration-640.webp'
import team from '../../assets/photos/collaboration-1050.webp'
import { SECTION_IDS, useContent } from '../../data/content'
import { APPS, PRODUCTS } from '../../data/ecosystem'
import { useMotion } from '../../hooks/useMotion'
import { useLang } from '../../i18n/lang'
import { gsap, MOTION_OK } from '../../utils/gsap'
import { DotWave } from '../ornaments/DotWave'
import { Molecule } from '../ornaments/Molecule'
import { Contours } from '../ornaments/Shapes'
import { PartnershipLink } from '../ui/PartnershipLink'

const TRACKS = [
  { r: 40, turn: 'orbit-a', from: '215deg' },
  { r: 68, turn: 'orbit-b', from: '78deg' },
  { r: 96, turn: 'orbit-c', from: '-34deg' },
]

function Orbits() {
  return (
    <div aria-hidden="true" className="tile-orbits">
      {TRACKS.map(({ r, turn, from }, i) => (
        <span key={r} className={`orbit ${turn}`} style={{ width: r * 2, height: r * 2, '--from': from }}>
          <i style={{ background: PRODUCTS[APPS[i]].color }} />
        </span>
      ))}
    </div>
  )
}

const ART = [
  <Orbits key="orbits" />,
  <DotWave key="dots" className="tile-dots" color="#4f93d4" />,
  <Contours key="waves" className="tile-waves" color="#8fd6f2" opacity={0.7} />,
  <Molecule key="molecule" className="tile-molecule" />,
]
const NAMES = ['eco', 'inno', 'vision', 'open']

export function Business() {
  const { business } = useContent()
  const lang = useLang()
  const scope = useRef(null)

  useMotion(
    scope,
    (mm, q) => {
      mm.add(MOTION_OK, () => {
        const photo = q('[data-team]')[0]
        const wipe = { p: 0 }
        const apply = () => {
          photo.style.clipPath = wipe.p >= 1 ? '' : `inset(${Math.round((1 - wipe.p) * 100)}% 0% 0% 0%)`
        }
        apply()
        gsap.to(wipe, { p: 1, duration: 1.4, ease: 'expo.inOut', onUpdate: apply, scrollTrigger: { trigger: photo, start: 'top 78%', once: true } })
        gsap.fromTo(q('[data-team-image]'), { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: photo, start: 'top bottom', end: 'bottom top', scrub: true } })
        q('[data-tile]').forEach((tile, i) => {
          gsap.from(tile, { autoAlpha: 0, scale: 0.94, y: 46, duration: 1.1, delay: (i % 2) * 0.1, scrollTrigger: { trigger: tile, start: 'top 90%', once: true } })
        })
        return () => {
          photo.style.clipPath = ''
        }
      })
    },
    [lang],
  )

  return (
    <section id={SECTION_IDS.partners} ref={scope} aria-labelledby="partners-title" className="business">
      <div className="shell business-grid">
        <div className="business-head">
          <h2 id="partners-title" className="title">
            {business.title}
          </h2>
          <p className="lede">{business.body}</p>
          <PartnershipLink className="btn btn-primary">{business.cta}</PartnershipLink>
        </div>
        <div data-team className="business-photo">
          <img
            data-team-image
            src={team}
            srcSet={`${teamSmall} 640w, ${team} 1050w`}
            sizes="(min-width: 1024px) 60vw, 130vw"
            alt={business.photoAlt}
            width={1050}
            height={700}
            loading="lazy"
            decoding="async"
          />
        </div>
        {business.tiles.map((tile, index) => (
          <article key={tile.title} data-tile className={`tile tile-${NAMES[index]}`}>
            {ART[index]}
            <div className="tile-copy">
              <h3>{tile.title}</h3>
              <p>{tile.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
