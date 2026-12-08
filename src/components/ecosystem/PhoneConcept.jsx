import { useId } from 'react'
import { Icon } from '../ui/Icon'
import { SELEDOC_LOGO } from '../ui/ProductLogo'

const DOCTOR_VIEWS = { portrait: '0 0 240 260', wide: '-100 34 440 304' }

export function DoctorFigure({ className = '', variant = 'portrait' }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox={DOCTOR_VIEWS[variant]} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`room-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eef6ff" />
          <stop offset="0.55" stopColor="#d9eafb" />
          <stop offset="1" stopColor="#c3dcf5" />
        </linearGradient>
        <linearGradient id={`coat-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e2ecf9" />
        </linearGradient>
        <linearGradient id={`skin-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2d5bf" />
          <stop offset="1" stopColor="#e0b89c" />
        </linearGradient>
        <linearGradient id={`hair-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24314f" />
          <stop offset="1" stopColor="#111b36" />
        </linearGradient>
        <radialGradient id={`light-${id}`} cx="0.7" cy="0.1" r="0.8">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="-240" y="-60" width="720" height="480" fill={`url(#room-${id})`} />
      <rect x="-78" y="58" width="104" height="132" rx="8" fill="#ffffff" opacity="0.4" />
      <path d="M-26 58v132M-78 124h104" stroke="#d4e5f7" strokeWidth="2" />
      <rect x="152" y="22" width="72" height="98" rx="6" fill="#ffffff" opacity="0.55" />
      <rect x="160" y="32" width="54" height="3" rx="1.5" fill="#9cc3ea" opacity="0.6" />
      <rect x="160" y="42" width="38" height="3" rx="1.5" fill="#9cc3ea" opacity="0.45" />
      <rect x="160" y="52" width="46" height="3" rx="1.5" fill="#9cc3ea" opacity="0.35" />
      <rect x="250" y="176" width="78" height="6" rx="3" fill="#ffffff" opacity="0.6" />
      <circle cx="268" cy="160" r="12" fill="#bfe6f4" opacity="0.7" />
      <rect x="-240" y="-60" width="720" height="480" fill={`url(#light-${id})`} />
      <path d="M28 340C32 246 66 184 120 184s88 62 92 156z" fill={`url(#coat-${id})`} />
      <path d="M100 186l20 40 20-40c-6-2-13-3-20-3s-14 1-20 3z" fill="#7fb0e6" />
      <path d="M106 186l14 30 14-30" fill="none" stroke="#ffffff" strokeWidth="3" />
      <path d="M96 188l-14 152M144 188l14 152" stroke="#d3e2f4" strokeWidth="2" />
      <path d="M106 112v30c0 8 6 14 14 14s14-6 14-14v-30z" fill={`url(#skin-${id})`} />
      <ellipse cx="90.5" cy="108" rx="5" ry="8" fill="#e3bb9f" />
      <ellipse cx="149.5" cy="108" rx="5" ry="8" fill="#e3bb9f" />
      <ellipse cx="120" cy="104" rx="30" ry="35" fill={`url(#skin-${id})`} />
      <path d="M89 100c-2-26 14-42 33-42 20 0 34 14 32 40-6-12-18-19-32-19-14 0-26 8-33 21z" fill={`url(#hair-${id})`} />
      <path d="M103 98q6-4 12 0M125 98q6-4 12 0" fill="none" stroke="#24314f" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="109" cy="107" rx="2.6" ry="3.2" fill="#1d2a4a" />
      <ellipse cx="131" cy="107" rx="2.6" ry="3.2" fill="#1d2a4a" />
      <path d="M118 110q-2 6 2 7" fill="none" stroke="#c9967a" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M111 122q9 7 18 0" fill="none" stroke="#a8604a" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="103" cy="117" rx="5" ry="3" fill="#f0a99a" opacity="0.35" />
      <ellipse cx="137" cy="117" rx="5" ry="3" fill="#f0a99a" opacity="0.35" />
      <path d="M86 196c-6 18-4 34 4 42" fill="none" stroke="#16b9e2" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M154 196c6 18 4 34-4 42" fill="none" stroke="#16b9e2" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M90 238c10 10 50 10 60 0" fill="none" stroke="#16b9e2" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="120" cy="244" r="6" fill="#0b84df" />
      <circle cx="120" cy="244" r="2.5" fill="#ffffff" />
    </svg>
  )
}

export function PatientFigure({ className = '' }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 80 100" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`p-bg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0f2f6e" />
          <stop offset="1" stopColor="#0a54ab" />
        </linearGradient>
      </defs>
      <rect width="80" height="100" fill={`url(#p-bg-${id})`} />
      <circle cx="40" cy="40" r="15" fill="#e8c2a6" />
      <path d="M25 38c0-12 7-19 15-19s15 6 15 17c-4-6-9-8-15-8s-11 3-15 10z" fill="#2c1d18" />
      <circle cx="35" cy="42" r="1.4" fill="#2c1d18" />
      <circle cx="45" cy="42" r="1.4" fill="#2c1d18" />
      <path d="M36 47q4 3 8 0" fill="none" stroke="#a8604a" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M12 100c2-20 13-32 28-32s26 12 28 32z" fill="#6fd0ee" />
    </svg>
  )
}

