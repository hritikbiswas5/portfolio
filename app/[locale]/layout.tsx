import '../globals.css'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { hasLocale } from 'next-intl'
import { routing } from '../../i18n/routing'
import { spaceGrotesk, inter, jetbrainsMono } from '../../lib/fonts'
import Navbar from '../../components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { siteSettingsQuery } from '@/lib/queries'
import client from '@/lib/sanity'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await client.fetch(siteSettingsQuery)

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
    title: settings?.siteTitle ?? settings?.fullName ?? '',
    description: settings?.siteDescription ?? undefined,
    icons: settings?.faviconUrl
  ? {
      icon: [
        { url: `${settings.faviconUrl}?w=48&h=48&fm=png`, type: 'image/png', sizes: '48x48' },
        { url: `${settings.faviconUrl}?w=192&h=192&fm=png`, type: 'image/png', sizes: '192x192' }
      ],
      apple: `${settings.faviconUrl}?w=180&h=180&fm=png`
    }
  : undefined,
    openGraph: settings?.ogImageUrl
      ? {
          images: [{ url: settings.ogImageUrl, width: 1200, height: 630 }]
        }
      : undefined,
    alternates: {
      languages: {
        en: '/en',
        de: '/de'
      }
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
  const settings = await client.fetch(siteSettingsQuery)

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
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <NextIntlClientProvider messages={messages}>
          <Navbar
            locale={locale}
            brand={settings?.fullName}
            links={navLinks}
          />
          <main>
            {children}
          </main>
          <Footer
            name={settings?.fullName}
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
