import Image from 'next/image'
import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { Link, getPathname } from '@/i18n/navigation'
import Section from '@/components/layout/Section'
import SectionLabel from '@/components/ui/SectionLabel'
import Divider from '@/components/ui/Divider'
import Grid from '@/components/layout/Grid'
import MotionReveal from '@/components/shared/MotionReveal'
import { buttonVariants } from '@/components/ui/Button'
import TechnologyTag from '@/components/ui/TechnologyTag'
import PortableTextCaseStudy from '@/components/projects/PortableTextCaseStudy'
import client from '@/lib/sanity'
import { projectBySlugQuery, projectSlugsQuery } from '@/lib/queries'
import { enumLabel } from '@/lib/localize'

type PrevNext = {
  slug: string
  title: string
} | null

type Project = {
  title: string
  slug: string
  shortDescription?: string
  overview?: string
  problemStatement?: string
  technologies?: string[]
  skills?: string[]
  role?: string
  duration?: string
  teamSize?: number
  status?: string
  category?: string
  year?: number
  caseStudy?: unknown
  coverImage?: string
  gallery?: { url: string }[]
  github?: string
  liveDemo?: string
  documentation?: string
  publication?: string
  seoTitle?: string
  seoDescription?: string
  seoImage?: string
  previous?: PrevNext
  next?: PrevNext
}

export async function generateStaticParams() {
  const slugs = await client.fetch(projectSlugsQuery)
  return routing.locales.flatMap(locale =>
    (slugs ?? []).map(({ slug }: { slug: string }) => ({ locale, slug }))
  )
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const project = (await client.fetch(projectBySlugQuery, { slug, locale })) as Project

  const title = project?.seoTitle ?? project?.title ?? ''
  const description = project?.seoDescription ?? project?.shortDescription
  const image = project?.seoImage ?? project?.coverImage

  return {
    title,
    description,
    alternates: {
      canonical: getPathname({ locale, href: `/projects/${slug}` }),
      languages: {
        en: `/en/projects/${slug}`,
        de: `/de/projects/${slug}`
      }
    },
    openGraph: {
      title,
      description,
      images: image ? [image] : undefined
    }
  }
}

