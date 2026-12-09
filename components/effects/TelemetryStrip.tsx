import TelemetryStripClient from '@/components/effects/TelemetryStripClient'

type Props = {
  metadata: string[]
}

/**
 * Telemetry strip: the hero metadata (Sanity-driven, unchanged) extended with a
 * live Europe/Berlin clock and a scroll-progress readout. The client renders
 * both live values; the static values and their labels are present in the
 * initial HTML so there is no hydration mismatch.
 */
export default function TelemetryStrip({ metadata }: Props) {
  return (
    <div className="w-full border-t border-b border-brand-border py-3 px-4">
      <TelemetryStripClient metadata={metadata} />
    </div>
  )
}
