import { PRODUCTS } from '../../data/ecosystem'
import seledocLogo from '../../assets/brand/seledoc-logo.webp'

export const SELEDOC_LOGO = { src: seledocLogo, width: 546, height: 120 }

export function ProductLogo({ product, height = 32, className = '', alt }) {
  const item = PRODUCTS[product]
  return (
    <img
      src={item.logo}
      alt={alt ?? item.name}
      width={Math.round(height * item.logoRatio)}
      height={height}
      loading="lazy"
      decoding="async"
      draggable="false"
      className={`block w-auto max-w-none ${className}`}
      style={{ height }}
    />
  )
}
