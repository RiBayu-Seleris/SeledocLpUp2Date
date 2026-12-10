const PATHS = {
  file: 'M6 3h9l4 4v14H6V3Zm9 0v5h4M9 12h7m-7 4h7',
  flask: 'M9 3h6m-5 0v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3M8 15h8',
  building: 'M4 21h16M6 21V5h12v16M10 9h4m-4 4h4m-3 8v-4h2v4',
  arrowRight: 'M5 12h14M13 6l6 6-6 6',
  arrowUpRight: 'M7 17 17 7M8 7h9v9',
  arrowDown: 'M12 5v14M6 13l6 6 6-6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  globe: 'M3 12h18M12 3a14.5 14.5 0 0 1 0 18a14.5 14.5 0 0 1 0-18Z',
  chevronDown: 'm6 9 6 6 6-6',
  check: 'M20 6 9 17l-5-5',
  video: 'M3 7.5A1.5 1.5 0 0 1 4.5 6h9A1.5 1.5 0 0 1 15 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 3 16.5Zm12 3 6-3.5v10L15 13.5',
  mic: 'M9 6a3 3 0 1 1 6 0v6a3 3 0 0 1-6 0V6Zm-3 5v1a6 6 0 0 0 12 0v-1m-6 7v3m-3 0h6',
  phone: 'M3 15v-2c0-2 4-4 9-4s9 2 9 4v2h-5v-3a13 13 0 0 0-8 0v3Z',
  pause: 'M9 5v14m6-14v14',
  play: 'm8 5 11 7-11 7Z',
  heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z',
  plus: 'M12 5v14M5 12h14',
  compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM15.5 8.5l-2 5-5 2 2-5Z',
  layers: 'M12 4 3 9l9 5 9-5ZM3 14l9 5 9-5',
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
