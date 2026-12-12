import React from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { ROUTES } from '../data/content'

/**
 * Teoxane-inspired Subpage Shell providing consistent warm-ivory top breadcrumb
 * and bottom Next-Chapter editorial navigation for all 6 dedicated subpages.
 */
export function PageShell({ pageId, t, onNavigate, children }) {
  const idx = ROUTES.findIndex((r) => r.id === pageId)
  const nextRoute = ROUTES[(idx + 1) % ROUTES.length]
  const nextChapterMeta = t.home.chapters.find((c) => c.id === nextRoute.id)

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#16202A] pt-24">
      {/* Subtle Top Breadcrumb Bar */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-4">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-[#4A5868] hover:text-[#0F1720] transition-colors group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
          <span>{t.nav.backHome}</span>
        </button>
      </div>

      {/* Main Dedicated Page Content */}
      {children}

      {/* Editorial Next-Chapter Transition Portal */}
      {nextChapterMeta && (
        <div className="border-t border-[#16202A]/10 bg-[#F2EFE9]/70">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <div className="text-xs font-medium tracking-[0.14em] uppercase text-[#6A7886]">
                {t.nav.nextChapter} · <span className="font-mono">{nextChapterMeta.num}</span>
              </div>
              <div className="mt-2 font-serif text-2xl sm:text-3xl font-normal text-[#0F1720]">
                {nextChapterMeta.title}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(nextChapterMeta.id)}
              className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#16202A] text-[#FAF8F5] text-sm font-medium hover:bg-[#2B5B7E] transition-colors self-start sm:self-center group"
            >
              <span>{nextChapterMeta.cta}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
