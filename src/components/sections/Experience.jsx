import wave from '../../assets/visuals/blue-wave.webp'
import consultation from '../../assets/visuals/telemedicine.webp'
import { useContent } from '../../data/content'
import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../../experience/motion'
import { Icon } from '../ui/Icon'

export function Experience() {
  const { experience, ui } = useContent()
  const scene = useRef(null)

  useLayoutEffect(() => {
    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const figure = scene.current.querySelector('.consultation-visual')
      gsap.timeline({
        scrollTrigger: { trigger: scene.current, start: 'top 94%', end: 'center 54%', scrub: true },
      })
        .fromTo(figure, { rotateY: -9, y: 22 }, { rotateY: 0, y: 0, ease: 'none' }, 0)
        .fromTo(figure, { '--light-scan': '-32%' }, { '--light-scan': '122%', ease: 'none' }, 0)
    })
    return () => motion.revert()
  }, [])

  return (
    <section ref={scene} id="experience" className="experience section-space" aria-labelledby="experience-title" tabIndex={-1}>
      <div id="connect" className="shell experience-layout" tabIndex={-1}>
        <div>
          <p className="eyebrow"><Icon name="video" size={18} />{experience.kicker}</p>
          <h2 id="experience-title">{experience.title}</h2>
          <p className="lede">{experience.body}</p>
          <div className="experience-status">
            <p className="status"><span className="status-dot" />{ui.inDevelopment}</p>
            <p>{experience.pending}</p>
          </div>
        </div>
        <figure className="consultation-visual">
          <img src={consultation} width="445" height="180" alt={experience.alt} loading="lazy" decoding="async" />
          <figcaption>{ui.concept}</figcaption>
          <img className="experience-wave" src={wave} width="332" height="101" alt="" loading="lazy" />
        </figure>
      </div>
    </section>
  )
}
