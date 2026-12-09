import { useContent } from '../../data/content'
import { EcosystemMap } from '../ecosystem/EcosystemMap'

export function Ecosystem({ onNodeChange }) {
  const { ecosystem } = useContent()

  return (
    <section id="ecosystem" className="ecosystem" aria-labelledby="ecosystem-title" tabIndex={-1}>
      <div className="ecosystem-content">
        <div className="shell ecosystem-layout">
          <div className="section-heading">
            <p className="eyebrow">{ecosystem.kicker}</p>
            <h2 id="ecosystem-title">{ecosystem.title}</h2>
            <p className="lede">{ecosystem.body}</p>
            <p className="assembly-guide" aria-hidden="true">{ecosystem.scrollGuide}<span><span className="assembly-fill" /></span></p>
          </div>
          <EcosystemMap onNodeChange={onNodeChange} />
        </div>
      </div>
    </section>
  )
}
