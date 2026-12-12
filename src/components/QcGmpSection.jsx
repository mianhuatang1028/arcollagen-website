import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Maximize2, X, ShieldCheck } from 'lucide-react'

export function QcGmpSection({ t }) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [lightboxItem, setLightboxItem] = useState(null)

  const filteredMetrics =
    activeFilter === 'all'
      ? t.qc.metrics
      : t.qc.metrics.filter((m) => m.category === activeFilter)

  return (
    <section className="relative py-12 lg:py-20 bg-[#FAF8F5] text-[#16202A] hairline-grid">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-medium tracking-[0.22em] text-[#2B5B7E] uppercase">
              {t.qc.eyebrow}
            </span>
            <h1 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[48px] font-normal tracking-[-0.015em] leading-[1.14] text-[#0F1720]">
              {t.qc.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#4A5868] leading-relaxed font-light">
              {t.qc.subtitle}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="inline-flex flex-wrap sm:flex-nowrap shrink-0 rounded-2xl sm:rounded-full p-1 bg-[#F2EFE9] border border-[#16202A]/10 self-start lg:self-end">
            {t.qc.filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFilter(f.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  activeFilter === f.id
                    ? 'bg-[#16202A] text-[#FAF8F5]'
                    : 'text-[#4A5868] hover:text-[#0F1720]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Analytical QC Benchmark Dashboard Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="mt-10 glass-warm rounded-3xl overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[#16202A]/10 bg-[#F2EFE9]/65">
                  <th className="py-4 px-6 text-[11px] font-mono uppercase tracking-[0.15em] text-[#6A7886]">
                    {t.qc.tableHeaders.parameter}
                  </th>
                  <th className="py-4 px-6 text-[11px] font-mono uppercase tracking-[0.15em] text-[#2B5B7E]">
                    {t.qc.tableHeaders.measured}
                  </th>
                  <th className="py-4 px-6 text-[11px] font-mono uppercase tracking-[0.15em] text-[#6A7886]">
                    {t.qc.tableHeaders.standard}
                  </th>
                  <th className="py-4 px-6 text-[11px] font-mono uppercase tracking-[0.15em] text-[#6A7886] text-right">
                    {t.qc.tableHeaders.status}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#16202A]/[0.07] text-sm">
                {filteredMetrics.map((m) => (
                  <tr key={m.parameter} className="hover:bg-white/60 transition-colors">
                    <td className="py-4 px-6 font-medium text-[#0F1720]">
                      <div>{m.parameter}</div>
                      <div className="mt-2 h-1 w-36 rounded-full bg-[#E7E2D8] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#2B5B7E] to-[#6EA8CE]"
                          style={{ width: `${m.score}%` }}
                        />
                      </div>
                    </td>
                    <td className="py-4 px-6 font-mono text-[#2B5B7E] font-semibold">
                      {m.measured}
                    </td>
                    <td className="py-4 px-6 text-[#4A5868] text-xs sm:text-sm font-light">
                      {m.standard}
                    </td>
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono whitespace-nowrap">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                        <span>{m.status}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Class 100 GMP Stats Strip */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {t.qc.gmpStats.map((st) => (
            <div
              key={st.label}
              className="rounded-2xl bg-white/85 border border-[#16202A]/[0.08] px-5 py-5 shadow-sm"
            >
              <div className="font-mono text-2xl font-semibold text-[#0F1720]">{st.value}</div>
              <div className="mt-1 text-xs text-[#6A7886]">{st.label}</div>
            </div>
          ))}
        </div>

        {/* Corporate Building Exterior & Class 100 GMP Facilities (no "美学"/"画廊") */}
        <div className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-[36px] text-[#0F1720]">
                {t.qc.galleryTitle}
              </h2>
              <p className="mt-1.5 text-sm text-[#4A5868]">{t.qc.gallerySubtitle}</p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#2B5B7E]">
              <ShieldCheck className="w-4 h-4" />
              <span>ISO CLASS 5 · YY/T 0954-2015 · YY/T 0771.1</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {t.qc.gallery.map((item, idx) => (
              <motion.button
                key={item.src}
                type="button"
                onClick={() => setLightboxItem(item)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="group text-left rounded-3xl overflow-hidden glass-warm p-3 hover:shadow-soft-float hover:border-[#2B5B7E]/30 transition-all focus:outline-none"
              >
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#ECE8E0]">
                  <img
                    src={item.src}
                    alt={item.title}
                    className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ${
                      item.coolGrade ? 'gmp-cool-grade' : ''
                    }`}
                  />
                  {item.coolGrade && (
                    <div className="pointer-events-none absolute inset-0 bg-sky-200/15 mix-blend-color" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#16202A]/75 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/88 backdrop-blur-md border border-[#16202A]/10 font-mono text-[10px] tracking-[0.15em] text-[#0F1720] uppercase">
                    {item.tag}
                  </span>
                  <span className="absolute top-3 right-3 p-2 rounded-full bg-white/80 border border-[#16202A]/10 text-[#16202A] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                  <div className="absolute bottom-3 left-4 right-4">
                    <h3 className="text-base font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-xs text-white/85 line-clamp-2 font-light">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[70] bg-[#16202A]/75 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full rounded-3xl bg-[#FAF8F5] border border-white/60 p-4 sm:p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute top-5 right-5 z-10 p-2 rounded-full bg-white/90 border border-[#16202A]/15 text-[#16202A] hover:bg-[#16202A] hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="relative rounded-2xl overflow-hidden bg-[#ECE8E0] max-h-[72vh] flex items-center justify-center">
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  className={`w-full max-h-[72vh] object-contain ${
                    lightboxItem.coolGrade ? 'gmp-cool-grade' : ''
                  }`}
                />
              </div>
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#2B5B7E] uppercase">
                    {lightboxItem.tag}
                  </span>
                  <h4 className="text-lg font-semibold text-[#0F1720]">{lightboxItem.title}</h4>
                </div>
                <p className="text-xs text-[#4A5868] max-w-lg">{lightboxItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
