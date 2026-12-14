import { Fragment, useRef } from 'react'
import { useContent } from '../../data/content'
import { useMotion } from '../../hooks/useMotion'
import { useReveal } from '../../hooks/useReveal'
import { useLang } from '../../i18n/lang'
import { gsap, MOTION_OK } from '../../utils/gsap'
import { WaveField } from '../ornaments/WaveField'
import { ProductLogo } from '../ui/ProductLogo'
import { SmartLink } from '../ui/SmartLink'

const PRODUCTS = ['selfit', 'selica', 'selora']

function Words({ text }) {
  return text.split(/(\s+)/).map((piece, index) => (/^\s+$/.test(piece) || !piece ? piece : <span key={index} data-word>{piece}</span>))
}

export function Statement() {
  const scope = useRef(null)
  const { statement } = useContent()
  const lang = useLang()
  useReveal(scope)

  useMotion(
    scope,
    (media, select) => {
      media.add(MOTION_OK, () => {
        gsap.fromTo(
          select('[data-word]'),
          { opacity: 0.16 },
          { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: select('.statement-text')[0], start: 'top 82%', end: 'bottom 52%', scrub: true } },
        )
      })
    },
    [lang],
  )

  return (
    <section ref={scope} aria-labelledby="statement-title" className="statement">
      <WaveField className="statement-waves" />
      <div className="shell">
        <h2 id="statement-title" key={lang} className="statement-text">
          {statement.text.map((part, index) =>
            index % 2 ? (
              <strong key={index} className="accent">
                <Words text={part} />
              </strong>
            ) : (
              <Fragment key={index}>
                <Words text={part} />
              </Fragment>
            ),
          )}
        </h2>
        <ul className="statement-logos">
          {PRODUCTS.map((app, index) => (
            <li key={app} data-reveal={index}>
              <SmartLink href={`#app-${app}`} className="statement-logo">
                <ProductLogo product={app} size={26} />
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
