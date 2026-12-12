import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, MinusCircle, Atom } from 'lucide-react'
import { TripleHelixVisual } from './TripleHelixVisual'

export function ScienceSection({ t, lang = 'en' }) {
  return (
    <section className="relative py-12 lg:py-20 bg-[#FAF8F5] text-[#16202A] hairline-grid">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="max-w-3xl"
        >
          <span className="font-mono text-xs font-medium tracking-[0.22em] text-[#2B5B7E] uppercase">
            {t.science.eyebrow}
          </span>
          <h1 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[48px] font-normal tracking-[-0.015em] leading-[1.14] text-[#0F1720]">
            {t.science.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#4A5868] leading-relaxed font-light">
            {t.science.subtitle}
          </p>
        </motion.div>

        {/* Main 12-Col Layout: Airy Light-Framed 图2 Optical Showcase + Comparison Table */}
        <div className="mt-14 grid lg:grid-cols-12 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="lg:col-span-5 rounded-3xl glass-warm p-6 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDF5FA] border border-[#2B5B7E]/15 text-[10px] font-mono tracking-[0.14em] text-[#2B5B7E] uppercase">
                <Atom className="w-3.5 h-3.5" />
                <span>{t.science.visualizerBadge}</span>
              </div>
            </div>

            <div className="relative my-4 h-[330px] sm:h-[360px] w-full rounded-2xl overflow-hidden border border-[#16202A]/10">
              <TripleHelixVisual lang={lang} />

              <div className="pointer-events-none absolute bottom-3 inset-x-3.5 z-10 flex items-center justify-between gap-3 text-[11px] font-mono">
                <span className="px-2.5 py-1 rounded-full bg-white/88 backdrop-blur-md border border-[#16202A]/10 text-[#0F1720] whitespace-nowrap shadow-sm">
                  [α1(I)]₂α2(I) · 300 kDa
                </span>
                <span className="hidden sm:inline px-2.5 py-1 rounded-full bg-white/80 backdrop-blur-md border border-[#16202A]/10 text-[#4A5868] truncate text-right">
                  {t.science.visualizerHint}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {t.science.callouts.map((c) => (
                <div
                  key={c.title}
                  className="rounded-xl bg-white/80 border border-[#16202A]/[0.07] px-4 py-3"
                >
                  <div className="text-xs font-semibold text-[#0F1720]">{c.title}</div>
                  <div className="mt-0.5 text-xs text-[#4A5868] leading-relaxed">{c.desc}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Scientific Comparison Matrix */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14 }}
            className="lg:col-span-7 rounded-3xl glass-warm p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#16202A]/10">
                    <th className="pb-4 pr-4 text-[11px] font-mono uppercase tracking-[0.14em] text-[#6A7886] w-[24%]">
                      {t.science.tableHeaders.dimension}
                    </th>
                    <th className="pb-4 px-4 text-[11px] font-mono uppercase tracking-[0.14em] text-[#2B5B7E] bg-[#EDF5FA]/80 rounded-t-xl w-[40%]">
                      {t.science.tableHeaders.native}
                    </th>
                    <th className="pb-4 pl-4 text-[11px] font-mono uppercase tracking-[0.14em] text-[#6A7886] w-[36%]">
                      {t.science.tableHeaders.recombinant}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#16202A]/[0.07] text-sm">
                  {t.science.comparisons.map((row) => (
                    <tr key={row.dimension} className="align-top">
                      <td className="py-4 pr-4 font-semibold text-[#0F1720] text-[13px]">
                        {row.dimension}
                      </td>
                      <td className="py-4 px-4 bg-[#EDF5FA]/45 text-[#16202A] text-[13px] leading-relaxed">
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#2B5B7E] shrink-0 mt-0.5" />
                          <span>{row.native}</span>
                        </div>
                      </td>
                      <td className="py-4 pl-4 text-[#6A7886] text-[13px] leading-relaxed">
                        <div className="flex items-start gap-2">
                          <MinusCircle className="w-4 h-4 text-[#9AA6B2] shrink-0 mt-0.5" />
                          <span>{row.recombinant}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
