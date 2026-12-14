import { Fragment } from 'react'
import { Icon } from './Icon'

export function AccentText({ parts }) {
  return parts.map((part, index) =>
    index % 2 ? <strong key={index} className="accent">{part}</strong> : <Fragment key={index}>{part}</Fragment>,
  )
}

export function FeatureList({ items, icons, className = '' }) {
  return (
    <ul className={`feature-list ${className}`}>
      {items.map((item, index) => (
        <li key={icons[index]} data-reveal={index}>
          <span className="feature-icon"><Icon name={icons[index]} size={28} strokeWidth={2} /></span>
          <div>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
