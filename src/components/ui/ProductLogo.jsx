import seledocLogo from '../../assets/brand/seledoc-logo.webp'
import { PRODUCTS } from '../../data/ecosystem'

export const SELEDOC_LOGO = { src: seledocLogo, width: 546, height: 120 }

export function ProductLogo({ product, size = 30, className = '', alt }) {
  const item = PRODUCTS[product]
  const height = Math.round(size * item.logoWeight)
  return (
    <img
      src={item.logo}
      alt={alt ?? item.name}
      width={Math.round(height * item.logoRatio)}
      height={height}
      decoding="async"
      draggable="false"
      className={`block max-w-none ${className}`}
      style={{ height, width: 'auto' }}
    />
  )
}
