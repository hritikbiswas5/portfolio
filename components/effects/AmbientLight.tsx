import AmbientLightClient from "@/components/effects/AmbientLightClient"

/**
 * Ambient light — hero only (Pass 1). Three radial-gradient layers derived from
 * the accent token via color-mix(), plus a faint static noise texture.
 * Decorative: aria-hidden, pointer-events-none, clipped by the hero section.
 */
export default function AmbientLight() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <AmbientLightClient />
    </div>
  )
}
