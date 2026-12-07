import Image from 'next/image'
import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { PortableTextBlock } from '@portabletext/react'
import { routing } from '@/i18n/routing'
import { Link, getPathname } from '@/i18n/navigation'
import Section from '@/components/layout/Section'
import SectionLabel from '@/components/ui/SectionLabel'
import Divider from '@/components/ui/Divider'
import MotionReveal from '@/components/shared/MotionReveal'
import { buttonVariants } from '@/components/ui/Button'
import TechnologyTag from '@/components/ui/TechnologyTag'
import PortableTextCaseStudy from '@/components/projects/PortableTextCaseStudy'
import TimelineEntry from '@/components/about/TimelineEntry'
import client, { getSiteSettings } from '@/lib/sanity'
import { aboutQuery, experienceListQuery, educationListQuery } from '@/lib/queries'

type AboutDocument = {
  pageTitle?: string
  bio?: PortableTextBlock[]
  seoTitle?: string
  seoDescription?: string
} | null

type SiteSettings = {
  fullName?: string
  professionalTitle?: string
  status?: string
  location?: string
  profilePhotoUrl?: string
  areasOfInterest?: { value: string }[]
  resume?: string
  ogImageUrl?: string
  email?: string
  github?: string
  linkedin?: string
  siteTitle?: string
  siteDescription?: string
} | null

type Experience = {
  _id: string
  company?: string
  position?: string
  employmentType?: string
  location?: string
  startDate?: string
  endDate?: string
  currentRole?: boolean
  summary?: string
  narrative?: PortableTextBlock[]
  technologies?: string[]
  skillsDeveloped?: string[]
  achievements?: PortableTextBlock[]
}

type KeyProject = {
  slug: string
  title: string
}

type Education = {
  _id: string
  institution?: string
  institutionWebsite?: string
  location?: string
  degree?: string
  program?: string
  startDate?: string
  endDate?: string
  currentlyStudying?: boolean
  overview?: PortableTextBlock[]
  academicFocus?: { value: string }[]
  keyProjects?: KeyProject[] | null
  thesisTitle?: string
  thesisSummary?: string
  supervisor?: string
  technologiesLearned?: string[]
  language?: string
}

function hasBlocks(value: unknown): value is PortableTextBlock[] {
  return Array.isArray(value) && value.length > 0
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  setRequestLocale(locale)
  const [about, settings, t] = await Promise.all([
    client.fetch(aboutQuery, { locale }) as Promise<AboutDocument>,
    getSiteSettings(locale) as Promise<SiteSettings>,
    getTranslations('about')
  ])

  const title = about?.seoTitle ?? t('title') ?? settings?.siteTitle ?? settings?.fullName ?? ''
  const description = about?.seoDescription ?? settings?.siteDescription
  const image = settings?.profilePhotoUrl ?? settings?.ogImageUrl

  return {
    title,
    description,
    alternates: {
      canonical: getPathname({ locale, href: '/about' }),
      languages: {
        en: '/en/about',
        de: '/de/about'
      }
    },
    openGraph: {
      title,
      description,
      images: image ? [image] : undefined
    }
  }
}

