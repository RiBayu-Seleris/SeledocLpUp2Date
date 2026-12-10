import logo from '../../assets/brand/seledoc-logo.webp'

export function BrandMark({ className = '' }) {
  return <img src={logo} alt="SELEDOC" width="546" height="120" className={className} />
}
