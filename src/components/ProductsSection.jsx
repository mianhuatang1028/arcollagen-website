import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Syringe, FlaskConical, Copy, Check, ArrowUpRight, Lock, Sparkles } from 'lucide-react'

export function ProductsSection({ t, lang = 'en', onSelectTrack, onNavigate }) {
  const [copied, setCopied] = useState(false)

  const handleCopyCode = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('237681-15137-2748').catch(() => {})
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const goInquiry = (trackIdx) => {
    onSelectTrack?.(trackIdx)
    onNavigate?.('inquiry')
  }

  return (
    <section className="relative py-12 lg:py-20 bg-[#FAF8F5] text-[#16202A] hairline-grid">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="max-w-3xl"
        >
          <span className="font-mono text-xs font-medium tracking-[0.22em] text-[#2B5B7E] uppercase">
            {t.products.eyebrow}
          </span>
          <h1 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[48px] font-normal tracking-[-0.015em] leading-[1.14] text-[#0F1720]">
            {t.products.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#4A5868] leading-relaxed font-light">
            {t.products.subtitle}
          </p>
        </motion.div>

        {/* Flagship Dual-Track Commercial Showcase (Warm Translucent Alabaster) */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="mt-14 rounded-3xl glass-warm p-6 sm:p-10 relative overflow-hidden"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 w-[380px] h-[380px] rounded-full bg-[#DCEAF4]/55 blur-[110px]" />

          <div className="relative z-10 pb-8 border-b border-[#16202A]/10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EDF5FA] border border-[#2B5B7E]/15 text-[11px] font-mono tracking-[0.15em] text-[#2B5B7E] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              {t.products.flagshipBanner.badge}
            </span>
            <h2 className="mt-4 font-serif text-2xl sm:text-3xl lg:text-[36px] text-[#0F1720]">
              {t.products.flagshipBanner.title}
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm text-[#4A5868] font-light leading-relaxed">
              {t.products.flagshipBanner.subtitle}
            </p>
          </div>

          <div className="relative z-10 mt-8 grid lg:grid-cols-2 gap-6">
            {/* Offering A: Pure Collagen Implant */}
            <div className="rounded-2xl bg-white/85 border border-[#16202A]/10 p-6 sm:p-7 flex flex-col justify-between hover:border-[#2B5B7E]/35 transition-colors shadow-sm">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#2B5B7E] uppercase">
                    {t.products.flagshipBanner.offeringA.code}
                  </span>
                  <div className="p-2 rounded-xl bg-[#EDF5FA] text-[#2B5B7E]">
                    <Syringe className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-[#0F1720]">
                  {t.products.flagshipBanner.offeringA.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#2B5B7E]">
                  {t.products.flagshipBanner.offeringA.subtitle}
                </p>
                <p className="mt-4 text-sm text-[#4A5868] leading-relaxed font-light">
                  {t.products.flagshipBanner.offeringA.desc}
                </p>

                <dl className="mt-6 space-y-3 border-t border-[#16202A]/10 pt-5">
                  {t.products.flagshipBanner.offeringA.specs.map((s) => (
                    <div key={s.k} className="flex flex-col sm:flex-row sm:justify-between gap-1 text-xs">
                      <dt className="font-mono text-[#6A7886] uppercase">{s.k}</dt>
                      <dd className="font-medium text-[#0F1720] sm:text-right">{s.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <button
                type="button"
                onClick={() => goInquiry(0)}
                className="mt-7 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#16202A] text-[#FAF8F5] text-xs font-medium tracking-wide hover:bg-[#2B5B7E] transition-colors"
              >
                <span>{t.products.flagshipBanner.offeringA.cta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Offering B: High-Solubility Transparent Collagen Raw Material */}
            <div className="rounded-2xl bg-gradient-to-br from-[#EDF5FA]/85 via-white/90 to-[#FAF8F5] border border-[#2B5B7E]/20 p-6 sm:p-7 flex flex-col justify-between hover:border-[#2B5B7E]/45 transition-colors shadow-sm">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#2B5B7E] uppercase">
                    {t.products.flagshipBanner.offeringB.code}
                  </span>
                  <div className="p-2 rounded-xl bg-white text-[#2B5B7E] border border-[#2B5B7E]/15">
                    <FlaskConical className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-[#0F1720]">
                  {t.products.flagshipBanner.offeringB.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#2B5B7E]">
                  {t.products.flagshipBanner.offeringB.subtitle}
                </p>

                {/* Highlighted NMPA Cosmetic Raw Material Submission Code */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white border border-[#2B5B7E]/25 px-4 py-3 shadow-sm">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-[#6A7886]">
                      {t.products.flagshipBanner.offeringB.submissionLabel}
                    </div>
                    <div className="mt-0.5 font-mono text-base sm:text-lg font-semibold tracking-wider text-[#0F1720]">
                      {t.products.flagshipBanner.offeringB.submissionCode}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#EDF5FA] border border-[#16202A]/12 text-[11px] font-mono text-[#16202A] transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>
                      {copied
                        ? lang === 'zh'
                          ? '已复制'
                          : 'COPIED'
                        : lang === 'zh'
                          ? '复制报送码'
                          : 'COPY'}
                    </span>
                  </button>
                </div>

                <p className="mt-4 text-sm text-[#4A5868] leading-relaxed font-light">
                  {t.products.flagshipBanner.offeringB.desc}
                </p>

                <dl className="mt-5 space-y-3 border-t border-[#16202A]/10 pt-5">
                  {t.products.flagshipBanner.offeringB.specs.map((s) => (
                    <div key={s.k} className="flex flex-col sm:flex-row sm:justify-between gap-1 text-xs">
                      <dt className="font-mono text-[#6A7886] uppercase">{s.k}</dt>
                      <dd className="font-medium text-[#0F1720] sm:text-right">{s.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <button
                type="button"
                onClick={() => goInquiry(1)}
                className="mt-7 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#EDF5FA] border border-[#16202A]/18 text-[#0F1720] text-xs font-medium tracking-wide transition-colors"
              >
                <span>{t.products.flagshipBanner.offeringB.cta}</span>
                <ArrowUpRight className="w-4 h-4 text-[#2B5B7E]" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* 3-Column Commercial Product Matrix */}
        <div className="mt-14">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0F1720] tracking-tight">
              {t.products.matrixTitle}
            </h2>
            <span className="font-mono text-xs text-[#6A7886]">
              {lang === 'zh' ? '03 产品线' : '03 COLUMNS'}
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {t.products.cards.map((card, idx) =>
              card.placeholder ? (
                /* Frosted Glass Reserved Clinical R&D Slot */
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: idx * 0.08 }}
                  className="relative rounded-3xl overflow-hidden border border-[#16202A]/12 bg-gradient-to-br from-white/85 via-[#EDF5FA]/60 to-[#F2EFE9]/80 backdrop-blur-2xl p-6 flex flex-col justify-between shadow-glass-warm"
                >
                  <div>
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-[#F7F4EE] via-[#EBF4FA] to-[#E3ECF3] border border-white flex flex-col items-center justify-center p-6 text-center">
                      <img
                        src="/images/optical-molecule-silver.jpg"
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover opacity-35 blur-[2px] scale-105"
                      />
                      <div className="relative z-10 w-14 h-14 rounded-2xl bg-white/85 border border-[#16202A]/10 backdrop-blur-xl flex items-center justify-center text-[#2B5B7E] mb-4 shadow-sm">
                        <Lock className="w-6 h-6" />
                      </div>
                      <span className="relative z-10 font-mono text-[10px] tracking-[0.2em] text-[#0F1720] uppercase px-3 py-1 rounded-full bg-white/85 border border-[#16202A]/10">
                        {card.status}
                      </span>
                      <div className="relative z-10 mt-3 text-xs text-[#4A5868] max-w-[220px] leading-relaxed">
                        {card.subtitle}
                      </div>
                    </div>

                    <div className="mt-5">
                      <span className="font-mono text-[10px] tracking-[0.18em] text-[#6A7886] uppercase">
                        {card.status}
                      </span>
                      <h3 className="mt-1.5 text-lg font-semibold text-[#0F1720] leading-snug">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#4A5868] leading-relaxed font-light">
                        {card.desc}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#16202A]/10 flex flex-wrap gap-1.5">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-white/90 border border-[#16202A]/10 text-[11px] font-mono text-[#4A5868]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: idx * 0.08 }}
                  className="rounded-3xl glass-warm p-6 flex flex-col justify-between group hover:shadow-soft-float transition-all"
                >
                  <div>
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#141D28] border border-[#16202A]/10">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-[#16202A]/10 font-mono text-[10px] tracking-[0.14em] text-[#0F1720] uppercase">
                        {card.status}
                      </span>
                    </div>

                    <div className="mt-5">
                      <h3 className="text-lg font-semibold text-[#0F1720] leading-snug">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#2B5B7E]">{card.subtitle}</p>
                      <p className="mt-2.5 text-sm text-[#4A5868] leading-relaxed font-light">
                        {card.desc}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#16202A]/10 flex flex-wrap gap-1.5">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-[#EDF5FA] border border-[#2B5B7E]/15 text-[11px] font-mono text-[#2B5B7E]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
