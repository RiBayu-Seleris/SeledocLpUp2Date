export function SmartLink({ href, onNavigate, children, ...props }) {
  function navigate(event) {
    if (!href.startsWith('#') || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    onNavigate?.()
    document.getElementById(href.slice(1))?.focus({ preventScroll: true })
  }

  return <a href={href} onClick={navigate} {...props}>{children}</a>
}
