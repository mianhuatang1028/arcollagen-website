import React from 'react'
import { BrandLogo } from './BrandLogo'

export function Footer({ t, lang, onNavigate }) {
  const quickLinks = [
    { id: 'science', label: t.nav.science },
    { id: 'platform', label: t.nav.platform },
    { id: 'products', label: t.nav.products },
    { id: 'qc-gmp', label: t.nav.qc },
    { id: 'pedigree', label: t.nav.pedigree },
    { id: 'inquiry', label: t.nav.inquiry },
  ]

  return (
    <footer className="bg-[#F2EFE9] border-t border-[#16202A]/10 py-12 text-[#4A5868]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="space-y-2.5">
          <button type="button" onClick={() => onNavigate('home')} className="text-left">
            <BrandLogo dark={false} lang={lang} />
          </button>
          <p className="text-xs text-[#6A7886]">{t.footer.note}</p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[#4A5868]">
          {quickLinks.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="hover:text-[#0F1720] transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="text-xs space-y-1 lg:text-right">
          <div className="font-mono text-[#16202A]">{t.footer.location}</div>
          <div className="font-mono text-[#4A5868]">
            +86-17722540677 · sales@huolitech.com.cn
          </div>
          <div className="text-[#6A7886]">{t.footer.copyright}</div>
        </div>
      </div>
    </footer>
  )
}
