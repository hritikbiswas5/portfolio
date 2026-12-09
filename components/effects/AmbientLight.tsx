'use client'

import AmbientLightClient from "@/components/effects/AmbientLightClient"

type AmbientLightProps = {
  /**
   * Relative opacity multiplier for the layer stack (default 1, used by the
   * hero). The footer uses a dimmer value; the CSS keeps the absolute
   * ceiling at 25% opacity either way.
   */
  intensity?: number
}

/**
 * Ambient light. Three radial-gradient layers derived from the accent token
 * via color-mix(), plus a faint static noise texture. Clipped by the
 * wrapping section (`relative overflow-hidden`). Decorative: aria-hidden,
 * pointer-events-none, behind content.
 */
export default function AmbientLight({ intensity = 1 }: AmbientLightProps) {
  const opacity = Math.max(0, Math.min(1, intensity))
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" style={opacity !== 1 ? { opacity } : undefined}>
      <AmbientLightClient />
    </div>
  )
}