export default async function ProjectDetailPage({
  params
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  setRequestLocale(locale)

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  const [project, t, detail] = await Promise.all([
    client.fetch(projectBySlugQuery, { slug, locale }),
    getTranslations('projects'),
    getTranslations('projects.detail')
  ])

  if (!project) {
    notFound()
  }

  const meta = (label: string, value?: string | number) =>
    value != null && value !== '' ? `[ ${label}: ${value} ]` : null

  const status = project.status ? enumLabel(t, 'status', project.status) : undefined
  const category = project.category ? enumLabel(t, 'category', project.category) : undefined
  const teamSize = project.teamSize != null
    ? `${project.teamSize} ${project.teamSize === 1 ? detail('teamSizeSingular') : detail('teamSizePlural')}`
    : undefined

  const metadataSegments = [
    meta(t('statusLabel'), status),
    meta(t('yearLabel'), project.year),
    meta(t('categoryLabel'), category),
    meta(detail('role'), project.role),
    meta(detail('duration'), project.duration),
    meta(detail('teamSize'), teamSize)
  ].filter(Boolean) as string[]

  const links = [
    { href: project.github, label: detail('links.github') },
    { href: project.liveDemo, label: detail('links.liveDemo') },
    { href: project.documentation, label: detail('links.documentation') },
    { href: project.publication, label: detail('links.publication') }
  ].filter(({ href }) => Boolean(href)) as { href: string; label: string }[]

  const gallery = project.gallery ?? []
  const coverUrl = project.coverImage

  const navItem = (direction: 'previous' | 'next', item: PrevNext) => {
    if (!item) return null
    return (
      <Link
        href={`/projects/${item.slug}`}
        className="group border border-brand-border bg-brand-surface card-treatment p-6 transition-colors hover:border-brand-text focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
      >
        <span className="font-mono text-xs uppercase tracking-widest text-brand-muted-readable transition-colors group-hover:text-brand-text">
          {detail(direction)}
        </span>
        <span className="mt-2 block font-mono text-sm break-words">
          {item.title} →
        </span>
      </Link>
    )
  }

  return (
    <>
      {/* Header */}
      <Section bordered={false}>
        <MotionReveal>
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold break-words">
              {project.title}
            </h1>
            {project.shortDescription && (
              <p className="max-w-2xl font-sans text-lg md:text-xl leading-relaxed text-brand-muted-readable">
                {project.shortDescription}
              </p>
            )}
            {metadataSegments.length > 0 && (
              <div className="w-full border-t border-b border-brand-border py-3 px-4">
                <p className="font-mono text-xs md:text-sm uppercase tracking-widest text-brand-muted-readable">
                  {metadataSegments.join(' · ')}
                </p>
              </div>
            )}
          </div>
        </MotionReveal>
      </Section>

      {/* Cover */}
      {coverUrl && (
        <Section>
          <MotionReveal>
            <div className="border border-brand-border bg-brand-surface card-treatment">
              <div className="relative w-full aspect-16/9">
                <Image
                  src={coverUrl}
                  alt={project.title}
                  fill
                  sizes="100vw"
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </MotionReveal>
        </Section>
      )}

      {/* Overview */}
      {project.overview && (
        <Section>
          <MotionReveal>
            <div className="space-y-4">
              <SectionLabel label={detail('overviewLabel')} />
              <h2 className="text-4xl md:text-5xl font-bold">{detail('overviewTitle')}</h2>
              <Divider />
              <p className="max-w-3xl font-sans text-base md:text-lg leading-relaxed text-brand-text">
                {project.overview}
              </p>
            </div>
          </MotionReveal>
        </Section>
      )}

      {/* Problem statement */}
      {project.problemStatement && (
        <Section>
          <MotionReveal>
            <div className="space-y-4">
              <SectionLabel label={detail('problemLabel')} />
              <h2 className="text-4xl md:text-5xl font-bold">{detail('problemTitle')}</h2>
              <Divider />
              <p className="max-w-3xl font-sans text-base md:text-lg leading-relaxed text-brand-text">
                {project.problemStatement}
              </p>
            </div>
          </MotionReveal>
        </Section>
      )}

      {/* Case study */}
      {Array.isArray(project.caseStudy) && project.caseStudy.length > 0 && (
        <Section>
          <MotionReveal>
            <div className="space-y-4">
              <SectionLabel label={detail('caseStudyLabel')} />
              <h2 className="text-4xl md:text-5xl font-bold">{detail('caseStudyTitle')}</h2>
              <Divider />
              <div className="max-w-3xl space-y-6">
                <PortableTextCaseStudy value={project.caseStudy} altFallback={project.title} />
              </div>
            </div>
          </MotionReveal>
        </Section>
      )}

      {/* Technologies and skills */}
      {((project.technologies?.length ?? 0) > 0 || (project.skills?.length ?? 0) > 0) && (
        <Section>
          <MotionReveal>
            <div className="space-y-4">
              <SectionLabel label={detail('technologiesLabel')} />
              <h2 className="text-4xl md:text-5xl font-bold">{detail('technologiesTitle')}</h2>
              <Divider />
              <div className="space-y-6">
                {(project.technologies?.length ?? 0) > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {project.technologies!.map(technology => (
                      <TechnologyTag key={technology} label={technology} />
                    ))}
                  </div>
                )}
                {(project.skills?.length ?? 0) > 0 && (
                  <div>
                    <SectionLabel label={detail('skillsLabel')} />
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.skills!.map(skill => (
                        <TechnologyTag key={skill} label={skill} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </MotionReveal>
        </Section>
      )}

      {/* Gallery */}
      {gallery.length > 0 && (
        <Section>
          <MotionReveal>
            <div className="space-y-4">
              <SectionLabel label={detail('galleryLabel')} />
              <h2 className="text-4xl md:text-5xl font-bold">{detail('galleryTitle')}</h2>
              <Divider />
              <Grid columns={2} className="mt-8">
                {gallery.map((image, index) => (
                  <div key={image.url} className="border border-brand-border bg-brand-surface card-treatment">
                    <div className="relative w-full aspect-4/3">
                      <Image
                        src={image.url}
                        alt={`${project.title} — ${index + 1}`}
                        fill
                        sizes="(max-width:768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                ))}
              </Grid>
            </div>
          </MotionReveal>
        </Section>
      )}

      {/* Links */}
      {links.length > 0 && (
        <Section>
          <MotionReveal>
            <div className="space-y-4">
              <SectionLabel label={detail('linksLabel')} />
              <h2 className="text-4xl md:text-5xl font-bold">{detail('linksTitle')}</h2>
              <Divider />
              <div className="flex flex-wrap gap-4">
                {links.map(link => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ variant: 'secondary' })}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </MotionReveal>
        </Section>
      )}

      {/* Previous / next */}
      {(project.previous || project.next) && (
        <Section>
          <MotionReveal>
            <nav aria-label={detail('navAriaLabel')} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {navItem('previous', project.previous)}
              {navItem('next', project.next)}
            </nav>
          </MotionReveal>
        </Section>
      )}
    </>
  )
}
