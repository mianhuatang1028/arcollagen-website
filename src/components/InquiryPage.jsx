import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Shield, Copy, Check, ArrowUpRight } from 'lucide-react'

/**
 * Dedicated Page 06 — Executive Business Inquiry & Direct Contact
 * Clean, form-free Swiss concierge contact page.
 */
export function InquiryPage({ t, lang }) {
  const [copiedKey, setCopiedKey] = useState(null)

  const handleCopy = (key, value) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {})
    }
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 1800)
  }

  return (
    <section className="relative py-12 lg:py-20 bg-[#FAF8F5] text-[#16202A] hairline-grid">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Heading & Direct Contact */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6"
          >
            <span className="text-xs font-medium tracking-[0.14em] text-[#2B5B7E] uppercase">
              {t.inquiry.eyebrow}
            </span>
            <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.015em] leading-[1.18] text-[#0F1720]">
              {t.inquiry.title}
            </h1>
            <p className="mt-5 text-sm sm:text-[15px] text-[#4A5868] leading-relaxed max-w-xl">
              {t.inquiry.subtitle}
            </p>

            <div className="mt-9 space-y-4">
              <div className="glass-warm rounded-3xl p-6 sm:p-7 space-y-5">
                <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#2B5B7E]">
                  {t.inquiry.sidebar.contactLabel}
                </div>

                {/* Direct Phone Row */}
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#16202A]/10">
                  <a
                    href={`tel:${t.inquiry.sidebar.phoneValue}`}
                    className="flex items-center gap-3.5 group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-[#EDF5FA] border border-[#2B5B7E]/15 flex items-center justify-center text-[#2B5B7E] shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-xs text-[#6A7886]">
                        {lang === 'zh' ? '商务专线' : 'Direct Line'}
                      </div>
                      <div className="mt-0.5 font-mono text-lg font-semibold text-[#0F1720] group-hover:text-[#2B5B7E] transition-colors">
                        {t.inquiry.sidebar.phoneValue}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', t.inquiry.sidebar.phoneValue)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#EDF5FA] border border-[#16202A]/12 text-xs font-medium text-[#16202A] transition-colors shrink-0"
                  >
                    {copiedKey === 'phone' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {copiedKey === 'phone'
                        ? lang === 'zh'
                          ? '已复制'
                          : 'Copied'
                        : lang === 'zh'
                          ? '复制'
                          : 'Copy'}
                    </span>
                  </button>
                </div>

                {/* Direct Email Row */}
                <div className="flex items-center justify-between gap-4">
                  <a
                    href={`mailto:${t.inquiry.sidebar.emailValue}`}
                    className="flex items-center gap-3.5 group min-w-0"
                  >
                    <span className="w-10 h-10 rounded-xl bg-[#EDF5FA] border border-[#2B5B7E]/15 flex items-center justify-center text-[#2B5B7E] shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs text-[#6A7886]">
                        {lang === 'zh' ? '官方商务邮箱' : 'Official Email'}
                      </div>
                      <div className="mt-0.5 font-mono text-base font-semibold text-[#0F1720] group-hover:text-[#2B5B7E] transition-colors truncate">
                        {t.inquiry.sidebar.emailValue}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', t.inquiry.sidebar.emailValue)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#EDF5FA] border border-[#16202A]/12 text-xs font-medium text-[#16202A] transition-colors shrink-0"
                  >
                    {copiedKey === 'email' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {copiedKey === 'email'
                        ? lang === 'zh'
                          ? '已复制'
                          : 'Copied'
                        : lang === 'zh'
                          ? '复制'
                          : 'Copy'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="glass-warm rounded-2xl p-5 flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#2B5B7E] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-[#6A7886]">
                      {t.inquiry.sidebar.locationLabel}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#0F1720]">
                      {t.inquiry.sidebar.locationValue}
                    </div>
                  </div>
                </div>

                <div className="glass-warm rounded-2xl p-5 flex items-start gap-3.5">
                  <Shield className="w-5 h-5 text-[#2B5B7E] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-[#6A7886]">
                      {t.inquiry.sidebar.standardsLabel}
                    </div>
                    <div className="mt-1 text-xs font-medium text-[#16202A] leading-relaxed">
                      {t.inquiry.sidebar.standardsValue}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Corporate Reception & Partnership Scope */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="glass-warm rounded-3xl p-4">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#ECE8E0]">
                <img
                  src="/images/entrance-facade.jpg"
                  alt={t.brand.company}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="glass-warm rounded-3xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#16202A]/10">
                <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#2B5B7E]">
                  {lang === 'zh' ? '合作方向' : 'Partnership Scope'}
                </span>
                <a
                  href={`mailto:${t.inquiry.sidebar.emailValue}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#0F1720] hover:text-[#2B5B7E] transition-colors"
                >
                  <span>{lang === 'zh' ? '发送邮件' : 'Send Email'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <ul className="mt-4 divide-y divide-[#16202A]/[0.07]">
                {t.inquiry.tracks.map((track, i) => (
                  <li
                    key={track}
                    className="py-3 flex items-center gap-3 text-sm text-[#16202A]"
                  >
                    <span className="font-mono text-xs text-[#2B5B7E]">
                      0{i + 1}
                    </span>
                    <span>{track}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
