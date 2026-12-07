import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { getPathname } from '@/i18n/navigation'
import Section from '@/components/layout/Section'
import SectionLabel from '@/components/ui/SectionLabel'
import Divider from '@/components/ui/Divider'
import Grid from '@/components/layout/Grid'
import ProjectCard from '@/components/ui/ProjectCard'
import MotionReveal from '@/components/shared/MotionReveal'
import client from '@/lib/sanity'
import { projectsListQuery } from '@/lib/queries'
import { enumLabel } from '@/lib/localize'

type Project = {
  title: string
  slug: string
  shortDescription: string
  technologies: string[]
  status: string
  coverImage: string
  category: string
  year: number
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const [t, meta] = await Promise.all([
    getTranslations('projects'),
    getTranslations('meta')
  ])

  return {
    title: t('listTitle'),
    description: meta('description'),
    alternates: {
      canonical: getPathname({ locale, href: '/projects' }),
      languages: {
        en: '/en/projects',
        de: '/de/projects'
      }
    }
  }
}

export default async function ProjectsPage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  const [projects, t] = await Promise.all([
    client.fetch(projectsListQuery, { locale }),
    getTranslations('projects')
  ])

  const list = ((projects ?? []) as Project[]).map(p => ({
    title: p.title,
    description: p.shortDescription,
    image: p.coverImage,
    tags: p.technologies ?? [],
    status: p.status ? enumLabel(t, 'status', p.status) : '',
    href: `/${locale}/projects/${p.slug}`,
    year: p.year,
    category: p.category ? enumLabel(t, 'category', p.category) : undefined
  }))

  return (
    <Section>
      <MotionReveal>
        <div className="space-y-4">
          <SectionLabel label={t('label')} />
          <h1 className="text-4xl md:text-5xl font-bold">{t('listTitle')}</h1>
          <Divider />
        </div>
        {list.length > 0 ? (
          <Grid columns={2} className="mt-8">
            {list.map(p => (
              <ProjectCard
                key={p.href}
                {...p}
                linkLabel={t('linkLabel')}
                statusLabel={t('statusLabel')}
                yearLabel={t('yearLabel')}
                categoryLabel={t('categoryLabel')}
              />
            ))}
          </Grid>
        ) : (
          <div className="mt-8 border border-brand-border bg-brand-surface card-treatment p-8 text-center">
            <h2 className="text-xl font-bold tracking-tight">{t('emptyTitle')}</h2>
            <p className="mt-2 font-mono text-xs uppercase tracking-widest text-brand-muted-readable">
              {t('emptyMessage')}
            </p>
          </div>
        )}
      </MotionReveal>
    </Section>
  )
}
