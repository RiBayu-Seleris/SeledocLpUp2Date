import { useEffect, useId, useRef } from 'react'

export function SceneRibbons() {
  const id = useId()
  const art = useRef(null)
  useEffect(() => {
    const svg = art.current
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      svg.toggleAttribute('data-visible', entry.isIntersecting)
    })
    observer.observe(svg)
    return () => observer.disconnect()
  }, [])
  const sweep = `${id}-sweep`
  const line = 'M-100 440 C198 426 289 88 581 126 C786 151 809 375 1217 167'
  return (
    <svg ref={art} className="scene-ribbons" viewBox="0 0 1120 430" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={sweep} x2="1" y2="0.5" gradientUnits="objectBoundingBox">
          <stop stopColor="#4884e4" stopOpacity="0" />
          <stop offset=".44" stopColor="#5aacee" stopOpacity=".38" />
          <stop offset=".72" stopColor="#9ceaff" stopOpacity=".85" />
          <stop offset="1" stopColor="#8fc6ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#${sweep})`}>
        <path d={line} strokeWidth="29" opacity=".13" />
        {[-38, -23, -12, 0, 12, 21, 35, 49].map((offset) => <path key={offset} d={line} transform={`translate(0 ${offset})`} opacity={offset ? 0.45 : 1} />)}
        <path d={line} className="ribbon-signal" pathLength="1" strokeWidth="2.3" />
      </g>
    </svg>
  )
}