export default async function AboutPage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  const [about, settings, experience, education, t] = await Promise.all([
    client.fetch(aboutQuery, { locale }) as Promise<AboutDocument>,
    getSiteSettings(locale) as Promise<SiteSettings>,
    client.fetch(experienceListQuery, { locale }) as Promise<Experience[]>,
    client.fetch(educationListQuery, { locale }) as Promise<Education[]>,
    getTranslations('about')
  ])

  const presentLabel = t('present')

  const meta = (label: string, value?: string) =>
    value ? `[ ${label}: ${value} ]` : null

  const headerMeta = [
    meta(t('meta.statusLabel'), settings?.status),
    meta(t('meta.locationLabel'), settings?.location)
  ].filter(Boolean) as string[]

  const areasOfInterest = (settings?.areasOfInterest ?? []).map(item => item.value)
  const experienceList = experience ?? []
  const educationList = education ?? []

  const hasBio = hasBlocks(about?.bio)
  const photoUrl = settings?.profilePhotoUrl
  const photoAlt = settings?.fullName
    ? settings.professionalTitle
      ? t('photoAlt', { name: settings.fullName, title: settings.professionalTitle })
      : settings.fullName
    : t('title')

  return (
    <>
      {/* Header */}
      <Section bordered={false}>
        <MotionReveal>
          <div className="space-y-6">
            <SectionLabel label={t('label')} />
            <h1 className="text-4xl md:text-5xl font-bold break-words">
              {about?.pageTitle ?? t('title')}
            </h1>
            {headerMeta.length > 0 && (
              <div className="w-full border-t border-b border-brand-border py-3 px-4">
                <p className="font-mono text-xs md:text-sm uppercase tracking-widest text-brand-muted-readable">
                  {headerMeta.join(' · ')}
                </p>
              </div>
            )}
          </div>
        </MotionReveal>
      </Section>

      {/* Intro */}
      <Section>
        <MotionReveal>
          <div className="space-y-4">
            <SectionLabel label={t('introLabel')} />
            <h2 className="text-4xl md:text-5xl font-bold">{t('introTitle')}</h2>
            <Divider />
            <div className={`mt-2 grid gap-6 items-start ${photoUrl ? 'md:grid-cols-[1fr_400px]' : 'grid-cols-1'}`}>
              <div className="min-w-0 max-w-3xl">
                {hasBio ? (
                  <PortableTextCaseStudy value={about!.bio!} altFallback={photoAlt} />
                ) : (
                  <p className="font-sans text-base md:text-lg leading-relaxed text-brand-text">
                    {t('bioFallback')}
                  </p>
                )}
              </div>
              {photoUrl && (
                <figure className="border border-brand-border bg-brand-surface card-treatment overflow-hidden">
                  <div className="relative w-full aspect-4/5">
                    <Image
                      src={photoUrl}
                      alt={photoAlt}
                      fill
                      sizes="(max-width:768px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>
                </figure>
              )}
            </div>
            {areasOfInterest.length > 0 && (
              <div className="mt-2">
                <SectionLabel label={t('interestsLabel')} />
                <div className="mt-3 flex flex-wrap gap-2">
                  {areasOfInterest.map(tag => (
                    <TechnologyTag key={tag} label={tag} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </MotionReveal>
      </Section>

      {/* Experience */}
      {experienceList.length > 0 && (
        <Section>
          <MotionReveal>
            <div className="space-y-4">
              <SectionLabel label={t('experienceLabel')} />
              <h2 className="text-4xl md:text-5xl font-bold">{t('experienceTitle')}</h2>
              <Divider />
            </div>
            <div className="mt-8 space-y-6">
              {experienceList.map(exp => {
                const experienceMeta = [
                  meta(t('employmentTypeLabel'), exp.employmentType),
                  meta(t('locationLabel'), exp.location)
                ].filter(Boolean) as string[]
                return (
                  <TimelineEntry
                    key={exp._id}
                    startDate={exp.startDate}
                    endDate={exp.endDate}
                    locale={locale}
                    presentLabel={presentLabel}
                  >
                    <div className="space-y-4">
                      <div className="space-y-1">
                        {exp.position && (
                          <h3 className="text-xl font-bold break-words">{exp.position}</h3>
                        )}
                        {exp.company && (
                          <p className="font-sans text-base md:text-lg text-brand-text">{exp.company}</p>
                        )}
                      </div>
                      {experienceMeta.length > 0 && (
                        <p className="font-mono text-xs uppercase tracking-widest text-brand-muted-readable">
                          {experienceMeta.join(' · ')}
                        </p>
                      )}
                      {exp.summary && (
                        <p className="max-w-3xl font-sans text-base leading-relaxed text-brand-muted-readable">
                          {exp.summary}
                        </p>
                      )}
                      {(exp.technologies?.length ?? 0) > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies!.map(technology => (
                            <TechnologyTag key={technology} label={technology} />
                          ))}
                        </div>
                      )}
                      {hasBlocks(exp.narrative) && (
                        <div className="space-y-4">
                          <SectionLabel label={t('narrativeLabel')} />
                          <div className="max-w-3xl space-y-4">
                            <PortableTextCaseStudy value={exp.narrative} altFallback={exp.company ?? t('experienceTitle')} />
                          </div>
                        </div>
                      )}
                      {hasBlocks(exp.achievements) && (
                        <div className="space-y-4">
                          <SectionLabel label={t('achievementsLabel')} />
                          <div className="max-w-3xl space-y-4">
                            <PortableTextCaseStudy value={exp.achievements} altFallback={exp.company ?? t('experienceTitle')} />
                          </div>
                        </div>
                      )}
                    </div>
                  </TimelineEntry>
                )
              })}
            </div>
          </MotionReveal>
        </Section>
      )}

      {/* Education */}
      {educationList.length > 0 && (
        <Section>
          <MotionReveal>
            <div className="space-y-4">
              <SectionLabel label={t('educationLabel')} />
              <h2 className="text-4xl md:text-5xl font-bold">{t('educationTitle')}</h2>
              <Divider />
            </div>
            <div className="mt-8 space-y-6">
              {educationList.map(edu => {
                const educationMeta = [
                  meta(t('locationLabel'), edu.location),
                  meta(t('languageLabel'), edu.language)
                ].filter(Boolean) as string[]
                return (
                  <TimelineEntry
                    key={edu._id}
                    startDate={edu.startDate}
                    endDate={edu.endDate}
                    locale={locale}
                    presentLabel={presentLabel}
                  >
                    <div className="space-y-4">
                      <div className="space-y-1">
                        {edu.degree && (
                          <h3 className="text-xl font-bold break-words">{edu.degree}</h3>
                        )}
                        {edu.program && (
                          <p className="font-sans text-base md:text-lg text-brand-text">{edu.program}</p>
                        )}
                      </div>
                      <div className="space-y-1">
                        {edu.institution && (
                          edu.institutionWebsite ? (
                            <a
                              href={edu.institutionWebsite}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-sans text-base md:text-lg text-brand-accent hover:text-brand-accent-dim underline underline-offset-4"
                            >
                              {edu.institution}
                            </a>
                          ) : (
                            <p className="font-sans text-base md:text-lg text-brand-text">{edu.institution}</p>
                          )
                        )}
                        {educationMeta.length > 0 && (
                          <p className="font-mono text-xs uppercase tracking-widest text-brand-muted-readable">
                            {educationMeta.join(' · ')}
                          </p>
                        )}
                      </div>
                      {edu.academicFocus && edu.academicFocus.length > 0 && (
                        <div className="space-y-3">
                          <SectionLabel label={t('academicFocusLabel')} />
                          <div className="flex flex-wrap gap-2">
                            {edu.academicFocus.map(item => (
                              <TechnologyTag key={item.value} label={item.value} />
                            ))}
                          </div>
                        </div>
                      )}
                      {(edu.thesisTitle || edu.thesisSummary) && (
                        <div className="space-y-2">
                          <SectionLabel label={t('thesisLabel')} />
                          {edu.thesisTitle && (
                            <p className="font-sans text-base md:text-lg text-brand-text">{edu.thesisTitle}</p>
                          )}
                          {edu.thesisSummary && (
                            <p className="max-w-3xl font-sans text-base leading-relaxed text-brand-muted-readable">
                              {edu.thesisSummary}
                            </p>
                          )}
                          {edu.supervisor && (
                            <p className="font-mono text-xs uppercase tracking-widest text-brand-muted-readable">
                              {meta(t('supervisorLabel'), edu.supervisor)}
                            </p>
                          )}
                        </div>
                      )}
                      {hasBlocks(edu.overview) && (
                        <div className="space-y-4">
                          <SectionLabel label={t('overviewLabel')} />
                          <div className="max-w-3xl space-y-4">
                            <PortableTextCaseStudy value={edu.overview} altFallback={edu.institution ?? t('educationTitle')} />
                          </div>
                        </div>
                      )}
                      {(edu.technologiesLearned?.length ?? 0) > 0 && (
                        <div className="space-y-3">
                          <SectionLabel label={t('technologiesLearnedLabel')} />
                          <div className="flex flex-wrap gap-2">
                            {edu.technologiesLearned!.map(technology => (
                              <TechnologyTag key={technology} label={technology} />
                            ))}
                          </div>
                        </div>
                      )}
                      {edu.keyProjects && edu.keyProjects.length > 0 && (
                        <div className="space-y-3">
                          <SectionLabel label={t('keyProjectsLabel')} />
                          <div className="flex flex-wrap gap-x-6 gap-y-2">
                            {edu.keyProjects.map(project => (
                              <Link
                                key={project.slug}
                                href={`/projects/${project.slug}`}
                                className="font-mono text-sm break-words text-brand-text transition-colors hover:text-brand-accent focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
                              >
                                {project.title} →
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </TimelineEntry>
                )
              })}
            </div>
          </MotionReveal>
        </Section>
      )}

      {/* Closing */}
      <Section>
        <MotionReveal>
          <div className="space-y-4">
            <SectionLabel label={t('closingLabel')} />
            <h2 className="text-4xl md:text-5xl font-bold">{t('closingTitle')}</h2>
            <Divider />
            <div className="flex flex-wrap gap-4">
              {settings?.email && (
                <a href={`mailto:${settings.email}`} className={buttonVariants({ variant: 'primary' })}>
                  {t('contactButton')}
                </a>
              )}
              {settings?.resume && (
                <a
                  href={settings.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: 'secondary' })}
                >
                  {t('resumeLabel')}
                </a>
              )}
              {settings?.github && (
                <a
                  href={settings.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: 'secondary' })}
                >
                  {t('githubLabel')}
                </a>
              )}
              {settings?.linkedin && (
                <a
                  href={settings.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: 'secondary' })}
                >
                  {t('linkedinLabel')}
                </a>
              )}
            </div>
          </div>
        </MotionReveal>
      </Section>
    </>
  )
}
