export function Selector({ id, label, items, active, onSelect, className, vertical = false, tabProps, children }) {
  function onKeyDown(event) {
    const index = Number(event.target.dataset.option)
    if (!Number.isInteger(index)) return
    const keys = vertical ? ['ArrowUp', 'ArrowDown'] : ['ArrowLeft', 'ArrowRight']
    const direction = keys.indexOf(event.key)
    let next = index
    if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = items.length - 1
    else if (direction >= 0) next = (index + (direction === 0 ? -1 : 1) + items.length) % items.length
    else return
    event.preventDefault()
    onSelect(next)
    event.currentTarget.querySelector(`[data-option="${next}"]`)?.focus()
  }

  return (
    <div id={id + '-tabs'} className={className} role="tablist" aria-label={label} aria-orientation={vertical ? 'vertical' : 'horizontal'} onKeyDown={onKeyDown}>
      {items.map((item, index) => (
        <button
          {...tabProps?.(item, index)}
          key={index} type="button" role="tab" id={id + '-tab-' + index}
          aria-controls={id + '-panel-' + index} aria-selected={index === active}
          tabIndex={index === active ? 0 : -1} data-option={index} onClick={() => onSelect(index)}
        >
          {children(item, index)}
        </button>
      ))}
    </div>
  )
}

export function SelectionPanel({ id, index, active, className, children }) {
  return (
    <div role="tabpanel" id={id + '-panel-' + index} aria-labelledby={id + '-tab-' + index} className={className} hidden={active !== index} tabIndex={0}>
      {active === index ? children : null}
    </div>
  )
}
