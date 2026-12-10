import { useEffect, useRef } from 'react'
import { PRODUCTS } from '../../data/ecosystem'
import { BrandMark } from '../ui/BrandMark'
import { Icon } from '../ui/Icon'
import { Selector } from '../ui/Selector'

const width = 600
const height = 440
const centerX = 300
const centerY = 220
const radiusX = 221
const radiusY = 136
const angles = [-2.62, -0.52, Math.PI / 2]

function point(angle) {
  return [centerX + radiusX * Math.cos(angle), centerY + radiusY * Math.sin(angle)]
}

const initial = angles.map(point)

function route(x, y) {
  const bend = (x - centerX) * 0.16
  return 'M' + x + ' ' + y + ' Q' + (x - bend) + ' ' + ((y + centerY) / 2) + ' ' + centerX + ' ' + centerY
}

export function OrbitalScene({ copy, selected, onSelect, paused, setPaused, reduced, visible }) {
  const diagram = useRef(null)
  const rotation = useRef(0)
  const running = visible && !paused && !reduced

  useEffect(() => {
    if (!running) return
    const root = diagram.current
    const nodes = Array.from(root.querySelectorAll('[data-option]'))
    const paths = Array.from(root.querySelectorAll('.orbit-data-route path'))
    let frame
    let last = 0

    function draw(time) {
      if (!last) last = time
      const delta = time - last
      if (delta >= 30) {
        rotation.current += Math.min(delta, 60) * 0.00014
        last = time
        angles.forEach((angle, index) => {
          const [x, y] = point(angle + rotation.current)
          nodes[index].style.setProperty('--node-x', (x / width) * 100 + '%')
          nodes[index].style.setProperty('--node-y', (y / height) * 100 + '%')
          paths[index].setAttribute('d', route(x, y))
        })
      }
      frame = requestAnimationFrame(draw)
    }

    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [running])

  return (
    <div className="orbit-field" ref={diagram} data-flowing={visible && !reduced || undefined}>
      <div className="orbit-plane">
        <svg className="orbit-lines" viewBox="0 0 600 440" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="orbit-track" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
              <stop stopColor="#3a8fe2" stopOpacity=".22" />
              <stop offset=".55" stopColor="#74ccff" stopOpacity=".68" />
              <stop offset="1" stopColor="#1c5fa5" stopOpacity=".3" />
            </linearGradient>
          </defs>
          <ellipse className="orbit-shadow-ring" cx={centerX} cy={centerY + 12} rx={radiusX} ry={radiusY} />
          <ellipse className="orbit-outer-ring" cx={centerX} cy={centerY} rx="252" ry="164" />
          <ellipse className="orbit-track" cx={centerX} cy={centerY} rx={radiusX} ry={radiusY} />
          <ellipse className="orbit-inner-ring" cx={centerX} cy={centerY} rx="163" ry="103" />
          <ellipse className="orbit-inner-ring orbit-inner-ring-small" cx={centerX} cy={centerY} rx="108" ry="65" />
          {PRODUCTS.map(({ id, color }, index) => (
            <g className="orbit-data-route" key={id} data-connected={selected === index || undefined} style={{ '--route': color }}>
              <path d={route(...initial[index])} pathLength="100" vectorEffect="non-scaling-stroke" />
            </g>
          ))}
        </svg>
        <div className="orbit-hub">
          <div><BrandMark /></div>
          <p>{copy.parent}</p>
        </div>
        <Selector
          id="applications" className="orbit-tabs" label={copy.label}
          items={PRODUCTS} active={selected} onSelect={onSelect}
          tabProps={({ color }, index) => ({
            style: { '--node-x': initial[index][0] / width * 100 + '%', '--node-y': initial[index][1] / height * 100 + '%', '--node-color': color },
            onPointerEnter: (event) => { if (event.pointerType === 'mouse') onSelect(index) },
            onFocus: () => setPaused(true),
          })}
        >
          {({ icon, name }) => <><img src={icon} width="24" height="24" alt="" /><span>{name}</span></>}
        </Selector>
      </div>
      <div className="orbit-controls">
        <p><span aria-hidden="true" />{copy.link}</p>
        {!reduced && (
          <button type="button" onClick={() => setPaused(!paused)}>
            <Icon name={paused ? 'play' : 'pause'} size={14} />{paused ? copy.resume : copy.pause}
          </button>
        )}
      </div>
    </div>
  )
}
