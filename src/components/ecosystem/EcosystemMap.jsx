import { AnimatePresence, m } from 'framer-motion'
import { useState } from 'react'
import { useContent } from '../../data/content'
import { useReducedMotion } from '../../experience/motion'
import { PRODUCTS } from '../../data/ecosystem'
import { BrandMark } from '../ui/BrandMark'
import { Icon } from '../ui/Icon'
import { SmartLink } from '../ui/SmartLink'

// The fallback keeps the shared trunk of the supplied ecosystem.svg.
const BRANCHES = [
  'M600 0 V17 Q600 36 581 36 H219 Q200 36 200 55 V78',
  'M600 0 V78',
  'M600 0 V17 Q600 36 619 36 H981 Q1000 36 1000 55 V78',
]

export function EcosystemMap({ onNodeChange }) {
  const { ecosystem, products } = useContent()
  const reduced = useReducedMotion()
  const [selected, setSelected] = useState(0)
  const [hovered, setHovered] = useState(null)
  const [focused, setFocused] = useState(null)
  const emphasized = hovered ?? focused ?? selected
  const product = PRODUCTS[selected]

  function highlight(index, update) {
    update(index)
    onNodeChange(index ?? (update === setHovered ? focused : hovered) ?? selected)
  }

  return (
    <div className="ecosystem-map">
      <div className="ecosystem-scene" data-world-slot="ecosystem">
        <div className="ecosystem-parent">
          <span className="eyebrow">{ecosystem.parent}</span>
          <BrandMark />
          <span className="ecosystem-parent-role">{ecosystem.role}</span>
        </div>
        <svg className="ecosystem-branches" viewBox="0 0 1200 78" preserveAspectRatio="none" aria-hidden="true">
          {PRODUCTS.map(({ id }, index) => (
            <path key={id} d={BRANCHES[index]} data-product={id} data-active={emphasized === index || undefined} />
          ))}
        </svg>
      </div>

      <ul className="ecosystem-children" aria-label={ecosystem.apps}>
        {PRODUCTS.map(({ id, name }, index) => (
          <li key={id} data-product={id} data-active={emphasized === index || undefined}>
            <m.button
              className="ecosystem-node"
              type="button"
              aria-pressed={selected === index}
              aria-controls="ecosystem-detail"
              whileTap={{ scale: 0.98 }}
              onPointerEnter={(event) => { if (event.pointerType === 'mouse') highlight(index, setHovered) }}
              onPointerLeave={() => highlight(null, setHovered)}
              onFocus={() => highlight(index, setFocused)}
              onBlur={() => highlight(null, setFocused)}
              onClick={() => {
                setSelected(index)
                onNodeChange(index)
              }}
            >
              <span className="node-dot" />
              <span><strong>{name}</strong><span className="node-role">{products[id].positioning}</span></span>
              <Icon name="chevronDown" size={15} />
            </m.button>
          </li>
        ))}
      </ul>

      <div className="ecosystem-detail" id="ecosystem-detail">
        <div aria-live="polite">
          <AnimatePresence initial={false} mode="popLayout">
            <m.p key={product.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduced ? 0 : 0.2 }}>
              <strong>{product.name}</strong> {products[product.id].intro}
            </m.p>
          </AnimatePresence>
        </div>
        <SmartLink href={`#app-${product.id}`} className="button button-text">
          {ecosystem.explore} {product.name}<Icon name="arrowDown" size={16} />
        </SmartLink>
      </div>
    </div>
  )
}
