const PATHS = {
  arrowRight: 'M5 12h14M13 6l6 6-6 6',
  arrowLeft: 'M19 12H5M11 6l-6 6 6 6',
  arrowUpRight: 'M7 17 17 7M8 7h9v9',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  globe: 'M3 12h18M12 3a14.5 14.5 0 0 1 0 18a14.5 14.5 0 0 1 0-18Z',
  chevronDown: 'm6 9 6 6 6-6',
  check: 'M20 6 9 17l-5-5',
  layers: 'm12 3 9 4.5-9 4.5-9-4.5L12 3Zm-9 9 9 4.5 9-4.5m-18 4.5 9 4.5 9-4.5',
  bolt: 'm13 2-9 12h7l-1 8 10-12h-7l1-8Z',
  shield: 'M12 22s8-3.8 8-11V5l-8-3-8 3v6c0 7.2 8 11 8 11Zm-3-11 2 2 4-4',
  video: 'M3 6h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm14 4 6-4v12l-6-4',
  doctor: 'M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2H4Zm11-3h3m-1.5-1.5v3M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  target: 'M12 2v5m0 10v5M2 12h5m10 0h5m-3 0a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  person: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm5 14H3v-2a6 6 0 0 1 6-6h6a6 6 0 0 1 6 6v2Z',
  group: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3.5-4M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-4a4 4 0 0 1 0 8',
  code: 'm7 6-5 6 5 6m10-12 5 6-5 6m-3-14-4 16',
  mic: 'M12 15a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v7a3 3 0 0 0 3 3Zm-6-4v1a6 6 0 0 0 12 0v-1m-6 7v4m-3 0h6',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  phoneEnd: 'M3 14v-2c0-5 18-5 18 0v2h-5v-2c-2.6-1-5.4-1-8 0v2Z',
  plus: 'M12 5v14M5 12h14',
  info: 'M12 16v-4M12 8h.01',
}

const WITH_CIRCLE = new Set(['globe', 'info'])

export function Icon({ name, size = 20, strokeWidth = 1.75, className = '', ...rest }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...rest}
    >
      {WITH_CIRCLE.has(name) && <circle cx="12" cy="12" r="9" />}
      <path d={PATHS[name]} />
    </svg>
  )
}
