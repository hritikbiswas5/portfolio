import { ReactNode } from 'react'
import { formatDateRange } from '@/lib/dates'
import CardSpotlight from '@/components/effects/CardSpotlight'

type TimelineEntryProps = {
  startDate?: string
  endDate?: string
  locale: string
  presentLabel: string
  children: ReactNode
}

// Structural timeline row: a 1px-bordered card with a mono date column
// (square 0px-radius node, no other decoration) and the entry content.
export default function TimelineEntry({ startDate, endDate, locale, presentLabel, children }: TimelineEntryProps) {
  const dates = formatDateRange(startDate, endDate, locale, presentLabel)

  return (
    <CardSpotlight>
    <article className="border border-brand-border bg-brand-surface card-treatment motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:-translate-y-[2px]">
      <div className="grid md:grid-cols-[190px_1fr]">
        <div className="border-b border-brand-border p-5 md:border-b-0 md:border-r md:p-6">
          <span aria-hidden="true" className="mb-3 block h-2 w-2 bg-brand-accent" />
          {dates && (
            <p className="font-mono text-xs uppercase tracking-widest text-brand-muted-readable leading-relaxed break-words">
              {dates}
            </p>
          )}
        </div>
        <div className="p-5 md:p-6">
          {children}
        </div>
      </div>
    </article>
    </CardSpotlight>
  )
}
