const TOP_EDGE =
  'C641 606 662 566 692 522 C734 462 800 400 872 349 C950 294 1040 247 1133 213 C1208 186 1286 173 1362 160 C1436 147 1500 140 1560 140 C1610 140 1645 152 1672 170'
const BOTTOM_EDGE =
  'C1612 780 1545 803 1475 823 C1388 848 1300 868 1220 880 C1140 892 1065 900 987 899 C900 898 822 880 757 847 C688 810 641 735 641 657'
const LENS = `M641 657 ${TOP_EDGE} L1672 744 ${BOTTOM_EDGE} Z`
const LEFT_WAVE =
  'M778 416 C800 362 833 310 872 270 C930 212 1010 160 1110 153 C1190 148 1270 155 1345 163 C1272 174 1202 189 1133 213 C1040 247 950 294 872 349 C836 374 805 397 778 416 Z'
const TOP_WAVE =
  'M1240 168 C1300 154 1360 140 1425 134 C1480 129 1530 133 1580 141 L1560 144 C1490 141 1430 149 1362 161 C1320 168 1280 174 1240 181 Z'
const BOTTOM_WAVE =
  'M1222 884 C1310 872 1400 850 1480 826 C1552 804 1615 780 1672 744 L1672 836 C1632 888 1580 909 1508 911 C1410 913 1315 903 1222 884 Z'
const FRAME = '600 110 1072 831'

export function HeroLensClip() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="hero-lens" clipPathUnits="objectBoundingBox">
          <path d={LENS} transform="scale(0.00096899 0.00129032) translate(-640 -130)" />
        </clipPath>
      </defs>
    </svg>
  )
}

export function HeroWaves() {
  return (
    <svg viewBox={FRAME} fill="none" aria-hidden="true" focusable="false" className="hero-waves">
      <defs>
        <linearGradient id="hero-wave-left" gradientUnits="userSpaceOnUse" x1="790" y1="405" x2="1190" y2="165">
          <stop stopColor="#c3e9fd" />
          <stop offset="0.26" stopColor="#8ad6f9" />
          <stop offset="0.6" stopColor="#5cc0f3" />
          <stop offset="1" stopColor="#2aa7ec" />
        </linearGradient>
        <linearGradient id="hero-wave-top" gradientUnits="userSpaceOnUse" x1="1240" y1="170" x2="1580" y2="136">
          <stop stopColor="#9bd6f8" />
          <stop offset="1" stopColor="#e2f4fe" />
        </linearGradient>
        <linearGradient id="hero-wave-bottom" gradientUnits="userSpaceOnUse" x1="1222" y1="890" x2="1672" y2="800">
          <stop stopColor="#8adff9" />
          <stop offset="0.3" stopColor="#5cdaf8" />
          <stop offset="0.72" stopColor="#6ce9fc" />
          <stop offset="1" stopColor="#94f2fd" />
        </linearGradient>
      </defs>
      <path data-wave d={TOP_WAVE} fill="url(#hero-wave-top)" />
      <path data-wave d={LEFT_WAVE} fill="url(#hero-wave-left)" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="4" />
      <path data-wave d={BOTTOM_WAVE} fill="url(#hero-wave-bottom)" />
    </svg>
  )
}

export function HeroOutline() {
  return (
    <svg viewBox={FRAME} fill="none" aria-hidden="true" focusable="false" className="hero-outline">
      <path d={`M1672 744 ${BOTTOM_EDGE} ${TOP_EDGE}`} stroke="#ffffff" strokeWidth="6" strokeLinejoin="round" />
      <path d="M1222 882 C1310 869 1400 847 1478 822 C1550 800 1613 778 1674 742" stroke="#d5f8fd" strokeWidth="9" strokeLinecap="round" />
    </svg>
  )
}
