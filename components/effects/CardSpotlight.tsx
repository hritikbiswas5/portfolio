'use client'

import { ReactNode, useEffect, useRef } from 'react'

type CardSpotlightProps = {
  children: ReactNode
  className?: string
}

/**
 * Card spotlight + scan sweep (Pass 2a). Wraps a card element.
 *
 * The wrapper div is the effect host: it carries `--mx` / `--my` (pointer
 * position, set imperatively on `pointermove` — no React state, no
 * re-renders) and the `:hover` rules in globals.css that drive the overlay.
 * The overlay is an absolute inset-0 sibling of the card itself, so corner
 * brackets rendered outside the wrapper are never clipped.
 *
 * Fine-pointer devices only, active under `prefers-reduced-motion:
 * no-preference`. Touch devices and reduced-motion users get neither the
 * spotlight nor the sweep (gated in CSS and here).
 */
export default function CardSpotlight({ children, className = '' }: CardSpotlightProps) {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const onPointerMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect()
      host.style.setProperty('--mx', `${event.clientX - rect.left}px`)
      host.style.setProperty('--my', `${event.clientY - rect.top}px`)
      host.style.setProperty('--card-h', `${rect.height}px`)
    }

    host.addEventListener('pointermove', onPointerMove)
    return () => host.removeEventListener('pointermove', onPointerMove)
  }, [])

  return (
    <div ref={hostRef} className={`card-spotlight relative ${className}`}>
      {children}
      <div aria-hidden className="card-spotlight-overlay">
        <div className="card-spotlight-glow" />
        <div className="card-spotlight-scan" />
      </div>
    </div>
  )
}
