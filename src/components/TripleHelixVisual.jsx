import React, { useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

/**
 * Airy, luminous high-key optical showcase powered directly by the ray-traced 3D glass
 * triple-helix visual (图2: /images/science-triple-helix.jpg).
 * Preserves the fresh platinum-silver translucent clarity of 图2 without dark heavy tints.
 */
export function TripleHelixVisual({ lang = 'en' }) {
  const [activeNode, setActiveNode] = useState(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 22 })
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 22 })

  const imgX = useTransform(smoothX, [-0.5, 0.5], [14, -14])
  const imgY = useTransform(smoothY, [-0.5, 0.5], [10, -10])
  const tiltX = useTransform(smoothY, [-0.5, 0.5], [4, -4])
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-5, 5])

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handlePointerLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setActiveNode(null)
  }

  const hotspots = [
    {
      id: 'solvation',
      x: '24%',
      y: '72%',
      title: lang === 'zh' ? '水分子溶剂化层' : 'Water Solvation Shell',
      detail: lang === 'zh' ? '全溶解态 · 0 析出物' : '100% Solvated · 0 Precipitates',
    },
    {
      id: 'helix',
      x: '56%',
      y: '46%',
      title: lang === 'zh' ? '300 kDa 完整三螺旋' : '300 kDa Native Triple-Helix',
      detail: lang === 'zh' ? '[α1(I)]₂α2(I) 天然超螺旋构象' : '[α1(I)]₂α2(I) Intact Supercoil',
    },
    {
      id: 'sites',
      x: '76%',
      y: '24%',
      title: lang === 'zh' ? '活性整合素结合位点' : 'Active Integrin Sites',
      detail: lang === 'zh' ? '高效激活成纤维细胞再生信号' : 'High-Affinity Fibroblast Signaling',
    },
  ]

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-full overflow-hidden rounded-2xl bg-[#EEF2F5] select-none"
      style={{ perspective: 1000 }}
    >
      {/* Ray-Traced 3D Glass Triple-Helix (图2) in fresh airy high-key clarity */}
      <motion.div
        style={{
          x: imgX,
          y: imgY,
          rotateX: tiltX,
          rotateY: tiltY,
        }}
        className="relative w-full h-full will-change-transform"
      >
        <motion.img
          src="/images/science-triple-helix.jpg"
          alt="300 kDa Intact Native Triple-Helix Glass Structure"
          animate={{
            scale: [1.05, 1.11, 1.05],
            x: [-5, 5, -5],
            y: [3, -3, 3],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-full h-full object-cover object-center"
          style={{
            filter: 'brightness(1.16) contrast(1.06)',
          }}
        />

        {/* Delicate glacial-white sunlit sheen to harmonize with warm-alabaster palette */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(250, 248, 245, 0.28) 0%, rgba(217, 234, 245, 0.14) 50%, rgba(255, 255, 255, 0.22) 100%)',
          }}
        />

        {/* Sweeping Translucent Prism Light Beam */}
        <motion.div
          animate={{
            x: ['-120%', '140%'],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: 7.5,
            repeat: Infinity,
            ease: 'easeInOut',
            repeatDelay: 1.5,
          }}
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-2/3 -skew-x-12"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.55) 50%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* Subtle Interactive Optical Hotspots */}
      {hotspots.map((node) => {
        const isOpen = activeNode === node.id
        return (
          <div
            key={node.id}
            style={{ left: node.x, top: node.y }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
            onMouseEnter={() => setActiveNode(node.id)}
            onMouseLeave={() => setActiveNode(null)}
          >
            <button
              type="button"
              onClick={() => setActiveNode(isOpen ? null : node.id)}
              aria-label={node.title}
              className="relative flex items-center justify-center w-6 h-6 focus:outline-none group"
            >
              <span className="absolute inline-flex h-full w-full rounded-full bg-white/80 animate-ping" />
              <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-[#2B5B7E] border-2 border-white shadow-md group-hover:scale-125 transition-transform" />
            </button>

            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur-xl border border-[#16202A]/12 shadow-editorial text-left"
              >
                <div className="text-[11px] font-semibold text-[#0F1720]">{node.title}</div>
                <div className="text-[10px] font-mono text-[#2B5B7E] mt-0.5">{node.detail}</div>
              </motion.div>
            )}
          </div>
        )
      })}
    </div>
  )
}
