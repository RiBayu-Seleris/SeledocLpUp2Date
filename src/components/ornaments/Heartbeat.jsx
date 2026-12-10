import { gsap, ScrollTrigger } from '../../utils/gsap'

const LINE = 'M0 96H300l26-14 22 14h44l24-82 34 138 30-96 22 40h398'
const TRAILS = [
  [170, 0.2],
  [96, 0.3],
  [36, 0.85],
]

const LONGEST_STEP = 40

function steady(timeline) {
  const advance = (time, delta) => {
    timeline.totalTime(timeline.totalTime() + Math.min(delta, LONGEST_STEP) / 1000)
  }
  return {
    play: () => gsap.ticker.add(advance),
    pause: () => gsap.ticker.remove(advance),
  }
}

export function Heartbeat({ className = '' }) {
  return (
    <svg data-heartbeat viewBox="0 0 900 160" fill="none" aria-hidden="true" focusable="false" className={className}>
      <g strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        <path data-beat d={LINE} stroke="#16b9e2" />
        {TRAILS.map(([size, opacity]) => (
          <path key={size} data-trail={size} d={LINE} stroke="#0a6fd6" strokeOpacity={opacity} opacity="0" />
        ))}
      </g>
      <g data-tip opacity="0">
        <circle r="15" fill="#16b9e2" fillOpacity="0.2" />
        <circle r="6.4" fill="#0a84df" />
      </g>
    </svg>
  )
}

export function animateHeartbeat(svg, { trigger, start, heart, drawn, onDrawn }) {
  const line = svg.querySelector('[data-beat]')
  const tip = svg.querySelector('[data-tip]')
  const trails = Array.from(svg.querySelectorAll('[data-trail]'))
  const length = line.getTotalLength()
  const reach = length + TRAILS[0][0]
  const pen = { at: drawn ? length : 0 }
  const sweep = { at: 0 }
  let ready = drawn

  const placeTip = (at) => {
    const point = line.getPointAtLength(Math.min(length, at))
    tip.setAttribute('transform', `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)})`)
  }
  const draw = () => {
    line.style.strokeDashoffset = (length - pen.at).toFixed(2)
    placeTip(pen.at)
  }
  const follow = () => {
    trails.forEach((trail) => {
      trail.style.strokeDashoffset = (Number(trail.dataset.trail) - sweep.at).toFixed(2)
    })
    placeTip(sweep.at)
  }
  const thump = (timeline, at) =>
    timeline
      .to(heart, { scale: 1.075, duration: 0.16, ease: 'power2.out' }, at)
      .to(heart, { scale: 1, duration: 0.3, ease: 'power2.inOut' }, at + 0.16)
      .to(heart, { scale: 1.045, duration: 0.14, ease: 'power2.out' }, at + 0.42)
      .to(heart, { scale: 1, duration: 0.42, ease: 'power2.inOut' }, at + 0.56)

  line.style.strokeDasharray = `${length} ${length}`
  trails.forEach((trail) => {
    trail.style.strokeDasharray = `${trail.dataset.trail} ${reach}`
  })
  draw()
  follow()

  const loop = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.1 })
  loop
    .to(sweep, { at: reach, duration: 3.6, ease: 'none', onUpdate: follow }, 0)
    .to([tip, ...trails], { opacity: 1, duration: 0.35, ease: 'none' }, 0)
    .to(tip, { opacity: 0, duration: 0.35, ease: 'none' }, (3.6 * length) / reach - 0.3)
    .to(trails, { opacity: 0, duration: 0.3, ease: 'none' }, 3.3)
  thump(loop, 0.45)
  const pulse = steady(loop)
  let intro = null

  const view = ScrollTrigger.create({
    trigger,
    start: 'top bottom',
    end: 'bottom top',
    onToggle(self) {
      if (!ready) return
      if (self.isActive) pulse.play()
      else pulse.pause()
    },
  })

  if (drawn) {
    if (view.isActive) pulse.play()
  } else {
    const first = gsap.timeline({
      paused: true,
      onComplete() {
        intro.pause()
        ready = true
        onDrawn?.()
        if (view.isActive) pulse.play()
      },
    })
    intro = steady(first)
    ScrollTrigger.create({ trigger, start, once: true, onEnter: () => intro.play() })
    first
      .to(tip, { opacity: 1, duration: 0.4, ease: 'none' }, 0.35)
      .to(pen, { at: length, duration: 3.2, ease: 'sine.inOut', onUpdate: draw }, 0.35)
      .to(tip, { opacity: 0, duration: 0.5, ease: 'none' }, 3.45)
      .to({}, { duration: 0.6 })
    thump(first, 1.2)
  }

  return () => {
    intro?.pause()
    pulse.pause()
    for (const path of [line, ...trails]) {
      path.style.strokeDasharray = ''
      path.style.strokeDashoffset = ''
    }
  }
}
