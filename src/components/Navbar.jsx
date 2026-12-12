import React, { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { BrandLogo } from './BrandLogo'

export function Navbar({ lang, setLang, t, currentPage, onNavigate }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = [
    { id: 'science', label: t.nav.science },
    { id: 'platform', label: t.nav.platform },
    { id: 'products', label: t.nav.products },
    { id: 'qc-gmp', label: t.nav.qc },
    { id: 'pedigree', label: t.nav.pedigree },
    { id: 'inquiry', label: t.nav.inquiry },
  ]

  const go = (pageId) => {
    setMobileOpen(false)
    onNavigate(pageId)
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || currentPage !== 'home'
          ? 'bg-[#FAF8F5]/88 backdrop-blur-2xl border-b border-[#16202A]/[0.08] py-3.5 shadow-[0_8px_32px_-12px_rgba(22,32,42,0.08)]'
          : 'bg-gradient-to-b from-[#FAF8F5]/82 via-[#FAF8F5]/45 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => go('home')}
          className="focus:outline-none text-left"
          aria-label="Home"
        >
          <BrandLogo dark={false} lang={lang} />
        </button>

        {/* Desktop 6-Page Route Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary pages">
          {navItems.map((item) => {
            const active = currentPage === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className={`relative py-1 text-[13px] tracking-wide transition-colors ${
                  active
                    ? 'text-[#0F1720] font-semibold'
                    : 'text-[#4A5868] hover:text-[#0F1720] font-medium'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-1 h-[1.5px] bg-[#16202A] rounded-full" />
                )}
              </button>
            )
          })}
        </nav>

        {/* Right Controls: EN / 中文 Pill Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            className="inline-flex items-center rounded-full p-0.5 bg-white/80 border border-[#16202A]/12 backdrop-blur-md shadow-sm shrink-0"
            role="group"
            aria-label="Language switch"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-3 py-1 rounded-full text-xs font-mono font-medium whitespace-nowrap transition-all ${
                lang === 'en'
                  ? 'bg-[#16202A] text-[#FAF8F5]'
                  : 'text-[#4A5868] hover:text-[#0F1720]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('zh')}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                lang === 'zh'
                  ? 'bg-[#16202A] text-[#FAF8F5]'
                  : 'text-[#4A5868] hover:text-[#0F1720]'
              }`}
            >
              中文
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-full bg-white/80 border border-[#16202A]/10 text-[#16202A]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden mt-3 mx-4 rounded-2xl glass-warm p-5 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => go('home')}
            className={`text-left py-2.5 text-sm border-b border-[#16202A]/10 ${
              currentPage === 'home' ? 'font-semibold text-[#0F1720]' : 'text-[#4A5868]'
            }`}
          >
            {t.nav.home}
          </button>
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              className={`text-left py-2.5 text-sm border-b border-[#16202A]/10 last:border-0 ${
                currentPage === item.id ? 'font-semibold text-[#0F1720]' : 'text-[#4A5868]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
