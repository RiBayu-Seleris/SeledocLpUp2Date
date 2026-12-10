import { useLayoutEffect, useRef } from 'react'
import { SECTION_IDS, useContent } from '../../data/content'
import { gsap, MOTION_OK } from '../../utils/gsap'
import { useReveal } from '../animations/useReveal'
import { ConsultDevice } from '../ecosystem/ConsultDevice'
import { Icon } from '../ui/Icon'

const PILLAR_ICONS = ['pulse', 'video', 'network']

export function Experience() {
  const { experience, ui } = useContent()
  const scope = useRef(null)
  useReveal(scope)

  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(root)
      gsap.fromTo(
        q('[data-device]'),
        { rotateX: 16, rotateY: -14, rotateZ: 2, scale: 0.9, transformOrigin: '50% 60%' },
        {
          rotateX: 0,
          rotateY: 0,
          rotateZ: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: q('[data-device-stage]')[0], start: 'top 92%', end: 'center 52%', scrub: 0.8 },
        },
      )
      q('[data-chip]').forEach((chip, index) => {
        gsap.fromTo(
          chip,
          { y: index ? 16 : 14 },
          {
            y: index ? -16 : -12,
            ease: 'none',
            scrollTrigger: { trigger: q('[data-device-stage]')[0], start: 'top bottom', end: 'bottom top', scrub: 1 },
          },
        )
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section
      id={SECTION_IDS.experience}
      ref={scope}
      aria-labelledby="experience-title"
      className="relative overflow-hidden bg-ice py-24 sm:py-28 lg:py-36"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-[10%] left-[-10%] h-[70%] w-[65%] rounded-full bg-[radial-gradient(closest-side,rgba(22,185,226,0.16),rgba(22,185,226,0))]" />
        <div className="absolute right-[-12%] bottom-[-10%] h-[60%] w-[50%] rounded-full bg-[radial-gradient(closest-side,rgba(10,84,171,0.1),rgba(10,84,171,0))]" />
      </div>

      <div className="shell relative grid items-center gap-14 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-16">
        <div data-device-stage className="relative [perspective:1600px]">
          <div data-device className="relative will-change-transform [transform-style:preserve-3d]">
            <ConsultDevice copy={experience} conceptLabel={ui.concept} />
          </div>
          <div data-chip className="absolute -top-11 right-8 hidden sm:block lg:right-12">
            <div className="glass flex items-center gap-2.5 rounded-full py-2 pr-4 pl-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[linear-gradient(135deg,#16b9e2,#0a54ab)] text-white">
                <Icon name="pulse" size={16} strokeWidth={2} />
              </span>
              <span className="text-[13px] font-semibold text-ink">{experience.pillars[0].title}</span>
            </div>
          </div>
          <div data-chip className="absolute top-[46%] -left-3 hidden sm:block lg:-left-7">
            <div className="glass flex items-center gap-2.5 rounded-full py-2 pr-4 pl-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-royal ring-1 ring-line">
                <Icon name="video" size={16} strokeWidth={2} />
              </span>
              <span className="text-[13px] font-semibold text-ink">{experience.pillars[1].title}</span>
            </div>
          </div>
        </div>

        <div>
          <p data-reveal className="kicker">
            {experience.kicker}
          </p>
          <h2 id="experience-title" data-reveal className="display-2 mt-5 text-ink">
            {experience.title}
          </h2>
          <p data-reveal className="mt-5 text-[16px] leading-[1.75] text-body sm:text-[17px]">
            {experience.body}
          </p>

          <ul data-reveal-group className="mt-9 divide-y divide-line border-y border-line">
            {experience.pillars.map((pillar, index) => (
              <li data-reveal key={pillar.title} className="flex gap-4 py-4.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-white text-royal ring-1 ring-line">
                  <Icon name={PILLAR_ICONS[index]} size={19} />
                </span>
                <span>
                  <span className="block text-[16px] font-semibold text-ink">{pillar.title}</span>
                  <span className="mt-1 block text-[15px] leading-[1.6] text-body">{pillar.body}</span>
                </span>
              </li>
            ))}
          </ul>

          <div data-reveal className="mt-7 flex gap-3.5 rounded-[18px] border border-[#f3dfb8] bg-[#fffaf1] p-4.5">
            <span className="relative mt-1.5 flex h-2.5 w-2.5 shrink-0">
              <span className="status-ping absolute inset-0 rounded-full bg-[#f2a93b]" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-[#f2a93b]" />
            </span>
            <span>
              <span className="block text-[14.5px] font-semibold text-ink">{experience.statusTitle}</span>
              <span className="mt-1 block text-[14px] leading-[1.6] text-body">{experience.statusBody}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
