import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Shield, Snowflake, RefreshCw, Play, Pause, Film, Layers } from 'lucide-react'

export function PlatformSection({ t, lang = 'en' }) {
  const [mediaTab, setMediaTab] = useState('video')
  const [temp, setTemp] = useState(4)
  const [isPlaying, setIsPlaying] = useState(true)
  const videoRef = useRef(null)

  const pillarIcons = [Shield, Snowflake, RefreshCw]

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play()
      setIsPlaying(true)
    } else {
      v.pause()
      setIsPlaying(false)
    }
  }

  const whiteness = Math.max(0, Math.min(1, (temp - 20) / 17))
  const stateLabel =
    temp < 25
      ? t.platform.phaseLab.coldLabel
      : temp < 32
        ? t.platform.phaseLab.transitionLabel
        : t.platform.phaseLab.warmLabel

  return (
    <section className="relative py-12 lg:py-20 bg-[#FAF8F5] text-[#16202A] hairline-grid overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="max-w-3xl"
        >
          <span className="font-mono text-xs font-medium tracking-[0.22em] text-[#2B5B7E] uppercase">
            {t.platform.eyebrow}
          </span>
          <h1 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[48px] font-normal tracking-[-0.015em] leading-[1.14] text-[#0F1720]">
            {t.platform.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#4A5868] leading-relaxed font-light">
            {t.platform.subtitle}
          </p>
        </motion.div>

        {/* Three Warm-Glass Pillars */}
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {t.platform.pillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx]
            return (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                className="glass-warm rounded-3xl p-7 flex flex-col justify-between hover:border-[#2B5B7E]/30 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-[0.18em] text-[#2B5B7E]">
                      {pillar.index} / {pillar.tag}
                    </span>
                    <div className="p-2.5 rounded-xl bg-[#EDF5FA] border border-[#2B5B7E]/15 text-[#2B5B7E]">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h2 className="mt-5 text-xl font-semibold text-[#0F1720]">
                    {pillar.title}
                  </h2>
                  <p className="mt-3.5 text-sm text-[#4A5868] leading-relaxed font-light">
                    {pillar.desc}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#16202A]/10 flex flex-wrap gap-2">
                  {pillar.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-3 py-1 rounded-full bg-white/90 border border-[#16202A]/10 text-[11px] font-medium text-[#16202A]"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Reversible Phase-Transition Interactive Lab */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16 }}
          className="mt-14 glass-warm rounded-3xl p-6 sm:p-9"
        >
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="font-mono text-[11px] tracking-[0.16em] text-[#2B5B7E] uppercase">
                  {t.platform.phaseLab.badge}
                </span>
                <div className="inline-flex rounded-full p-1 bg-[#F2EFE9] border border-[#16202A]/10">
                  <button
                    type="button"
                    onClick={() => setMediaTab('video')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                      mediaTab === 'video'
                        ? 'bg-[#16202A] text-[#FAF8F5]'
                        : 'text-[#4A5868] hover:text-[#0F1720]'
                    }`}
                  >
                    <Film className="w-3.5 h-3.5" />
                    <span>{t.platform.phaseLab.tabVideo}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMediaTab('diagram')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                      mediaTab === 'diagram'
                        ? 'bg-[#16202A] text-[#FAF8F5]'
                        : 'text-[#4A5868] hover:text-[#0F1720]'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>{t.platform.phaseLab.tabDiagram}</span>
                  </button>
                </div>
              </div>

              <div className="relative aspect-video rounded-2xl overflow-hidden bg-[#ECE8E0] border border-[#16202A]/10 shadow-editorial">
                {mediaTab === 'video' ? (
                  <>
                    <video
                      ref={videoRef}
                      src="/videos/phase-transition.mp4"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Pause video' : 'Play video'}
                      className="absolute bottom-4 right-4 p-2.5 rounded-full bg-white/85 hover:bg-white border border-[#16202A]/15 text-[#16202A] backdrop-blur-md transition-all shadow-sm"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#16202A]/75 via-[#16202A]/25 to-transparent pr-16">
                      <p className="text-xs text-white/95 leading-relaxed">
                        {t.platform.phaseLab.videoCaption}
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="relative w-full h-full">
                    <img
                      src="/images/phase-transition-diagram.png"
                      alt="Reversible Transparent-to-White Phase Transition Diagram"
                      className="w-full h-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-x-4 bottom-3 grid grid-cols-2 gap-4 text-center">
                      <div className="px-3 py-1.5 rounded-xl bg-white/90 backdrop-blur-md border border-[#16202A]/10 text-[11px] font-mono text-[#0F1720]">
                        {t.platform.phaseLab.diagramLeft}
                      </div>
                      <div className="px-3 py-1.5 rounded-xl bg-white/90 backdrop-blur-md border border-[#16202A]/10 text-[11px] font-mono text-[#0F1720]">
                        {t.platform.phaseLab.diagramRight}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Interactive Thermal Phase Simulator */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#0F1720]">
                  {t.platform.phaseLab.title}
                </h2>
                <p className="mt-3 text-sm text-[#4A5868] leading-relaxed font-light">
                  {t.platform.phaseLab.desc}
                </p>
              </div>

              <div className="rounded-2xl bg-white/90 border border-[#16202A]/10 p-5 shadow-sm">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#6A7886] uppercase">{t.platform.phaseLab.sliderLabel}</span>
                  <span className="text-base font-semibold text-[#2B5B7E]">{temp}°C</span>
                </div>

                {/* Translucent Clear -> Uniform Porcelain White Preview */}
                <div className="mt-4 relative h-20 rounded-xl overflow-hidden border border-[#16202A]/12 flex items-center justify-center">
                  <div
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{
                      background:
                        'radial-gradient(circle at 30% 40%, rgba(186,230,253,0.75), rgba(217,234,245,0.45) 55%, rgba(245,249,252,0.85) 100%)',
                    }}
                  />
                  <div
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{
                      opacity: whiteness,
                      background:
                        'linear-gradient(135deg, #FFFFFF 0%, #F7F5F0 55%, #FFFFFF 100%)',
                    }}
                  />
                  <span className="relative z-10 px-4 py-1.5 rounded-full text-xs font-mono font-medium bg-white/88 text-[#0F1720] border border-[#16202A]/12 shadow-sm">
                    {stateLabel}
                  </span>
                </div>

                <div className="mt-5">
                  <input
                    type="range"
                    min={4}
                    max={37}
                    step={1}
                    value={temp}
                    onChange={(e) => setTemp(Number(e.target.value))}
                    className="w-full optical-slider"
                    aria-label={t.platform.phaseLab.sliderLabel}
                  />
                  <div className="mt-2 flex justify-between text-[11px] font-mono text-[#6A7886]">
                    <button type="button" onClick={() => setTemp(4)} className="hover:text-[#2B5B7E]">
                      {lang === 'zh' ? '4°C 透明态' : '4°C Clear'}
                    </button>
                    <button type="button" onClick={() => setTemp(25)} className="hover:text-[#2B5B7E]">
                      {lang === 'zh' ? '25°C 临界点' : '25°C Threshold'}
                    </button>
                    <button type="button" onClick={() => setTemp(37)} className="hover:text-[#0F1720]">
                      {lang === 'zh' ? '37°C 浓白凝胶' : '37°C White Gel'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
