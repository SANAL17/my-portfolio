'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useMotionValue } from 'framer-motion'

const NAME = 'SANAL K.'
const SESSION_KEY = 'sanal-intro-seen'
const MIN_MS = 1200 // minimum time the intro is shown
const MAX_WAIT_MS = 3000 // never wait longer than this for the page to load

function hasSeenIntro() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    return false
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SESSION_KEY, '1')
  } catch {
    /* storage unavailable, ignore */
  }
}

export function Loader({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true)
  const [skip, setSkip] = useState(false)
  const progress = useMotionValue(0) // 0 → 1
  const percentRef = useRef<HTMLSpanElement>(null)
  const onDoneRef = useRef(onDone)
  const doneCalled = useRef(false)

  useEffect(() => {
    onDoneRef.current = onDone
  }, [onDone])

  const finish = () => {
    if (doneCalled.current) return
    doneCalled.current = true
    onDoneRef.current()
  }

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Returning visitor or reduced motion: remove instantly, no wipe animation
    if (reduce || hasSeenIntro()) {
      setSkip(true)
      finish()
      return
    }

    const root = document.documentElement
    const prevOverflow = root.style.overflow
    root.style.overflow = 'hidden' // lock scroll while the intro is visible
    const unlock = () => {
      root.style.overflow = prevOverflow
    }

    // Update the % text directly in the DOM, with no React re-render
    const unsub = progress.on('change', (v) => {
      if (percentRef.current) percentRef.current.textContent = String(Math.round(v * 100))
    })

    let cancelled = false
    const timers: ReturnType<typeof setTimeout>[] = []

    // Animate to 92% while we wait for the real page load
    const first = animate(progress, 0.92, { duration: MIN_MS / 1000, ease: [0.22, 1, 0.36, 1] })

    const minDelay = new Promise<void>((resolve) => timers.push(setTimeout(resolve, MIN_MS)))
    const pageReady = new Promise<void>((resolve) => {
      if (document.readyState === 'complete') resolve()
      else window.addEventListener('load', () => resolve(), { once: true })
      timers.push(setTimeout(resolve, MAX_WAIT_MS))
    })

    Promise.all([minDelay, pageReady]).then(() => {
      if (cancelled) return
      animate(progress, 1, { duration: 0.2, ease: 'easeOut' }).then(() => {
        if (cancelled) return
        markSeen()
        unlock()
        timers.push(
          setTimeout(() => {
            if (cancelled) return
            setVisible(false) // start the wipe
            finish() // hero reveal starts together with the wipe
          }, 150),
        )
      })
    })

    return () => {
      cancelled = true
      first.stop()
      unsub()
      timers.forEach(clearTimeout)
      unlock()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (skip) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          id="intro-loader"
          role="status"
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
          style={{ willChange: 'transform' }}
          exit={{
            y: '-100%', // transform runs on the GPU; clipPath does not
            transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <div aria-hidden="true" className="flex flex-col items-center">
            <div className="pointer-events-none absolute size-[420px] rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.12),rgb(255_255_255/0.05)_45%,transparent_70%)]" />

            <motion.div
              className="relative mb-10 size-12 rounded-full border border-white/20"
              animate={{ rotate: 360 }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
            >
              <span className="absolute -top-px left-1/2 size-2 -translate-x-1/2 rounded-full bg-white shadow-[0_0_14px_rgba(255,255,255,0.8)]" />
            </motion.div>

            <div className="relative flex overflow-hidden text-5xl font-semibold tracking-[0.2em] text-white md:text-7xl">
              {NAME.split('').map((char, i) => (
                <motion.span
                  key={i}
                  className="inline-block text-white"
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ delay: 0.1 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="relative mt-4 font-mono text-xs uppercase tracking-[0.4em] text-white/50"
            >
              Full Stack Developer
            </motion.p>

            <div className="relative mt-12 flex w-56 flex-col gap-3">
              <div className="h-px w-full overflow-hidden bg-white/15">
                <motion.div className="h-full w-full origin-left bg-white" style={{ scaleX: progress }} />
              </div>
              <span className="self-end font-mono text-xs tabular-nums text-white/50">
                <span ref={percentRef}>0</span>%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}