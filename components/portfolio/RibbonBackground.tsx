'use client'
import { memo, useRef, useState } from 'react'

// Loaded only on the client, and only when actually needed

// Constant references so React never sees "changed" props
const RIBBON_STYLE = {
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
} as const

// Static look used on weak devices, on phones, and while the ribbon is not mounted
const STATIC_BACKDROP = {
  background:
    'radial-gradient(ellipse 80% 50% at 20% 0%, rgb(255 255 255 / 0.10), transparent 60%), radial-gradient(ellipse 60% 40% at 90% 60%, rgb(255 255 255 / 0.06), transparent 60%), #000',
} as const

function RibbonBackgroundBase() {
  const wrapRef = useRef<HTMLDivElement>(null)


  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={STATIC_BACKDROP}
    >
     

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/25" />

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#050505] to-transparent" />
      
    </div>
  )
}

export const RibbonBackground = memo(RibbonBackgroundBase)