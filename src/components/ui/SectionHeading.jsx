export function SectionHeading({ kicker, title, body, align = 'left', tone = 'light', className = '', titleClassName = '', id }) {
  const centered = align === 'center'
  const dark = tone === 'dark'
  return (
    <div className={`${centered ? 'mx-auto text-center' : ''} ${className}`}>
      <p data-reveal className={`kicker ${dark ? 'kicker-light' : ''} ${centered ? 'justify-center' : ''}`}>
        {kicker}
      </p>
      <h2
        id={id}
        data-reveal
        className={`display-2 mt-5 ${dark ? 'text-white' : 'text-ink'} ${centered ? 'mx-auto' : ''} ${titleClassName}`}
      >
        {title}
      </h2>
      {body && (
        <p
          data-reveal
          className={`mt-5 max-w-[620px] text-[16px] leading-[1.75] sm:text-[17px] ${centered ? 'mx-auto' : ''} ${
            dark ? 'text-[#b8c6e3]' : 'text-body'
          }`}
        >
          {body}
        </p>
      )}
    </div>
  )
}
