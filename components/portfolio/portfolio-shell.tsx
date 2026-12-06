'use client'

import { useCallback, useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { Loader } from './loader'
import { Navbar } from './navbar'
import { Hero } from './hero'
import { About } from './about'
import { Skills } from './skills'
import { ExperienceSection } from './experience'
import { Contact } from './contact'
import { Footer } from './footer'

const ENABLE_CURSOR_GLOW = false // set true if you want it back

/**
 * Pauses infinite CSS animations while their element is off-screen.
 * Targets .about-background and anything with data-pause-offscreen.
 */
function PauseOffscreenAnimations() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('.about-background, [data-pause-offscreen]')
    if (!targets.length) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ;(entry.target as HTMLElement).style.animationPlayState = entry.isIntersecting
            ? 'running'
            : 'paused'
        }
      },
      { rootMargin: '150px' },
    )

    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return null
}

/**
 * Cheap cursor glow: a pre-painted gradient moved with transform only.
 * No repaint, no gradient-string rebuilding.
 */
function CursorGlow() {
  const reduce = useReducedMotion()
  const x = useMotionValue(-600)
  const y = useMotionValue(-600)
  const sx = useSpring(x, { stiffness: 150, damping: 30, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 150, damping: 30, mass: 0.4 })

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX - 250)
      y.set(e.clientY - 250)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [x, y])

  if (reduce) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 hidden size-[500px] md:block"
      style={{
        x: sx,
        y: sy,
        background: 'radial-gradient(circle, rgb(255 255 255 / 0.07), transparent 60%)',
        willChange: 'transform',
      }}
    />
  )
}

export function PortfolioShell() {
  const [ready, setReady] = useState(false)
  const handleDone = useCallback(() => setReady(true), [])

  return (
    <>
      <Loader onDone={handleDone} />
      <PauseOffscreenAnimations />
      {ENABLE_CURSOR_GLOW && <CursorGlow />}
      <Navbar ready={ready} />
      <main className="relative overflow-x-clip">
        <Hero ready={ready} />
        <About />
        <Skills />
        <ExperienceSection />
        <Contact />
      </main>
      <Footer />
    </>
  )
}