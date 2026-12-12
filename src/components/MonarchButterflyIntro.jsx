import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * Monumental Articulated Artist Original Butterfly (`医疗蜕变`)
 * Built directly from the pixel-exact transparent PNGs extracted from the original bespoke
 * Olympic / Bird's Nest artist artwork installed on the corporate headquarters facade:
 * - Left Wing: `/images/artist-butterfly-left.png`
 * - Right Wing (with white geometric molecular triangulation): `/images/artist-butterfly-right.png`
 *
 * Uses smooth 2D perspective wingbeat (`scaleX` + subtle `skewY`) instead of `preserve-3d`
 * `rotateY` to completely eliminate iOS Safari / WeChat WebView 3D plane-intersection clipping
 * (where only the top wingtip could be seen on mobile).
 */
export function ArtistButterfly3D({
  className = 'w-[74vw] max-w-[310px] sm:max-w-none sm:w-[480px] lg:w-[660px]',
  flapSpeed = 0.56,
}) {
  return (
    <div
      className={`relative select-none ${className}`}
      style={{ aspectRatio: '1230 / 563' }}
    >
      {/* Left Original Artist Wing */}
      <motion.div
        className="absolute left-0 top-0 w-1/2 h-full will-change-transform"
        animate={{
          scaleX: [1, 0.44, 1],
          skewY: [0, -7, 0],
        }}
        transition={{ duration: flapSpeed, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '100% 50%' }}
      >
        <img
          src="/images/artist-butterfly-left.png"
          alt="Artist original butterfly left wing"
          draggable={false}
          className="w-full h-full block object-contain object-right"
        />
      </motion.div>

      {/* Right Original Artist Wing with Molecular Geometric Triangulation */}
      <motion.div
        className="absolute right-0 top-0 w-1/2 h-full will-change-transform"
        animate={{
          scaleX: [1, 0.44, 1],
          skewY: [0, 7, 0],
        }}
        transition={{ duration: flapSpeed, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '0% 50%' }}
      >
        <img
          src="/images/artist-butterfly-right.png"
          alt="Artist original butterfly right wing with geometric molecular triangulation"
          draggable={false}
          className="w-full h-full block object-contain object-left"
        />
      </motion.div>
    </div>
  )
}

// Keep alias export for any existing imports
export const MonarchButterflySvg = ArtistButterfly3D

/**
 * Center-Anchored Opening Flight Choreography (100% unclipped on iOS Safari, WeChat, Android & Desktop):
 * Sweeps smoothly from bottom-left, glides dead-center across the viewport so the FULL
 * wingspan is completely visible on phones and desktop, then exits toward upper-right.
 */
export function MonarchButterflyEntrance({ flightKey = 0 }) {
  return (
    <AnimatePresence>
      <motion.div
        key={flightKey}
        className="pointer-events-none fixed inset-0 z-[60] overflow-hidden flex items-center justify-center"
        initial={{ opacity: 1 }}
        animate={{ opacity: [1, 1, 1, 0] }}
        transition={{ duration: 6.4, times: [0, 0.8, 0.94, 1], ease: 'easeInOut' }}
      >
        {/* Luminous trailing geometric triangles echoing the right wing's molecular dissolution */}
        {[0, 1, 2, 3, 4, 5].map((idx) => (
          <motion.div
            key={idx}
            initial={{ x: '-95vw', y: '28vh', opacity: 0, scale: 0.45, rotate: 0 }}
            animate={{
              x: ['-95vw', '-18vw', '0vw', '22vw', '95vw'],
              y: ['28vh', '4vh', '0vh', '-14vh', '-42vh'],
              opacity: [0, 0.65, 0.5, 0.35, 0],
              scale: [0.45, 1.1, 0.95, 0.7, 0.3],
              rotate: [0, 40 * (idx + 1), 90 * (idx + 1)],
            }}
            transition={{
              duration: 5.9,
              delay: 0.16 + idx * 0.12,
              ease: [0.22, 0.61, 0.36, 1],
            }}
            className="absolute w-4 h-4 sm:w-6 sm:h-6"
          >
            <svg viewBox="0 0 24 24" className="w-full h-full">
              <polygon
                points="12,2 22,20 2,20"
                fill="rgba(255,255,255,0.22)"
                stroke={idx % 2 === 0 ? '#E87722' : '#FFFFFF'}
                strokeWidth="1.5"
                strokeOpacity="0.82"
              />
            </svg>
          </motion.div>
        ))}

        {/* Monumental Original Artist Butterfly — flat 2D compositor layer for zero clipping */}
        <motion.div
          initial={{
            x: '-95vw',
            y: '24vh',
            rotate: -18,
            scale: 0.76,
            opacity: 0,
          }}
          animate={{
            x: ['-95vw', '-10vw', '0vw', '12vw', '98vw'],
            y: ['24vh', '2vh', '0vh', '-12vh', '-42vh'],
            rotate: [-18, 6, -4, -14, -22],
            scale: [0.76, 1.0, 1.0, 0.9, 0.72],
            opacity: [0, 1, 1, 1, 0],
          }}
          transition={{
            duration: 6.0,
            times: [0, 0.28, 0.54, 0.8, 1],
            ease: [0.22, 0.72, 0.32, 1],
          }}
          style={{ filter: 'drop-shadow(0 18px 28px rgba(22,32,42,0.18))' }}
        >
          <ArtistButterfly3D
            className="w-[74vw] max-w-[310px] sm:max-w-none sm:w-[480px] lg:w-[660px]"
            flapSpeed={0.52}
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
