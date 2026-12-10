import { useContent } from '../../data/content'
import { Icon } from '../ui/Icon'
import { SmartLink } from '../ui/SmartLink'

export function FinalCta() {
  const { closing, ui } = useContent()
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="shell">
        <div className="closing-card">
          <div className="closing-copy">
            <h2 id="closing-title">{closing.title}</h2>
            <p className="lede">{closing.body}</p>
            <div className="button-row">
              <SmartLink className="button button-primary" href="#how-it-works">{ui.primary}<Icon name="arrowUpRight" size={17} /></SmartLink>
              <SmartLink className="button button-secondary" href="#partners">{ui.partner}</SmartLink>
            </div>
          </div>
          <div className="closing-orbits" aria-hidden="true"><span /><span /><span /></div>
        </div>
      </div>
    </section>
  )
}
