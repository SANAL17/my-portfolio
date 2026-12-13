'use client'

import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '@/lib/portfolio-data'

const EASE = [0.22, 1, 0.36, 1] as const

// Stripe wipe: tune these to taste
const WIPE_DELAY = 0.3 // seconds after the loader lifts (text is mostly settled by ~0.95s)
const WIPE_DURATION = 1.1
const WIPE_EASE = [0.65, 0, 0.35, 1] as const

// Defined once, used for both the visible stripes and the clip path
// Coordinates are in a 1440 x 1000 space
const STRIPES = [
  'M 790 -120 C 700 35, 735 185, 825 295 C 880 360, 960 410, 1055 475 C 980 385, 900 270, 875 150 C 850 45, 900 -55, 1015 -120 Z',
  'M -100 890 C -20 900, 30 935, 110 1000 L -100 1000 Z',
  'M 320 -150 C 275 80, 340 255, 485 385 C 610 495, 790 570, 1000 675 L 1510 925 L 1510 1080 L 965 850 C 750 755, 560 660, 420 520 C 285 385, 220 180, 255 -150 Z',
  'M -100 490 L -100 580 C 180 710, 450 830, 720 920 C 850 965, 970 1010, 1030 1050 L 1190 1050 C 1050 990, 900 935, 750 875 C 450 755, 170 630, -100 490 Z',
]

const LINES = ['FULL STACK', 'WEB DEVELOPER']

/**
 * Top-to-bottom reveal using transforms only (GPU, no repaint).
 * The outer window slides down from above while the inner content slides up
 * by the same amount, so the content stays still and is uncovered
 * progressively from the top edge to the bottom edge.
 */
function TopDownReveal({
  ready,
  className = '',
  children,
}: {
  ready: boolean
  className?: string
  children: ReactNode
}) {
  const reduce = useReducedMotion()

  const transition = {
    duration: reduce ? 0 : WIPE_DURATION,
    delay: reduce ? 0 : WIPE_DELAY,
    ease: WIPE_EASE,
  }

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      initial={{ y: '-100%' }}
      animate={{ y: ready ? '0%' : '-100%' }}
      transition={transition}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ y: '100%' }}
        animate={{ y: ready ? '0%' : '100%' }}
        transition={transition}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

/**
 * The headline block, rendered twice with identical layout:
 *  - white copy (real, accessible h1)
 *  - black copy (decorative, clipped to the stripes)
 *
 * LCP-safe: opacity is NEVER animated here. The text is painted at full
 * opacity from the very first frame (it sits behind the loader), and only
 * its position animates when the loader lifts.
 */
function Headline({ ready, ink = false }: { ready: boolean; ink?: boolean }) {
  const reduce = useReducedMotion()
  const offset = reduce ? 0 : 40

  const reveal = (delay: number) => ({
    initial: { y: offset },
    animate: { y: ready ? 0 : offset },
    transition: {
      duration: reduce ? 0 : 0.8,
      delay: reduce ? 0 : delay,
      ease: EASE,
    },
  })

  const Title = ink ? 'div' : 'h1'

  return (
    <div className="absolute inset-x-[3.1%] bottom-[8%]">
      <motion.p {...reveal(0)} className="editorial-eyebrow">
        WELCOME TO MY PORTFOLIO
      </motion.p>

      <Title>
        {LINES.map((line, i) => (
          <motion.span key={line} {...reveal(0.08 + i * 0.07)} className="editorial-title">
            {line}
          </motion.span>
        ))}
      </Title>
    </div>
  )
}

export function Hero({ ready }: { ready: boolean }) {
  const reduce = useReducedMotion()

  return (
    <section id="home" className="editorial-hero">
      {/* BRANDING */}
      <div className="absolute left-[3.5%] top-[3%] z-30">
        <a href="#home" className="block">
          <p className="editorial-brand">{profile.name}</p>
          <p className="editorial-location">@ {profile.location}</p>
        </a>
      </div>

      {/* CONTACT BUTTON (small, not an LCP candidate, so the fade is fine) */}
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 15 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: reduce ? 0 : 15 }}
        transition={{ duration: reduce ? 0 : 0.5, ease: 'easeOut' }}
        className="absolute right-[3.5%] top-[3%] z-30"
      >
        <motion.a
          href="#contact"
          whileHover={reduce ? undefined : { scale: 1.04, y: -2 }}
          whileTap={reduce ? undefined : { scale: 0.98 }}
          transition={{ duration: 0.2 }}
          className="hidden rounded-full bg-white px-4 py-2 text-sm font-medium text-black lg:inline-flex"
        >
          Let&apos;s talk
        </motion.a>
      </motion.div>

      {/* WHITE HEADLINE (real h1) */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <Headline ready={ready} />
      </div>

      {/* STRIPES + CLIP PATH DEFINITION: wipe in from top to bottom */}
      <TopDownReveal ready={ready} className="z-20">
        <svg
          viewBox="0 0 1440 1000"
          preserveAspectRatio="none"
          className="editorial-svg"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <clipPath id="editorial-stripe-clip" clipPathUnits="objectBoundingBox">
              {STRIPES.map((d) => (
                <path key={d} d={d} transform="scale(0.000694444 0.001)" />
              ))}
            </clipPath>
          </defs>

          {STRIPES.map((d) => (
            <path key={d} d={d} fill="#ffffff" />
          ))}
        </svg>
      </TopDownReveal>

      {/* BLACK HEADLINE COPY, visible only where it overlaps the stripes.
          Same wipe, same timing, so it never shows without the stripes. */}
      <TopDownReveal ready={ready} className="z-[25]">
        <div className="editorial-ink">
          <Headline ready={ready} ink />
        </div>
      </TopDownReveal>
    </section>
  )
}