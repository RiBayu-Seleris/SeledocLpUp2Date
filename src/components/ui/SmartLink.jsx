import { forwardRef } from 'react'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { navClear } from '../../utils/layout'

export const SmartLink = forwardRef(function SmartLink({ href, external, onNavigate, onClick, children, ...rest }, ref) {
  const { scrollTo, start } = useSmoothScroll()
  const isHash = href.startsWith('#')
  const isExternal = external ?? /^https?:\/\//.test(href)

  const handleClick = (event) => {
    onClick?.(event)
    if (event.defaultPrevented) return
    onNavigate?.()
    if (!isHash) return
    event.preventDefault()
    event.stopPropagation()
    const id = href.slice(1)
    const target = id === 'top' ? 0 : document.getElementById(id)
    if (target === null) return
    start()
    requestAnimationFrame(() => {
      scrollTo(target, { duration: 1.5, offset: target === 0 ? 0 : -navClear() + 8 })
      history.replaceState(null, '', id === 'top' ? window.location.pathname + window.location.search : href)
    })
  }

  return (
    <a
      ref={ref}
      href={href}
      onClick={handleClick}
      {...(isExternal && !isHash ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  )
})
