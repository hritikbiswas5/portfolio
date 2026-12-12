import '../globals.css'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { hasLocale } from 'next-intl'
import { routing } from '../../i18n/routing'
import { archivo, inter, jetbrainsMono } from '../../lib/fonts'
import Navbar from '../../components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { getSiteSettings } from '@/lib/sanity'
import { getSiteUrl, localeAlternates } from '@/lib/metadata'
import PrePaintScript from '@/components/layout/PrePaintScript'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  setRequestLocale(locale)
  const settings = await getSiteSettings(locale)

  return {
    metadataBase: getSiteUrl(),
    title: settings?.siteTitle ?? settings?.fullName ?? '',
    description: settings?.siteDescription ?? undefined,
    openGraph: settings?.ogImageUrl
      ? {
          images: [{ url: settings.ogImageUrl, width: 1200, height: 630 }]
        }
      : undefined,
    alternates: localeAlternates(locale, '/'),
    verification: {
      google: '-JemLfIzlqUSeE5yBOa7M99hv9ZM9eeZTbH5ELSx4MM'
    }
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  const messages = await getMessages()
  const t = await getTranslations('navigation')
  const footerT = await getTranslations('footer')
  const settings = await getSiteSettings(locale)

  const navLinks = [
    {
      label: t('projects'),
      href: `/${locale}/projects`,
    },
    {
      label: t('about'),
      href: `/${locale}/about`,
    },
  ]

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        {/* Hero heading decode: in the initial HTML the browser runs the
            script during parsing, before first paint. The component renders
            nothing after the first client mount (e.g. on a locale switch,
            which remounts this layout); on client-side navigation
            HeadingDecode re-applies the mark in a layout effect. */}
        <PrePaintScript />
        <NextIntlClientProvider messages={messages}>
          <Navbar
            locale={locale}
            links={navLinks}
          />
          <main>
            {children}
          </main>
          <Footer
            footerText={settings?.footerText}
            copyright={settings?.copyright}
            github={settings?.github}
            linkedin={settings?.linkedin}
            githubAriaLabel={footerT('githubAriaLabel')}
            linkedinAriaLabel={footerT('linkedinAriaLabel')}
          />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
