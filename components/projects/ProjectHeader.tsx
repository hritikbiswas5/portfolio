import { Link } from '@/i18n/navigation'
import MotionReveal from '@/components/shared/MotionReveal'
import TechnologyTag from '@/components/ui/TechnologyTag'

export type ProjectLink = {
  href: string
  label: string
}

type Fact = {
  label: string
  value: string
} | null

type Props = {
  backLabel: string
  title: string
  shortDescription?: string
  facts: Fact[]
  technologies?: string[]
  links: ProjectLink[]
}

export default function ProjectHeader({
  backLabel,
  title,
  shortDescription,
  facts,
  technologies,
  links
}: Props) {
  return (
    <div className="py-14 md:py-20">
      <MotionReveal>
        <div className="space-y-8">
          <div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-brand-muted-readable transition-colors hover:text-brand-accent focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
            >
              <span aria-hidden="true">←</span>
              {backLabel}
            </Link>
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold break-words">{title}</h1>
            {shortDescription && (
              <p className="max-w-[65ch] font-sans text-lg md:text-xl leading-relaxed text-brand-muted-readable">
                {shortDescription}
              </p>
            )}
          </div>
          {facts.length > 0 && (
            <dl className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
              {facts.map(
                fact =>
                  fact && (
                    <div key={fact.label} className="border-t border-brand-border px-3 py-4 md:px-4">
                      <dt className="font-mono text-xs uppercase tracking-widest text-brand-muted-readable">
                        [ {fact.label} ]
                      </dt>
                      <dd className="mt-2 font-sans text-sm leading-snug text-brand-text">
                        {fact.value}
                      </dd>
                    </div>
                  )
              )}
            </dl>
          )}
          {((technologies?.length ?? 0) > 0 || links.length > 0) && (
            <div className="space-y-4">
              {(technologies?.length ?? 0) > 0 && (
                <div className="flex flex-wrap gap-2">
                  {technologies!.map(technology => (
                    <TechnologyTag key={technology} label={technology} />
                  ))}
                </div>
              )}
              {links.length > 0 && (
                <div className="flex flex-wrap gap-4">
                  {links.map(link => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-brand-border bg-transparent px-4 h-9 font-mono text-xs uppercase tracking-widest text-brand-text transition-colors duration-150 hover:border-brand-text focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
                    >
                      {link.label}
                      <span aria-hidden="true">→</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </MotionReveal>
    </div>
  )
}
