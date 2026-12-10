import { useId } from 'react'

const ATOMS = [
  [116, 56, 16],
  [164, 84, 12],
  [164, 140, 16],
  [116, 168, 12],
  [68, 140, 16],
  [68, 84, 12],
  [212, 56, 11],
  [116, 214, 10],
  [22, 58, 10],
]
const BONDS = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 0],
  [1, 6],
  [3, 7],
  [5, 8],
]

const line = ([a, b], shift = 0) => `M${ATOMS[a][0] + shift} ${ATOMS[a][1] + shift}L${ATOMS[b][0] + shift} ${ATOMS[b][1] + shift}`

export function Molecule({ className = '' }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 234 234" fill="none" aria-hidden="true" focusable="false" className={className}>
      <defs>
        <linearGradient id={`tube-${id}`} gradientUnits="userSpaceOnUse" x1="20" y1="40" x2="210" y2="210">
          <stop stopColor="#e2f1ff" />
          <stop offset="0.5" stopColor="#9cc8f3" />
          <stop offset="1" stopColor="#7fb0ea" />
        </linearGradient>
        <radialGradient id={`atom-${id}`} cx="0.36" cy="0.3" r="0.76">
          <stop stopColor="#ffffff" />
          <stop offset="0.34" stopColor="#d6e9fc" />
          <stop offset="0.78" stopColor="#86b7ed" />
          <stop offset="1" stopColor="#5e98df" />
        </radialGradient>
      </defs>
      <g strokeLinecap="round">
        {BONDS.map((bond) => (
          <g key={bond.join('-')}>
            <path d={line(bond)} stroke={`url(#tube-${id})`} strokeOpacity="0.78" strokeWidth="13" />
            <path d={line(bond, 4)} stroke="#4c8bd6" strokeOpacity="0.4" strokeWidth="1.6" />
            <path d={line(bond, -2.6)} stroke="#ffffff" strokeOpacity="0.9" strokeWidth="2.6" />
          </g>
        ))}
      </g>
      {ATOMS.map(([x, y, r]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r={r} fill={`url(#atom-${id})`} />
          <circle cx={x} cy={y} r={r - 0.7} stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.2" />
          <ellipse cx={x - r * 0.34} cy={y - r * 0.4} rx={r * 0.32} ry={r * 0.18} fill="#ffffff" transform={`rotate(-38 ${x - r * 0.34} ${y - r * 0.4})`} />
        </g>
      ))}
    </svg>
  )
}
