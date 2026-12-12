import React from 'react'

/**
 * Official VI Brand Logo extracted 1:1 from Page 3 of `活力十足公司logo.pdf`.
 * Transparent high-DPI PNG (`#4D4D4D` charcoal + `#E4712F` orange cross 十),
 * rendered with strictly locked aspect ratio.
 */
export function BrandLogo({ dark = false, lang = 'en', compact = false }) {
  const mainInk = dark ? '#F7FAFC' : '#16202A'
  const subInk = dark ? 'rgba(247, 250, 252, 0.68)' : '#6A7886'

  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3 select-none shrink-0 whitespace-nowrap">
      <img
        src="/brand-logo.png"
        alt="活力十足"
        className={`h-8 sm:h-9 w-auto object-contain shrink-0 ${
          dark ? 'brightness-0 invert' : ''
        }`}
        draggable={false}
      />

      {!compact && (
        <>
          <span
            className="hidden sm:inline-block h-5 w-px"
            style={{ backgroundColor: dark ? 'rgba(255,255,255,0.22)' : 'rgba(22,32,42,0.16)' }}
          />
          <div className="hidden sm:flex flex-col leading-tight">
            <span
              className="text-[11px] font-semibold tracking-[0.2em] uppercase"
              style={{ color: mainInk }}
            >
              {lang === 'en' ? 'HUOLISHIZU BIOTECH' : '深圳活力十足生物科技'}
            </span>
            <span className="text-[10px] tracking-[0.12em]" style={{ color: subInk }}>
              {lang === 'en' ? 'PINGSHAN, SHENZHEN' : '中国·深圳坪山'}
            </span>
          </div>
        </>
      )}
    </div>
  )
}
