'use client'

import { useEffect, useSyncExternalStore, useRef } from 'react'
import { useScroll, useTransform } from 'framer-motion'
import { useTranslations } from 'next-intl'

const CLOCK_TIMEZONE = 'Europe/Berlin'
const SUBSCRIBE = () => () => {}

const timeFormatter = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
  timeZone: CLOCK_TIMEZONE,
})

/**
 * Renders the metadata values (passed from the server, unchanged) plus the two
 * live readouts. Both live values keep their server-rendered placeholder
 * until mounted, so there is no hydration mismatch.
 */
export default function TelemetryStripClient({
  metadata,
}: {
  metadata: string[]
}) {
  const t = useTranslations('homepage.metadata')
  const mounted = useSyncExternalStore(SUBSCRIBE, () => true, () => false)

  const clockRef = useRef<HTMLSpanElement>(null)
  const progressRef = useRef<HTMLSpanElement>(null)

  const { scrollYProgress } = useScroll()
  const pct = useTransform(scrollYProgress, (v) => Math.round(v * 100))

  useEffect(() => {
    if (!mounted) return
    const writeClock = () => {
      if (clockRef.current) clockRef.current.textContent = timeFormatter.format(new Date())
    }
    writeClock()
    const id = window.setInterval(writeClock, 1000)
    const unsub = pct.on('change', (value) => {
      if (progressRef.current) progressRef.current.textContent = `${value}%`
    })
    return () => {
      window.clearInterval(id)
      unsub()
    }
  }, [mounted, pct])

  const placeholderClock = '00:00:00'
  const placeholderScroll = '0%'

  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 font-mono text-sm md:text-base uppercase tracking-widest text-brand-muted-readable">
      {metadata.map((item) => (
        <span key={item}>
          {item}
          <span aria-hidden className="select-none">
            {' · '}
          </span>
        </span>
      ))}
      <span className="whitespace-nowrap tabular-nums">
        {t('clockLabel')} <span ref={clockRef}>{placeholderClock}</span>
        <span aria-hidden className="select-none">
          {' · '}
        </span>
      </span>
      <span className="whitespace-nowrap tabular-nums">
        {t('scrollLabel')}{' '}
        <span ref={progressRef} className="inline-block min-w-[4ch] tabular-nums">
          {placeholderScroll}
        </span>
      </span>
    </div>
  )
}
