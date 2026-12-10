import { PRODUCTS } from '../../data/ecosystem'
import { Icon } from '../ui/Icon'

const RING_KEYS = ['selica', 'selora', 'selfit', 'seledoc']
const ANGLES = [-58, 28, 152, 232]

export function CareRings({ you, rings }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px]">
      <svg viewBox="0 0 540 540" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="care-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#16b9e2" stopOpacity="0.22" />
            <stop offset="0.7" stopColor="#0b84df" stopOpacity="0.05" />
            <stop offset="1" stopColor="#0b84df" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="270" cy="270" r="260" fill="url(#care-glow)" />
        <circle cx="270" cy="270" r="128" fill="none" stroke="#0a54ab" strokeOpacity="0.14" />
        <circle cx="270" cy="270" r="190" fill="none" stroke="#0a54ab" strokeOpacity="0.12" />
        {RING_KEYS.map((key, i) => {
          const rad = (ANGLES[i] * Math.PI) / 180
          return (
            <line
              key={key}
              x1={270 + Math.cos(rad) * 86}
              y1={270 + Math.sin(rad) * 86}
              x2={270 + Math.cos(rad) * 186}
              y2={270 + Math.sin(rad) * 186}
              stroke={PRODUCTS[key].color}
              strokeOpacity="0.35"
              strokeDasharray="2 5"
            />
          )
        })}
      </svg>
      <svg viewBox="0 0 540 540" className="spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx="270" cy="270" r="246" fill="none" stroke="#0b84df" strokeOpacity="0.22" strokeDasharray="1 9" strokeLinecap="round" />
        <circle cx="270" cy="24" r="4" fill="#16b9e2" />
        <circle cx="516" cy="270" r="3" fill="#0b84df" opacity="0.6" />
      </svg>
      <svg viewBox="0 0 540 540" className="spin-slower absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="care-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#16b9e2" />
            <stop offset="1" stopColor="#0a54ab" />
          </linearGradient>
        </defs>
        <path d="M270 80a190 190 0 0 1 164 95" fill="none" stroke="url(#care-ring)" strokeWidth="2" strokeLinecap="round" />
        <path d="M106 365a190 190 0 0 1-17-126" fill="none" stroke="url(#care-ring)" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      </svg>

      <div className="absolute top-1/2 left-1/2 flex h-[31%] w-[31%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-line">
        <span className="pulse-soft absolute -inset-2.5 rounded-full border border-cyan/50" />
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[linear-gradient(135deg,#16b9e2,#0a54ab)] text-white sm:h-10 sm:w-10">
          <Icon name="heart" size={18} strokeWidth={2} />
        </span>
        <span className="mt-2 font-display text-[18px] font-semibold tracking-[-0.02em] text-ink sm:text-[22px]">{you}</span>
      </div>

      {RING_KEYS.map((key, i) => {
        const rad = (ANGLES[i] * Math.PI) / 180
        const x = 50 + ((Math.cos(rad) * 190) / 540) * 100
        const y = 50 + ((Math.sin(rad) * 190) / 540) * 100
        return (
          <span
            key={key}
            className="glass absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full py-1.5 pr-3.5 pl-2 text-[12.5px] font-semibold whitespace-nowrap text-ink sm:py-2 sm:pr-4 sm:pl-2.5 sm:text-[14px]"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: PRODUCTS[key].color }} />
            {rings[i]}
          </span>
        )
      })}
    </div>
  )
}
