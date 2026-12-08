import { useRef } from 'react'
import { SECTION_IDS, useContent } from '../../data/content'
import { useReveal } from '../animations/useReveal'
import { CareRings } from '../ecosystem/CareRings'
import { Icon } from '../ui/Icon'
import { SmartLink } from '../ui/SmartLink'

const POINT_ICONS = ['orbit', 'video', 'compass']

export function Individuals() {
  const { individuals } = useContent()
  const scope = useRef(null)
  useReveal(scope)

  return (
    <section
      id={SECTION_IDS.individuals}
      ref={scope}
      aria-labelledby="individuals-title"
      className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-36"
    >
      <div className="shell grid items-center gap-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
        <div>
          <p data-reveal className="kicker">
            {individuals.kicker}
          </p>
          <h2 id="individuals-title" data-reveal className="display-2 mt-5 max-w-[560px] text-ink">
            {individuals.title}
          </h2>
          <p data-reveal className="mt-5 max-w-[560px] text-[16px] leading-[1.75] text-body sm:text-[17px]">
            {individuals.body}
          </p>

          <ol data-reveal-group className="mt-9 grid gap-3">
            {individuals.points.map((point, index) => (
              <li
                data-reveal
                key={point.title}
                className="group flex gap-4 rounded-[18px] border border-line bg-ice/60 p-4.5 transition-colors duration-300 hover:border-[#bcd3f0] hover:bg-white"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-white text-royal ring-1 ring-line transition-colors duration-300 group-hover:bg-[linear-gradient(135deg,#16b9e2,#0a54ab)] group-hover:text-white group-hover:ring-transparent">
                  <Icon name={POINT_ICONS[index]} size={19} />
                </span>
                <span>
                  <span className="block text-[16px] font-semibold text-ink">{point.title}</span>
                  <span className="mt-1 block text-[15px] leading-[1.6] text-body">{point.body}</span>
                </span>
              </li>
            ))}
          </ol>

          <div data-reveal className="mt-9">
            <SmartLink href={`#${SECTION_IDS.experience}`} className="btn btn-primary w-full sm:w-auto">
              {individuals.cta}
              <Icon name="arrowRight" size={18} className="btn-arrow" />
            </SmartLink>
          </div>
        </div>

        <div data-reveal>
          <CareRings you={individuals.you} rings={individuals.rings} />
        </div>
      </div>
    </section>
  )
}
