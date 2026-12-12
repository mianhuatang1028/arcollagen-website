import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * Monumental 3D Articulated Artist Original Butterfly (`医疗蜕变`)
 * Built directly from the pixel-exact transparent PNGs extracted from the original bespoke
 * Olympic / Bird's Nest artist artwork installed on the corporate headquarters facade:
 * - Left Wing: `/images/artist-butterfly-left.png`
 * - Right Wing (with white geometric molecular triangulation): `/images/artist-butterfly-right.png`
 * Both halves flap independently along the central thorax hinge in true 3D perspective.
 */
export function ArtistButterfly3D({
  className = 'w-[340px] sm:w-[540px] lg:w-[680px]',
  flapSpeed = 0.56,
}) {
  return (
    <div
      className={`relative aspect-[1230/563] select-none ${className}`}
      style={{ perspective: 1400, transformStyle: 'preserve-3d' }}
    >
      {/* Left Original Artist Wing */}
      <motion.div
        className="absolute left-0 top-0 w-1/2 h-full"
        animate={{ rotateY: [8, 54, 8] }}
        transition={{ duration: flapSpeed, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '100% 50%', backfaceVisibility: 'visible' }}
      >
        <img
          src="/images/artist-butterfly-left.png"
          alt="Artist original butterfly left wing"
          draggable={false}
          className="w-full h-full object-contain object-right"
        />
      </motion.div>

      {/* Right Original Artist Wing with Molecular Geometric Triangulation */}
      <motion.div
        className="absolute right-0 top-0 w-1/2 h-full"
        animate={{ rotateY: [-8, -54, -8] }}
        transition={{ duration: flapSpeed, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '0% 50%', backfaceVisibility: 'visible' }}
      >
        <img
          src="/images/artist-butterfly-right.png"
          alt="Artist original butterfly right wing with geometric molecular triangulation"
          draggable={false}
          className="w-full h-full object-contain object-left"
        />
      </motion.div>
    </div>
  )
}

// Keep alias export for any existing imports
export const MonarchButterflySvg = ArtistButterfly3D

/**
 * Monumental Opening Flight Choreography:
 * The large, unmistakable original artist butterfly sweeps gracefully INTO view from bottom-left,
 * rises dramatically across the center of the full-bleed transparent collagen hero with luminous
 * trailing geometric molecular triangles, then glides majestically OUT toward upper-right.
 */
export function MonarchButterflyEntrance({ flightKey = 0 }) {
  return (
    <AnimatePresence>
      <motion.div
        key={flightKey}
        className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
        initial={{ opacity: 1 }}
        animate={{ opacity: [1, 1, 1, 0] }}
        transition={{ duration: 6.4, times: [0, 0.78, 0.94, 1], ease: 'easeInOut' }}
      >
        {/* Luminous trailing geometric triangles echoing the right wing's molecular dissolution */}
        {[0, 1, 2, 3, 4, 5].map((idx) => (
          <motion.div
            key={idx}
            initial={{ x: '-18vw', y: '72vh', opacity: 0, scale: 0.45, rotate: 0 }}
            animate={{
              x: ['-18vw', '22vw', '50vw', '80vw', '118vw'],
              y: ['72vh', '40vh', '44vh', '18vh', '-4vh'],
              opacity: [0, 0.65, 0.5, 0.35, 0],
              scale: [0.45, 1.15, 0.95, 0.7, 0.3],
              rotate: [0, 40 * (idx + 1), 90 * (idx + 1)],
            }}
            transition={{
              duration: 5.9,
              delay: 0.16 + idx * 0.12,
              ease: [0.22, 0.61, 0.36, 1],
            }}
            className="absolute w-5 h-5 sm:w-7 sm:h-7"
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

        {/* Monumental Original Artist Butterfly */}
        <motion.div
          initial={{
            x: '-38vw',
            y: '62vh',
            rotate: -22,
            scale: 0.78,
            opacity: 0,
          }}
          animate={{
            x: ['-38vw', '14vw', '36vw', '68vw', '118vw'],
            y: ['62vh', '22vh', '28vh', '8vh', '-18vh'],
            rotate: [-22, 10, -6, -18, -26],
            scale: [0.78, 1.06, 1.0, 0.88, 0.68],
            opacity: [0, 1, 1, 1, 0],
          }}
          transition={{
            duration: 6.0,
            times: [0, 0.3, 0.58, 0.84, 1],
            ease: [0.22, 0.72, 0.32, 1],
          }}
          className="absolute drop-shadow-[0_28px_42px_rgba(22,32,42,0.24)]"
        >
          <ArtistButterfly3D
            className="w-[340px] sm:w-[520px] lg:w-[680px]"
            flapSpeed={0.52}
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
