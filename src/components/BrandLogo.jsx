import React from 'react'

/**
 * Precision typographic brand emblem faithfully matching the real signage:
 * 活力十足 — sleek dark/glacial-white characters with the signature #E87722 Monarch orange 十.
 */
export function BrandLogo({ dark = true, lang = 'en', compact = false }) {
  const mainInk = dark ? '#F7FAFC' : '#0B192C'
  const subInk = dark ? 'rgba(247, 250, 252, 0.65)' : 'rgba(11, 25, 44, 0.6)'

  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3 select-none shrink-0 whitespace-nowrap">
      {/* Exact 活力十足 typographic emblem with #E87722 orange 十 */}
      <div
        className="flex items-center font-medium tracking-tight leading-none whitespace-nowrap"
        style={{ fontFamily: '"Noto Sans SC", sans-serif' }}
        aria-label="活力十足"
      >
        <span
          className="text-[20px] sm:text-[24px] font-light tracking-[-0.04em]"
          style={{ color: mainInk }}
        >
          活力
        </span>
        <span
          className="relative -top-[4px] sm:-top-[5px] mx-[1px] text-[18px] sm:text-[21px] font-semibold"
          style={{
            color: '#E87722',
            textShadow: dark ? '0 0 14px rgba(232, 119, 34, 0.45)' : 'none',
          }}
        >
          十
        </span>
        <span
          className="text-[20px] sm:text-[24px] font-light tracking-[-0.04em]"
          style={{ color: mainInk }}
        >
          足
        </span>
      </div>

      {!compact && (
        <>
          <span
            className="hidden sm:inline-block h-5 w-px"
            style={{ backgroundColor: dark ? 'rgba(255,255,255,0.18)' : 'rgba(8,18,30,0.16)' }}
          />
          <div className="hidden sm:flex flex-col leading-tight">
            <span
              className="text-[11px] font-semibold tracking-[0.22em] uppercase"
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
