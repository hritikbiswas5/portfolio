import type { Metadata } from 'next'
import type { PortableTextBlock } from '@portabletext/react'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { localeAlternates } from '@/lib/metadata'
import Section from '@/components/layout/Section'
import MotionReveal from '@/components/shared/MotionReveal'
import ProjectHeader from '@/components/projects/ProjectHeader'
import ProjectHeroMedia from '@/components/projects/ProjectHeroMedia'
import ProjectGallery, { type GalleryItem } from '@/components/projects/ProjectGallery'
import ContentRows, { type ContentRow } from '@/components/projects/ContentRows'
import NextProject from '@/components/projects/NextProject'
import { splitCaseStudy } from '@/lib/splitCaseStudy'
import client, { getSiteSettings } from '@/lib/sanity'
import { projectBySlugQuery, projectSlugsQuery, nextProjectQuery } from '@/lib/queries'
import { enumLabel } from '@/lib/localize'

type ProjectLink = {
  title: string
  slug: string
  coverImage?: string
}

type NextCandidates = {
  next: ProjectLink | null
  first: ProjectLink | null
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
  caseStudy?: PortableTextBlock[]
  coverImage?: string
  coverWidth?: number | null
  coverHeight?: number | null
  gallery?: GalleryItem[]
  github?: string
  liveDemo?: string
  documentation?: string
  publication?: string
  seoTitle?: string
  seoDescription?: string
  seoImage?: string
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
  const [project, settings] = await Promise.all([
    client.fetch(projectBySlugQuery, { slug, locale }) as Promise<Project>,
    getSiteSettings(locale)
  ])

  const title = project?.seoTitle ?? project?.title ?? ''
  const description = project?.seoDescription ?? project?.shortDescription
  const image = project?.seoImage ?? settings?.ogImageUrl

  return {
    title,
    description,
    alternates: localeAlternates(locale, `/projects/${slug}`),
    openGraph: {
      title,
      description,
      images: image
        ? [{ url: image, width: 1200, height: 630, alt: title }]
        : undefined
    },
    twitter: {
      images: image
        ? [{ url: image, width: 1200, height: 630, alt: title }]
        : undefined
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

  const [project, t, detail, nextCandidates] = await Promise.all([
    client.fetch(projectBySlugQuery, { slug, locale }),
    getTranslations('projects'),
    getTranslations('projects.detail'),
    client.fetch(nextProjectQuery, { slug, locale })
  ])

  if (!project) {
    notFound()
  }

  const status = project.status ? enumLabel(t, 'status', project.status) : undefined
  const category = project.category ? enumLabel(t, 'category', project.category) : undefined

  const facts: ({ label: string; value: string } | null)[] = [
    status ? { label: t('statusLabel'), value: status } : null,
    category ? { label: t('categoryLabel'), value: category } : null,
    project.year != null ? { label: t('yearLabel'), value: String(project.year) } : null,
    project.role ? { label: detail('role'), value: project.role } : null,
    project.duration ? { label: detail('duration'), value: project.duration } : null,
    project.teamSize != null
      ? { label: detail('teamSize'), value: detail('teamSizeValue', { count: project.teamSize }) }
      : null
  ]

  const links = [
    { href: project.github, label: detail('links.github') },
    { href: project.liveDemo, label: detail('links.liveDemo') },
    { href: project.documentation, label: detail('links.documentation') },
    { href: project.publication, label: detail('links.publication') }
  ].filter(({ href }) => Boolean(href)) as { href: string; label: string }[]

  const gallery = (project.gallery ?? []).filter(Boolean)
  const heroItem = gallery.length > 0 ? gallery[0] : null
  const remainingItems = gallery.slice(1)

  // Case study rows: every h2 splits the Portable Text into a display row;
  // blocks before the first h2 form an intro row titled `caseStudy`.
  const rows: ContentRow[] = []
  if (project.overview) {
    rows.push({ id: 'overview', kind: 'text', title: detail('overviewTitle'), label: detail('overviewLabel'), text: project.overview })
  }
  if (project.problemStatement) {
    rows.push({ id: 'problem', kind: 'text', title: detail('problemTitle'), label: detail('problemLabel'), text: project.problemStatement })
  }
  if (Array.isArray(project.caseStudy) && project.caseStudy.length > 0) {
    const caseStudyRows = splitCaseStudy(
      project.caseStudy,
      detail('caseStudyTitle'),
      rows.map(row => row.id)
    )
    for (const row of caseStudyRows) {
      rows.push({ id: row.id, kind: 'caseStudy', title: row.title, blocks: row.blocks })
    }
  }
  const techGroups = [
    ...(project.technologies?.length ? [{ label: detail('technologiesLabel'), items: project.technologies }] : []),
    ...(project.skills?.length ? [{ label: detail('skillsLabel'), items: project.skills }] : [])
  ]
  if (techGroups.length > 0) {
    rows.push({ id: 'tools', kind: 'tags', title: detail('toolsTitle'), label: detail('toolsLabel'), groups: techGroups })
  }

  const candidates = nextCandidates as NextCandidates | null
  // The next project by order, wrapping to the first when the current one is
  // last. `first` is never the current project (it is excluded in the query),
  // so a project without an order value renders no card.
  const nextProject: ProjectLink | null =
    candidates?.next ?? (candidates?.first ?? null)

  const showNext =
    nextProject != null && nextProject.slug !== project.slug

  return (
    <>
      {/* Header + hero media: one top-level region so the page is a single
          full-width column with no double padding. */}
      <div className="mx-auto max-w-360 px-6">
        <ProjectHeader
          backLabel={detail('backToProjects')}
          title={project.title}
          shortDescription={project.shortDescription}
          facts={facts}
          technologies={project.technologies}
          links={links}
        />
        {/* Hero media (first gallery item, or the cover as fallback) */}
        <div className="py-10 md:py-12">
          <ProjectHeroMedia
            hero={heroItem}
            coverUrl={project.coverImage}
            coverWidth={project.coverWidth}
            coverHeight={project.coverHeight}
            projectTitle={project.title}
          />
        </div>
      </div>

      {/* Case study rows */}
      {rows.length > 0 && (
        <ContentRows rows={rows} projectTitle={project.title} />
      )}

      {/* The last row carries the stack's border-bottom, so the sections that
          follow it drop their own border-top (2px otherwise). */}
      {/* Gallery (remaining items) */}
      {remainingItems.length > 0 && (
        <Section bordered={rows.length === 0}>
          <MotionReveal>
            <ProjectGallery
              label={detail('galleryLabel')}
              title={detail('galleryTitle')}
              items={remainingItems}
              projectTitle={project.title}
            />
          </MotionReveal>
        </Section>
      )}

      {/* Next project */}
      {showNext && nextProject && (
        <Section bordered={!(rows.length > 0 || remainingItems.length > 0)}>
          <MotionReveal>
            <NextProject label={detail('nextProjectLabel')} title={nextProject.title} slug={nextProject.slug} />
          </MotionReveal>
        </Section>
      )}
    </>
  )
}
