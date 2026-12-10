import { forwardRef } from 'react'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { anchorTop } from '../../utils/layout'

export const SmartLink = forwardRef(function SmartLink({ href, external, onNavigate, onClick, children, ...rest }, ref) {
  const { scrollTo, start } = useSmoothScroll()
  const isHash = href.startsWith('#')
  const isExternal = external ?? /^https?:\/\//.test(href)

  const handleClick = (event) => {
    onClick?.(event)
    if (event.defaultPrevented) return
    onNavigate?.()
    if (!isHash) return
    const id = href.slice(1)
    if (anchorTop(id) === null) return
    event.preventDefault()
    event.stopPropagation()
    start()
    requestAnimationFrame(() => {
      scrollTo(anchorTop(id), { duration: 1.4 })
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
