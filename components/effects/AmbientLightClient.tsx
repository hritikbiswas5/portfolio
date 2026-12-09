'use client'

import { useRef } from 'react'
import { useInView } from 'framer-motion'

/**
 * Pauses the ambient drift loop when the layer scrolls out of view.
 * The reduced-motion static state is handled in globals.css.
 */
export default function AmbientLightClient() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '0px 0px -10% 0px' })

  return (
    <div ref={ref} className={inView ? 'absolute inset-0' : 'absolute inset-0 ambient-paused'}>
      <div className="ambient-layer ambient-layer-1" />
      <div className="ambient-layer ambient-layer-2" />
      <div className="ambient-layer ambient-layer-3" />
      <div className="ambient-noise" />
    </div>
  )
}
