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
import client, { getSiteSettings } from '@/lib/sanity'
import { homeQuery, featuredProjectsQuery } from '@/lib/queries'
import { localeAlternates } from '@/lib/metadata'

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const [home, settings] = await Promise.all([
    client.fetch(homeQuery, { locale }),
    getSiteSettings(locale)
  ])

  const title = home?.seoTitle ?? settings?.siteTitle ?? settings?.fullName ?? ''
  const description = home?.seoDescription ?? settings?.siteDescription
  const image = home?.seoImage ?? settings?.ogImageUrl

  return {
    title,
    description,
    alternates: localeAlternates(locale, '/'),
    openGraph: {
      title,
      description,
      images: image
        ? [{ url: image, width: 1200, height: 630, alt: title }]
        : undefined
    }
  }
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
    client.fetch(homeQuery, { locale }),
    getSiteSettings(locale),
    client.fetch(featuredProjectsQuery, { locale }),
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
    contactCta: {
      label: t('heroContact'),
      href: '#contact'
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
    href: `/${locale}/projects/${p.slug}`,
    year: p.year,
    category: p.category
  }))

  return (
    <>
      <HeroSection {...heroData} />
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
        yearLabel={t('projects.yearLabel')}
        categoryLabel={t('projects.categoryLabel')}
      />
      <ContactSection
        label={t('contact.label')}
        heading={home?.contactHeading}
        description={home?.contactDescription}
        buttonLabel={home?.contactButtonLabel}
        email={email}
        resume={settings?.resume}
        resumeLabel={t('contact.resumeLabel')}
        locale={locale}
      />
    </>
  )
}
