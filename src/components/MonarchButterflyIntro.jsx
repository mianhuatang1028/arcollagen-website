import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LEFT_WING_SRC = '/images/artist-butterfly-left.png'
const RIGHT_WING_SRC = '/images/artist-butterfly-right.png'

/**
 * Articulated Artist Original Butterfly (`医疗蜕变`)
 * Uses pure 2D `scaleX` wingbeat with explicit inline `aspectRatio` for zero clipping
 * across iOS Safari, WeChat WKWebView, Android Chrome, and Desktop.
 */
export function ArtistButterfly3D({
  className = 'w-[74vw] max-w-[300px] sm:max-w-none sm:w-[480px] lg:w-[640px]',
  flapSpeed = 0.56,
}) {
  return (
    <div
      className={`relative select-none ${className}`}
      style={{ aspectRatio: '1230 / 563' }}
    >
      <motion.img
        src={LEFT_WING_SRC}
        alt="Artist original butterfly left wing"
        draggable={false}
        decoding="sync"
        className="absolute left-0 top-0 w-1/2 h-full block object-contain object-right"
        animate={{ scaleX: [1, 0.48, 1] }}
        transition={{ duration: flapSpeed, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '100% 50%' }}
      />

      <motion.img
        src={RIGHT_WING_SRC}
        alt="Artist original butterfly right wing with geometric molecular triangulation"
        draggable={false}
        decoding="sync"
        className="absolute right-0 top-0 w-1/2 h-full block object-contain object-left"
        animate={{ scaleX: [1, 0.48, 1] }}
        transition={{ duration: flapSpeed, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '0% 50%' }}
      />
    </div>
  )
}

export const MonarchButterflySvg = ArtistButterfly3D

/**
 * Preload-Gated Center-Anchored Opening Flight Choreography:
 * Waits until BOTH wing PNGs are 100% downloaded & decoded in memory BEFORE starting
 * the flight animation — completely preventing progressive/partial scanline drawing
 * on slow mobile networks!
 */
export function MonarchButterflyEntrance({ flightKey = 0 }) {
  const [imagesReady, setImagesReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    const loadImg = (src) =>
      new Promise((resolve) => {
        const img = new Image()
        img.onload = () => {
          if (typeof img.decode === 'function') {
            img.decode().catch(() => {}).finally(resolve)
          } else {
            resolve()
          }
        }
        img.onerror = resolve
        img.src = src
      })

    Promise.all([loadImg(LEFT_WING_SRC), loadImg(RIGHT_WING_SRC)]).then(() => {
      if (!cancelled) setImagesReady(true)
    })

    return () => {
      cancelled = true
    }
  }, [])

  if (!imagesReady) return null

  return (
    <AnimatePresence>
      <motion.div
        key={flightKey}
        className="pointer-events-none fixed inset-0 overflow-hidden flex items-center justify-center"
        style={{ zIndex: 9999, isolation: 'isolate' }}
        initial={{ opacity: 1 }}
        animate={{ opacity: [1, 1, 1, 0] }}
        transition={{ duration: 6.2, times: [0, 0.78, 0.94, 1], ease: 'easeInOut' }}
      >
        {[0, 1, 2, 3, 4].map((idx) => (
          <motion.div
            key={idx}
            initial={{ x: '-95vw', y: '26vh', opacity: 0, scale: 0.5, rotate: 0 }}
            animate={{
              x: ['-95vw', '-18vw', '0vw', '22vw', '95vw'],
              y: ['26vh', '4vh', '0vh', '-14vh', '-42vh'],
              opacity: [0, 0.65, 0.5, 0.35, 0],
              scale: [0.5, 1.1, 0.95, 0.7, 0.3],
              rotate: [0, 40 * (idx + 1), 90 * (idx + 1)],
            }}
            transition={{
              duration: 5.8,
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

        <motion.div
          initial={{
            x: '-95vw',
            y: '22vh',
            rotate: -16,
            scale: 0.78,
            opacity: 0,
          }}
          animate={{
            x: ['-95vw', '-8vw', '0vw', '10vw', '98vw'],
            y: ['22vh', '2vh', '0vh', '-12vh', '-40vh'],
            rotate: [-16, 5, -3, -12, -20],
            scale: [0.78, 1.0, 1.0, 0.92, 0.74],
            opacity: [0, 1, 1, 1, 0],
          }}
          transition={{
            duration: 5.8,
            times: [0, 0.28, 0.54, 0.8, 1],
            ease: [0.22, 0.72, 0.32, 1],
          }}
          style={{ position: 'relative', zIndex: 2 }}
        >
          <ArtistButterfly3D
            className="w-[74vw] max-w-[300px] sm:max-w-none sm:w-[480px] lg:w-[640px]"
            flapSpeed={0.52}
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
