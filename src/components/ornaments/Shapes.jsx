import { useId } from 'react'

export function LensShapes() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="lens-wide" clipPathUnits="objectBoundingBox">
          <path d="M0 .66C0 .39 .1 .275 .27 .27C.45 .265 .55 .05 .8 .02C.93 .005 1 .1 1 .22L1 .84C1 .95 .95 1 .87 1L.25 1C.09 1 0 .9 0 .66Z" />
        </clipPath>
        <clipPath id="lens-tall" clipPathUnits="objectBoundingBox">
          <path d="M0 .5C0 .3 .13 .235 .32 .232C.58 .228 .68 .06 1 .04L1 .88C.96 .97 .86 1 .74 1L.24 1C.08 1 0 .9 0 .74Z" />
        </clipPath>
        <clipPath id="petal" clipPathUnits="objectBoundingBox">
          <path d="M.02 .52C.03 .2 .3 .02 .62 .01C.86 0 .99 .1 .99 .3L.99 .62C.98 .86 .8 .99 .52 .99L.2 .99C.06 .98 .01 .8 .02 .52Z" />
        </clipPath>
      </defs>
    </svg>
  )
}

const CONTOURS = Array.from({ length: 12 }, (_, i) => `M-30 ${180 + 23 * i}C260 ${20 + 23 * i} 420 ${460 + 12 * i} 740 ${270 + 17 * i}S1200 ${70 + 20 * i} 1470 ${230 + 20 * i}`)

export function Contours({ className = '', color = '#9bc7e8', opacity = 0.5, width = 1.2 }) {
  return (
    <svg viewBox="0 0 1440 600" fill="none" preserveAspectRatio="none" className={className} aria-hidden="true" focusable="false">
      {CONTOURS.map((d, index) => (
        <path key={d} d={d} data-contour stroke={color} strokeOpacity={opacity * (0.35 + (index / 11) * 0.65)} strokeWidth={width} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  )
}

export function GlassRing({ className = '', thickness = 42, ratio = 0.59, rotate = -35 }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 500 500" fill="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`ring-${id}`} x2="1" y2="1">
          <stop stopColor="#ffffff" />
          <stop offset=".28" stopColor="#bfe0fa" stopOpacity=".85" />
          <stop offset=".5" stopColor="#8dbeea" stopOpacity=".5" />
          <stop offset="1" stopColor="#e6f3ff" stopOpacity=".55" />
        </linearGradient>
        <linearGradient id={`edge-${id}`} x2="1" y2="1">
          <stop stopColor="#ffffff" stopOpacity=".95" />
          <stop offset=".5" stopColor="#5fa8e6" stopOpacity=".35" />
          <stop offset="1" stopColor="#ffffff" stopOpacity=".8" />
        </linearGradient>
      </defs>
      <g transform={`rotate(${rotate} 250 250)`}>
        <ellipse cx="250" cy="250" rx="205" ry={205 * ratio} stroke={`url(#ring-${id})`} strokeWidth={thickness} />
        <ellipse cx="250" cy="250" rx={205 + thickness / 2} ry={205 * ratio + thickness / 2} stroke={`url(#edge-${id})`} strokeWidth="1.6" />
        <ellipse cx="250" cy="250" rx={205 - thickness / 2} ry={205 * ratio - thickness / 2} stroke={`url(#edge-${id})`} strokeWidth="1.6" />
      </g>
    </svg>
  )
}
