import { Link } from '@/i18n/navigation'
import CornerBracketFrame from '@/components/ui/CornerBracketFrame'
import CardSpotlight from '@/components/effects/CardSpotlight'

type Props = {
  label: string
  title: string
  slug: string
}

/**
 * Full-width next-project card. The whole card is one link with a visible
 * focus ring; hover uses the standard card treatment (bracket frame lift +
 * spotlight/scan sweep).
 */
export default function NextProject({ label, title, slug }: Props) {
  return (
    <CornerBracketFrame className="block">
      <CardSpotlight className="block">
        <Link
          href={`/projects/${slug}`}
          className="group block border border-brand-border bg-brand-surface card-treatment p-6 md:p-8 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
        >
          <span className="flex items-center justify-between gap-6">
            <span className="min-w-0 space-y-2">
              <span className="block font-mono text-xs uppercase tracking-widest text-brand-muted-readable">
                [ {label} ]
              </span>
              <span className="block text-2xl md:text-3xl font-bold break-words text-brand-text">
                {title}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="shrink-0 font-mono text-2xl text-brand-muted-readable transition-colors group-hover:text-brand-accent"
            >
              →
            </span>
          </span>
        </Link>
      </CardSpotlight>
    </CornerBracketFrame>
  )
}
