import { setRequestLocale } from 'next-intl/server'
import HeroSection from '@/components/sections/HeroSection'
import FocusGrid from '@/components/sections/FocusGrid'
import TechSnapshot from '@/components/sections/TechSnapshot'
import ProjectGrid from '@/components/sections/ProjectGrid'
import AboutSection from '@/components/sections/AboutSection'
import ContactSection from '@/components/sections/ContactSection'
import client from '@/lib/sanity'
import { homeQuery, siteSettingsQuery, featuredProjectsQuery } from '@/lib/queries'

export default async function HomePage({ params }) {
  const { locale } = await params
  setRequestLocale(locale)

  const [home, settings, featuredProjects] = await Promise.all([
    client.fetch(homeQuery),
    client.fetch(siteSettingsQuery),
    client.fetch(featuredProjectsQuery)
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
      `STATUS: ${settings?.status}`,
      `LOC: ${settings?.location}`,
      'REV 1.0'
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
    <main>
      <HeroSection {...heroData} />
      <FocusGrid data={focusData} />
      <AboutSection
        title={home?.aboutTitle}
        preview={home?.aboutPreview}
        buttonLabel={home?.aboutButtonLabel}
        locale={locale}
      />
      <TechSnapshot tags={techTags} />
      <ProjectGrid projects={projects} />
      <ContactSection
        heading={home?.contactHeading}
        description={home?.contactDescription}
        buttonLabel={home?.contactButtonLabel}
        email={email}
        resume={settings?.resume}
      />
    </main>
  )
}
