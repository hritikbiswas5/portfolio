import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Download, ExternalLink, FileText, ArrowLeft } from 'lucide-react'
import { routing } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { localeAlternates } from '@/lib/metadata'
import Section from '@/components/layout/Section'
import SectionLabel from '@/components/ui/SectionLabel'
import CornerBracketFrame from '@/components/ui/CornerBracketFrame'
import MotionReveal from '@/components/shared/MotionReveal'
import { buttonVariants } from '@/components/ui/Button'
import { getSiteSettings } from '@/lib/sanity'

type SiteSettings = {
  siteTitle?: string
  fullName?: string
  resume?: string
} | null

const CV_DOWNLOAD_NAME = 'Hritik-Biswas-CV.pdf'

function withDownloadName(url: string) {
  return `${url}${url.includes('?') ? '&' : '?'}dl=${CV_DOWNLOAD_NAME}`
}

function withViewerFragment(url: string) {
  return `${url}#view=FitH&navpanes=0`
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  setRequestLocale(locale)
  const [settings, t] = await Promise.all([
    getSiteSettings(locale) as Promise<SiteSettings>,
    getTranslations('cv')
  ])

  const title = t('title') ?? settings?.siteTitle ?? settings?.fullName ?? ''

  return {
    title,
    alternates: localeAlternates(locale, '/cv')
  }
}

export default async function CvPage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  const [settings, t] = await Promise.all([
    getSiteSettings(locale) as Promise<SiteSettings>,
    getTranslations('cv')
  ])

  const resumeUrl = settings?.resume

  return (
    <>
      {/* Header */}
      <Section bordered={false}>
        <MotionReveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-6">
              <SectionLabel label={t('label')} />
              <h1 className="text-4xl md:text-5xl font-bold">{t('title')}</h1>
            </div>
            <div className="flex flex-col items-center gap-3 md:flex-row md:flex-wrap md:items-center">
              <Link
                href="/"
                locale={locale}
                className={buttonVariants({ variant: 'ghost' })}
              >
                <ArrowLeft size={16} aria-hidden="true" />
                {t('back')}
              </Link>
              {resumeUrl && (
                /* The two action buttons are desktop-only: on mobile the card
                   below is the single place for Open PDF / Download, so the
                   header must not repeat them. `hidden md:flex` on a wrapper
                   (not on the buttons) because buttonVariants' base
                   `inline-flex` would otherwise override a plain `hidden`. */
                <div className="hidden md:flex md:gap-3">
                  <a
                    href={withDownloadName(resumeUrl)}
                    download={CV_DOWNLOAD_NAME}
                    className={buttonVariants({ variant: 'primary' })}
                  >
                    <Download size={16} aria-hidden="true" />
                    {t('download')}
                  </a>
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ variant: 'secondary' })}
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    {t('openNewTab')}
                  </a>
                </div>
              )}
            </div>
          </div>
        </MotionReveal>
      </Section>

      {/* Fallback when no resume is configured */}
      {!resumeUrl ? (
        <Section>
          <MotionReveal>
            <div className="border border-brand-border bg-brand-surface card-treatment p-8 md:p-12 text-center">
              <h2 className="text-xl font-bold tracking-tight">{t('missingTitle')}</h2>
              <p className="mt-2 font-sans text-base md:text-lg leading-relaxed text-brand-muted-readable">
                {t('missingMessage')}
              </p>
              <div className="mt-6">
                <Link href="/" locale={locale} className={buttonVariants({ variant: 'primary' })}>
                  {t('backHome')} →
                </Link>
              </div>
            </div>
          </MotionReveal>
        </Section>
      ) : (
        <>
          {/* Embedded viewer (desktop) */}
          <Section className="hidden md:block">
            <MotionReveal>
              <CornerBracketFrame>
                <div className="overflow-hidden border border-brand-border bg-brand-surface card-treatment">
                  {/* A4 aspect ratio, capped at A4 width (794px at 96dpi) and
                      centered: at 100% page zoom the whole sheet fits in the
                      frame in both dimensions. */}
                  <div className="mx-auto aspect-[210/297] w-full max-w-[794px]">
                    <iframe
                      title={t('iframeTitle')}
                      src={withViewerFragment(resumeUrl)}
                      className="block h-full w-full border-0"
                    />
                  </div>
                </div>
              </CornerBracketFrame>
            </MotionReveal>
          </Section>

          {/* Mobile card instead of the embed */}
          <Section className="md:hidden">
            <MotionReveal>
              <CornerBracketFrame>
                <div className="border border-brand-border bg-brand-surface card-treatment p-8">
                  <FileText size={24} className="text-brand-accent" aria-hidden="true" />
                  <h2 className="mt-4 text-xl font-bold">{t('mobileTitle')}</h2>
                  <p className="mt-2 font-sans text-base leading-relaxed text-brand-muted-readable">
                    {t('mobileMessage')}
                  </p>
                  <div className="mt-6 flex flex-col items-center gap-3">
                    <a
                      href={resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({ variant: 'primary' })}
                    >
                      <ExternalLink size={16} aria-hidden="true" />
                      {t('openPdf')}
                    </a>
                    <a
                      href={withDownloadName(resumeUrl)}
                      download={CV_DOWNLOAD_NAME}
                      className={buttonVariants({ variant: 'secondary' })}
                    >
                      <Download size={16} aria-hidden="true" />
                      {t('download')}
                    </a>
                  </div>
                </div>
              </CornerBracketFrame>
            </MotionReveal>
          </Section>
        </>
      )}
    </>
  )
}
