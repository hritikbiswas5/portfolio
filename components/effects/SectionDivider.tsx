'use client'

import { useSyncExternalStore } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const SUBSCRIBE = () => () => {}

/**
 * The 1px divider under each section title (Pass 2b). Draws left to right
 * once when it enters the viewport: `scaleX` 0→1, 600ms, easeOut, origin
 * left. The section's border-top/border-bottom stay static.
 *
 * Server render (and no-JS) shows the line fully drawn; the animated
 * variant mounts with it, same pattern as `MotionReveal`. Reduced motion:
 * fully drawn, no animation. Decorative: aria-hidden, pointer-events-none
 * (inherited, it is a plain 1px box), transform-only.
 */
export default function SectionDivider({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion()
  const mounted = useSyncExternalStore(SUBSCRIBE, () => true, () => false)
  const line = `h-px w-full origin-left bg-brand-accent-dim ${className}`
  if (!mounted || reduce) {
    return <div aria-hidden="true" className={line} />
  }
  return (
    <motion.div
      aria-hidden="true"
      className={line}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    />
  )
}
