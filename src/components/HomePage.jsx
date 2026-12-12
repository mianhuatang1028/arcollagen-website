import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowDown, Sparkles } from 'lucide-react'
import { ArtistButterfly3D } from './MonarchButterflyIntro'

/**
 * Teoxane-Inspired Editorial Home Page
 * 1. Full-bleed luminous warm-alabaster hero showcasing crystal-clear transparent collagen syringes
 *    (`hero-transparent-array.jpg`) with industry positioning badge:
 *    "医美 · 抗衰 · 骨科 · 器官修复 · 器官再造" / "Medical Aesthetics · Anti-Aging · Orthopedics · Organ Repair · Organ Regeneration"
 * 2. Compact Responsive 6-Chapter Portal Grid (Title-Only — ZERO verbose descriptions):
 *    - Desktop (md+): Strictly 2 rows × 3 columns (`grid-cols-1 md:grid-cols-3`)
 *    - Mobile (<md): Stacked vertically as 6 clean cards (`grid-cols-1`)
 */
export function HomePage({ t, lang, onNavigate, onReplayButterfly }) {
  return (
    <div className="bg-[#FAF8F5] text-[#16202A]">
      {/* FULL-BLEED HIGH-KEY EDITORIAL HERO */}
      <section className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 overflow-hidden bg-[#F7F4EE]">
        {/* Full-Bleed Macro Transparent Collagen Syringe Array */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <motion.img
            src="/images/hero-transparent-array.jpg"
            alt="Full-bleed macro transparent high-solubility 300 kDa collagen pre-filled syringes"
            initial={{ scale: 1.05, opacity: 0.85 }}
            animate={{ scale: [1.02, 1.05, 1.02], opacity: 1 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-full object-cover object-right sm:object-center"
          />
          {/* Whisper-soft warm alabaster veil on the left for crisp dark typography */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(250,248,245,0.92) 0%, rgba(250,248,245,0.74) 40%, rgba(250,248,245,0.12) 70%, rgba(250,248,245,0) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(250,248,245,0.35) 0%, transparent 25%, transparent 76%, rgba(250,248,245,0.94) 100%)',
            }}
          />
        </div>

        {/* Restrained Swiss Luxury Typography */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 my-auto pt-6 sm:pt-10">
          <div className="max-w-xl">
            {/* Industry Focus Statement Badge */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/82 border border-[#16202A]/12 backdrop-blur-md shadow-sm"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E87722] shrink-0" />
              <span className="text-[11px] sm:text-xs font-medium tracking-[0.14em] text-[#16202A]">
                {t.home.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12 }}
              className="mt-7 text-4xl sm:text-5xl lg:text-[62px] tracking-[-0.025em] leading-[1.08] text-[#0F1720]"
            >
              <span
                className={`block ${
                  lang === 'en'
                    ? 'font-serif italic font-normal text-[48px] sm:text-[62px] lg:text-[72px]'
                    : 'font-light'
                }`}
              >
                {t.home.titleLine1}
              </span>
              <span className="block mt-2 font-medium text-[#16202A] text-3xl sm:text-4xl lg:text-[42px] leading-[1.2]">
                {t.home.titleLine2}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.22 }}
              className="mt-6 text-sm sm:text-base text-[#4A5868] leading-relaxed font-light max-w-lg"
            >
              {t.home.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.32 }}
              className="mt-9 flex flex-col items-start gap-2.5 sm:gap-3"
            >
              {/* Row 1: Two primary buttons always side-by-side on one row */}
              <div className="flex items-center gap-2.5 sm:gap-3.5 w-full sm:w-auto flex-nowrap">
                <button
                  type="button"
                  onClick={() => onNavigate('science')}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-4 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#16202A] text-[#FAF8F5] text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap hover:bg-[#2B5B7E] transition-colors shadow-[0_12px_28px_-10px_rgba(22,32,42,0.35)]"
                >
                  <span>{t.home.ctaPrimary}</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-full bg-white/82 hover:bg-white border border-[#16202A]/12 backdrop-blur-md text-xs sm:text-sm font-medium text-[#16202A] whitespace-nowrap transition-colors"
                >
                  <span>{t.home.ctaSecondary}</span>
                </button>
              </div>

              {/* Row 2: Replay Butterfly cleanly below on its own line */}
              <button
                type="button"
                onClick={onReplayButterfly}
                className="inline-flex items-center gap-1.5 px-2 py-1.5 rounded-full text-[11px] font-mono text-[#6A7886] hover:text-[#E87722] transition-colors"
                title={t.nav.replayButterfly}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#E87722]" />
                <span>{t.nav.replayButterfly}</span>
              </button>
            </motion.div>
          </div>
        </div>

        {/* Bottom Translucent Warm-White Metrics Strip */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 mt-10">
          <div className="glass-translucent rounded-2xl sm:rounded-3xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#16202A]/10">
            {t.home.metrics.map((m, idx) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.36 + idx * 0.08 }}
                className="py-3 md:py-0 md:px-6 first:pt-0 first:md:pl-2 last:pb-0 flex items-baseline justify-between md:block"
              >
                <div className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F1720]">
                  {m.value}
                </div>
                <div className="mt-1 text-xs sm:text-sm font-medium text-[#2B5B7E]">
                  {m.label}
                </div>
                <div className="hidden md:block mt-0.5 text-xs text-[#6A7886]">{m.detail}</div>
              </motion.div>
            ))}
          </div>

          <a
            href="#chapters"
            className="mt-6 flex items-center justify-center gap-2 text-[11px] font-mono tracking-[0.22em] uppercase text-[#6A7886] hover:text-[#16202A] transition-colors"
          >
            <span>01 — 06</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </div>
      </section>

      {/* COMPACT RESPONSIVE 6-CHAPTER PORTALS (TITLE ONLY · 2×3 DESKTOP / 6×1 MOBILE) */}
      <section id="chapters" className="relative py-16 sm:py-20 lg:py-24 bg-[#FAF8F5] hairline-grid">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Minimal Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12"
          >
            <div>
              <span className="font-mono text-[11px] font-medium tracking-[0.24em] text-[#2B5B7E] uppercase">
                {t.home.chaptersEyebrow}
              </span>
              <h2 className="mt-2.5 font-serif text-3xl sm:text-4xl font-normal tracking-[-0.015em] text-[#0F1720]">
                {t.home.chaptersTitle}
              </h2>
            </div>
          </motion.div>

          {/* Responsive Grid: Mobile = 6 vertical stacked cards (grid-cols-1); Desktop = 2 rows × 3 columns (md:grid-cols-3) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {t.home.chapters.map((chapter, idx) => (
              <motion.article
                key={chapter.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.55, delay: (idx % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => onNavigate(chapter.id)}
                className="group cursor-pointer rounded-[22px] glass-warm p-3 sm:p-3.5 hover:shadow-soft-float hover:border-[#2B5B7E]/30 transition-all duration-500 flex flex-col"
              >
                {/* Visual Preview */}
                <div className="relative aspect-[16/10] rounded-[16px] overflow-hidden bg-[#ECE8E0]">
                  {chapter.mediaType === 'video' ? (
                    <video
                      src={chapter.video}
                      poster={chapter.image}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700"
                    />
                  ) : (
                    <img
                      src={chapter.image}
                      alt={chapter.title}
                      className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700"
                    />
                  )}
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#FAF8F5]/88 backdrop-blur-md border border-[#16202A]/10 font-mono text-[10px] font-medium text-[#0F1720]">
                    {chapter.num}
                  </span>
                  {chapter.butterflyEcho && (
                    <div className="pointer-events-none absolute top-2.5 right-3 opacity-90 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-700">
                      <ArtistButterfly3D className="w-20" flapSpeed={0.7} />
                    </div>
                  )}
                </div>

                {/* Title-Only Footer Bar (Zero Descriptive Paragraph) */}
                <div className="mt-4 px-2 pb-1.5 flex items-center justify-between gap-3">
                  <h3 className="font-serif text-xl sm:text-2xl text-[#0F1720] tracking-tight group-hover:text-[#2B5B7E] transition-colors">
                    {chapter.title}
                  </h3>
                  <span className="w-8 h-8 rounded-full border border-[#16202A]/15 group-hover:border-[#2B5B7E] group-hover:bg-[#2B5B7E] group-hover:text-white flex items-center justify-center text-[#16202A] transition-all shrink-0">
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
