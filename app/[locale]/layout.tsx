import '../globals.css'
import { notFound } from 'next/navigation'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { hasLocale } from 'next-intl'
import { routing } from '../../i18n/routing'
import { spaceGrotesk, inter, jetbrainsMono } from '../../lib/fonts'
import Navbar from '../../components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import GlobalBackground from '@/components/layout/GlobalBackground'
import { siteSettingsQuery } from '@/lib/queries'
import client from '@/lib/sanity'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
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

  return (
    <html
      lang={locale}
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <GlobalBackground />
        <div className="relative z-10 min-h-screen">
          <NextIntlClientProvider messages={messages}>
            <Navbar
              locale={locale}
              links={[
                {
                  label: t('projects'),
                  href: `/${locale}/projects`,
                },
                {
                  label: t('about'),
                  href: `/${locale}/about`,
                },
              ]}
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
        </div>
      </body>
    </html>
  )
}
