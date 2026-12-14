export function EcosystemIcon({ product }) {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true" focusable="false">
      {product === 'selica' && (
        <>
          <path d="M24 43C20 38 4 29 4 17 4 5 19 3 24 13 29 3 44 5 44 17c0 12-16 21-20 26Z" />
          <path d="M6 23h11l3-7 4 17 4-13 3 3h10" stroke="white" fill="none" strokeWidth="1.65" strokeLinejoin="round" />
        </>
      )}
      {product === 'selora' && (
        <path d="M24 4c-9 9-9 18 0 26 9-8 9-17 0-26ZM10 11c5 1 8 4 8 9 0 2 1 6 4 10C12 28 7 22 10 11Zm28 0c-5 1-8 4-8 9 0 2-1 6-4 10 10-2 15-8 12-19ZM3 28c8-3 15-1 20 6C14 39 7 35 3 28Zm42 0c-8-3-15-1-20 6 9 5 16 1 20-6Z" />
      )}
      {product === 'selfit' && (
        <>
          <circle cx="35" cy="9" r="4.4" />
          <path d="m29 18-9-4-6 5m15-1 5 7 7-4M29 18l-8 10 8 6-8 8m-1-15-5 8-8 4" fill="none" stroke="currentColor" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m27 14 5 4-8 13-6-3z" />
        </>
      )}
    </svg>
  )
}
