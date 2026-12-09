import logo from '../../assets/brand/seledoc-wordmark.webp'

export function BrandMark({ className = '' }) {
  return <img src={logo} alt="SELEDOC" width="549" height="119" className={className} />
}