export function PhoneConcept({ title, subtitle, doctorLabel, youLabel, conceptLabel }) {
  return (
    <div className="relative h-[528px] w-[256px] rounded-[46px] bg-[linear-gradient(150deg,#1c2f5c,#071233_55%,#122658)] p-[7px] shadow-sm">
      <div className="pointer-events-none absolute inset-0 rounded-[46px] ring-1 ring-white/15 ring-inset" />
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[40px] bg-[linear-gradient(180deg,#f9fcff,#eef5fd)]">
        <div className="flex items-center justify-between px-6 pt-3.5 font-mono text-[10.5px] font-semibold text-ink">
          <span>09:41</span>
          <span className="absolute top-2.5 left-1/2 h-[22px] w-[78px] -translate-x-1/2 rounded-full bg-[#071233]" />
          <span className="flex items-center gap-1">
            <span className="flex items-end gap-[2px]">
              <i className="block h-[4px] w-[2.5px] rounded-sm bg-ink" />
              <i className="block h-[6px] w-[2.5px] rounded-sm bg-ink" />
              <i className="block h-[8px] w-[2.5px] rounded-sm bg-ink" />
            </span>
            <span className="ml-1 block h-[9px] w-[17px] rounded-[3px] border border-ink/70 p-[1px]">
              <i className="block h-full w-3/4 rounded-[1px] bg-ink" />
            </span>
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between px-4">
          <img
            src={SELEDOC_LOGO.src}
            alt=""
            width={SELEDOC_LOGO.width}
            height={SELEDOC_LOGO.height}
            className="h-[22px] w-auto max-w-none"
          />
          <span className="rounded-full bg-white px-2 py-[3px] font-mono text-[8.5px] font-medium tracking-[0.08em] text-muted uppercase ring-1 ring-line">
            {conceptLabel}
          </span>
        </div>

        <div className="mt-3.5 px-4">
          <p className="font-mono text-[9px] font-medium tracking-[0.14em] text-royal uppercase">{subtitle}</p>
          <p className="mt-0.5 font-display text-[15px] leading-tight font-semibold tracking-[-0.01em] text-ink">{title}</p>
        </div>

        <div className="relative mx-3 mt-3 h-[262px] overflow-hidden rounded-[22px] ring-1 ring-[#cfe0f4]">
          <DoctorFigure className="absolute inset-0 h-full w-full" />
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 rounded-full bg-white/85 py-1 pr-2.5 pl-1.5 backdrop-blur">
            <span className="relative flex h-4 w-4 items-center justify-center rounded-full bg-[#e8f6fd]">
              <Icon name="video" size={10} strokeWidth={2} className="text-azure" />
            </span>
            <span className="text-[10px] font-semibold text-ink">{doctorLabel}</span>
          </div>
          <div className="absolute right-2.5 bottom-2.5 h-[78px] w-[60px] overflow-hidden rounded-[12px] ring-2 ring-white">
            <PatientFigure className="h-full w-full" />
            <span className="absolute inset-x-0 bottom-1 text-center text-[8.5px] font-semibold text-white">{youLabel}</span>
          </div>
          <div className="absolute bottom-3 left-3 flex h-6 items-end gap-[3px]" data-wave>
            {[8, 14, 20, 12, 17, 9, 15].map((h, i) => (
              <span
                key={i}
                className="hero-wave block w-[3px] rounded-full bg-white/90"
                style={{ height: h, animationDelay: `${i * 0.12}s` }}
              />
            ))}
          </div>
        </div>

        <div className="mx-3 mt-3 space-y-1.5">
          <div className="flex items-center gap-2 rounded-[14px] bg-white px-3 py-2 ring-1 ring-line">
            <span className="h-6 w-6 shrink-0 rounded-full bg-[linear-gradient(135deg,#16b9e2,#0a54ab)]" />
            <span className="flex-1 space-y-1">
              <i className="block h-[5px] w-[78%] rounded-full bg-[#d5e3f4]" />
              <i className="block h-[5px] w-[52%] rounded-full bg-[#e5edf8]" />
            </span>
          </div>
        </div>

        <div className="mt-auto mb-5 flex items-center justify-center gap-3">
          {['mic', 'video'].map((name) => (
            <span key={name} className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink ring-1 ring-line">
              <Icon name={name} size={15} />
            </span>
          ))}
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e5484d] text-white">
            <Icon name="phoneOff" size={18} strokeWidth={1.8} />
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink ring-1 ring-line">
            <Icon name="chat" size={15} />
          </span>
        </div>
      </div>
    </div>
  )
}
