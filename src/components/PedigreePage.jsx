import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'

/**
 * Dedicated Page 05 — Academic & Industrial Pedigree
 * Strictly institutional descriptions ONLY (ZERO personal names, ZERO portraits).
 * Incorporates user-approved optical visuals (图1 & 图3) as subtle translucent Swiss editorial headers.
 */
export function PedigreePage({ t }) {
  return (
    <section className="relative py-12 lg:py-20 bg-[#FAF8F5] text-[#16202A] hairline-grid">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <span className="font-mono text-xs font-medium tracking-[0.22em] text-[#2B5B7E] uppercase">
              {t.pedigree.eyebrow}
            </span>
            <h1 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[48px] font-normal tracking-[-0.015em] leading-[1.14] text-[#0F1720]">
              {t.pedigree.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#4A5868] leading-relaxed font-light">
              {t.pedigree.subtitle}
            </p>
          </motion.div>

          {/* Subtle Optical Glass Visual Pair (图1 & 图3) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl glass-warm p-3">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#EEF2F5]">
                <img
                  src="/images/optical-molecule-blue.jpg"
                  alt="Translucent optical molecular glass aesthetic"
                  className="w-full h-full object-cover"
                  style={{ filter: 'brightness(1.08) contrast(1.02)' }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(250,248,245,0.22) 0%, transparent 55%, rgba(250,248,245,0.18) 100%)',
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* 6 Institutional Pedigree Cards (1st: Renmin University of China) */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.pedigree.institutions.map((inst, idx) => (
            <motion.div
              key={inst.code}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className={`rounded-3xl glass-warm p-7 flex flex-col justify-between transition-all hover:shadow-soft-float ${
                idx === 0 ? 'border-[#2B5B7E]/30 bg-gradient-to-br from-white via-[#FAF8F5] to-[#EDF5FA]/60' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#2B5B7E] px-3 py-1 rounded-full bg-[#EDF5FA] border border-[#2B5B7E]/15">
                  {inst.code}
                </span>
                <GraduationCap className="w-5 h-5 text-[#7D8B99]" />
              </div>
              <div className="mt-6">
                <h2 className="text-lg font-semibold text-[#0F1720] leading-snug">
                  {inst.name}
                </h2>
                <p className="mt-2.5 text-sm text-[#4A5868] leading-relaxed font-light">
                  {inst.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
