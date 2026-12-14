import { forwardRef } from 'react'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { anchorTop } from '../../utils/layout'

export const SmartLink = forwardRef(function SmartLink({ href, external, onNavigate, onClick, children, ...rest }, ref) {
  const { scrollTo, start } = useSmoothScroll()
  const isHash = href.startsWith('#')
  const isExternal = external ?? /^https?:\/\//.test(href)

  const handleClick = (event) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    onNavigate?.()
    if (!isHash) return
    const id = href.slice(1)
    if (anchorTop(id) === null) return
    event.preventDefault()
    event.stopPropagation()
    start()
    const oldURL = location.href
    history.replaceState(history.state, '', id === 'top' ? location.pathname + location.search : href)
    if (oldURL !== location.href) window.dispatchEvent(new HashChangeEvent('hashchange', { oldURL, newURL: location.href }))
    requestAnimationFrame(() => {
      if (event.detail === 0) {
        const target = id.startsWith('app-') ? document.getElementById(`tab-${id.slice(4)}`) : document.getElementById(id)
        if (target) {
          if (!target.matches('[tabindex],button')) {
            target.tabIndex = -1
            target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true })
          }
          target.focus({ preventScroll: true })
        }
      }
      scrollTo(anchorTop(id), { duration: 1.15 })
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
