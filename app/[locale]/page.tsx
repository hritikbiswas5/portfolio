import { hasLocale } from 'next-intl'
import { routing } from '@/i18n/routing'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import HeroSection from '@/components/sections/HeroSection'
import FocusGrid from '@/components/sections/FocusGrid'
import TechSnapshot from '@/components/sections/TechSnapshot'
import ProjectGrid from '@/components/sections/ProjectGrid'
import AboutSection from '@/components/sections/AboutSection'
import ContactSection from '@/components/sections/ContactSection'
import client from '@/lib/sanity'
import { homeQuery, siteSettingsQuery, featuredProjectsQuery } from '@/lib/queries'

function SectionIndex({ children }) {
  return (
    <div aria-hidden="true" className="mx-auto max-w-360 px-6 py-8 font-mono text-[clamp(4rem,12vw,10rem)] leading-none text-brand-muted">
      {children}
    </div>
  )
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  const [home, settings, featuredProjects, t] = await Promise.all([
    client.fetch(homeQuery),
    client.fetch(siteSettingsQuery),
    client.fetch(featuredProjectsQuery),
    getTranslations('homepage')
  ])

  const heroData = {
    title: home?.heroHeading ?? settings?.fullName,
    subtitle: home?.heroSubheading,
    description: home?.heroDescription,
    cta: {
      label: home?.primaryCtaLabel,
      href: home?.primaryCtaLink
    },
    metadata: [
      `${t('metadata.statusLabel')}: ${settings?.status}`,
      `${t('metadata.locationLabel')}: ${settings?.location}`,
      t('metadata.revision')
    ]
  }

  const focusData = {
    building: home?.building,
    learning: home?.learning,
    lookingFor: home?.lookingFor
  }

  const { email } = settings || {}

  const techTags = home?.technicalSnapshot || []

  const projects = (featuredProjects || []).map(p => ({
    title: p.title,
    description: p.shortDescription,
    image: p.coverImage,
    tags: p.technologies,
    status: p.status,
    href: `/${locale}/projects/${p.slug}`
  }))

  return (
    <>
      <HeroSection {...heroData} />
      <SectionIndex>{t('sectionIndexes.focus')}</SectionIndex>
      <FocusGrid
        data={focusData}
        label={t('focus.label')}
        title={t('focus.title')}
        fallback={t('focus.fallback')}
        cardLabels={{
          building: t('focus.cards.building'),
          learning: t('focus.cards.learning'),
          lookingFor: t('focus.cards.lookingFor')
        }}
      />
      <AboutSection
        title={home?.aboutTitle}
        preview={home?.aboutPreview}
        buttonLabel={home?.aboutButtonLabel}
        label={t('about.label')}
        locale={locale}
      />
      <SectionIndex>{t('sectionIndexes.tech')}</SectionIndex>
      <TechSnapshot
        tags={techTags}
        label={t('tech.label')}
        title={t('tech.title')}
      />
      <ProjectGrid
        projects={projects}
        label={t('projects.label')}
        title={t('projects.title')}
        linkLabel={t('projects.linkLabel')}
        statusLabel={t('projects.statusLabel')}
      />
      <ContactSection
        heading={home?.contactHeading}
        description={home?.contactDescription}
        buttonLabel={home?.contactButtonLabel}
        email={email}
        resume={settings?.resume}
        resumeLabel={t('contact.resumeLabel')}
      />
    </>
  )
}
