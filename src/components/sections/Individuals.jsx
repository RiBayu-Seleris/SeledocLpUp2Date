import { useContent } from '../../data/content'
import { Icon } from '../ui/Icon'
import { SmartLink } from '../ui/SmartLink'

export function Individuals() {
  const { individuals } = useContent()

  return (
    <section id="individuals" className="individuals" aria-labelledby="individuals-title" tabIndex={-1}>
      <div className="shell individuals-layout">
        <div>
          <p className="eyebrow">{individuals.kicker}</p>
          <h2 id="individuals-title">{individuals.title}</h2>
        </div>
        <div>
          <p className="lede">{individuals.body}</p>
          <SmartLink className="button button-text" href="#experience">{individuals.cta}<Icon name="arrowUpRight" size={17} /></SmartLink>
        </div>
      </div>
    </section>
  )
}
