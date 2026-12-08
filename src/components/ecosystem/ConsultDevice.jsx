import { Icon } from '../ui/Icon'
import { SELEDOC_LOGO } from '../ui/ProductLogo'
import { DoctorFigure, PatientFigure } from './PhoneConcept'

export function ConsultDevice({ copy, conceptLabel }) {
  return (
    <div className="relative rounded-[30px] bg-[linear-gradient(150deg,#1c2f5c,#071233_55%,#122658)] p-[10px] shadow-sm">
      <div className="pointer-events-none absolute inset-0 rounded-[30px] ring-1 ring-white/15 ring-inset" />
      <div className="relative overflow-hidden rounded-[22px] bg-[linear-gradient(180deg,#f9fcff,#eef5fd)]">
        <div className="flex items-center justify-between gap-3 border-b border-line/80 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3">
            <img
              src={SELEDOC_LOGO.src}
              alt=""
              width={SELEDOC_LOGO.width}
              height={SELEDOC_LOGO.height}
              loading="lazy"
              className="h-[20px] w-auto max-w-none sm:h-[24px]"
            />
            <span className="hidden h-4 w-px bg-line sm:block" />
            <span className="hidden text-[12.5px] font-semibold text-ink sm:block">{copy.screenTitle}</span>
          </div>
          <span className="rounded-full bg-white px-2.5 py-1 font-mono text-[9.5px] font-medium tracking-[0.08em] text-muted uppercase ring-1 ring-line">
            {conceptLabel}
          </span>
        </div>

        <div className="grid gap-3 p-3 sm:grid-cols-[minmax(0,1fr)_150px] sm:p-4 md:grid-cols-[minmax(0,1fr)_170px]">
          <div className="relative aspect-[16/11] overflow-hidden rounded-[16px] ring-1 ring-[#cfe0f4]">
            <DoctorFigure variant="wide" className="absolute inset-0 h-full w-full" />
            <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-white/90 py-1 pr-3 pl-1.5 backdrop-blur">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#e8f6fd]">
                <Icon name="video" size={12} strokeWidth={2} className="text-azure" />
              </span>
              <span className="text-[11.5px] font-semibold text-ink">{copy.screenDoctor}</span>
            </div>
            <div className="absolute right-3 bottom-3 h-[30%] w-[22%] overflow-hidden rounded-[12px] ring-2 ring-white">
              <PatientFigure className="h-full w-full" />
              <span className="absolute inset-x-0 bottom-1 text-center text-[10px] font-semibold text-white">{copy.screenYou}</span>
            </div>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/85 p-1.5 backdrop-blur">
              {['mic', 'video', 'chat'].map((name) => (
                <span key={name} className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink ring-1 ring-line">
                  <Icon name={name} size={14} />
                </span>
              ))}
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e5484d] text-white">
                <Icon name="phoneOff" size={15} strokeWidth={1.8} />
              </span>
            </div>
          </div>

          <div className="hidden flex-col gap-2.5 sm:flex">
            <div className="rounded-[14px] bg-white p-3 ring-1 ring-line">
              <span className="block h-[6px] w-[64%] rounded-full bg-[#cfdff3]" />
              <span className="mt-2.5 block h-[5px] w-full rounded-full bg-[#e6eef9]" />
              <span className="mt-1.5 block h-[5px] w-[86%] rounded-full bg-[#e6eef9]" />
              <span className="mt-1.5 block h-[5px] w-[72%] rounded-full bg-[#e6eef9]" />
            </div>
            <div className="rounded-[14px] bg-white p-3 ring-1 ring-line">
              <div className="flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-[linear-gradient(135deg,#16b9e2,#0a54ab)]" />
                <span className="block h-[6px] w-[50%] rounded-full bg-[#cfdff3]" />
              </div>
              <span className="mt-3 block h-[5px] w-full rounded-full bg-[#e6eef9]" />
              <span className="mt-1.5 block h-[5px] w-[64%] rounded-full bg-[#e6eef9]" />
            </div>
            <div className="mt-auto rounded-[14px] bg-[linear-gradient(135deg,#eaf6fd,#e3eefb)] p-3 ring-1 ring-line">
              <svg viewBox="0 0 120 34" className="h-8 w-full" aria-hidden="true">
                <path d="M2 20h26l6-12 9 22 8-26 7 20 5-6h55" fill="none" stroke="#0b84df" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
        <p className="px-4 pb-3 text-right font-mono text-[9.5px] tracking-[0.08em] text-muted uppercase sm:px-5">{copy.screenNote}</p>
      </div>
    </div>
  )
}
