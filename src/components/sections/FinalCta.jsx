import { SceneRibbons } from '../../experience/SceneRibbons'
import { useContent } from '../../data/content'
import { partnershipHref } from '../../data/site.config'
import { Icon } from '../ui/Icon'
import { PartnershipLink } from '../ui/PartnershipLink'
import { SmartLink } from '../ui/SmartLink'

export function FinalCta() {
  const { final, footer } = useContent()
  const hasContact = Boolean(partnershipHref())

  return (
    <section id="contact" className="closing" aria-labelledby="final-title" tabIndex={-1}>
      <SceneRibbons />
      <div className="shell closing-layout relative">
        <div>
          <h2 id="final-title">{final.title}</h2>
          <p className="lede">{hasContact ? final.body : final.pending}</p>
          <p className="closing-note">{footer.disclaimer}</p>
        </div>
        <div className="button-row">
          <SmartLink href="#ecosystem" className="button button-primary">{final.primary}<Icon name="arrowUpRight" size={17} /></SmartLink>
          {hasContact && <PartnershipLink className="button button-secondary">{final.secondary}</PartnershipLink>}
        </div>
      </div>
    </section>
  )
}
