import type { Metadata } from 'next'
import { getPathname } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'

/**
 * Canonical base URL for the site, derived from the environment — never a
 * hardcoded domain. NEXT_PUBLIC_SITE_URL wins; otherwise the Vercel
 * production URL. In local development (neither set) it falls back to a
 * localhost placeholder so relative metadata still resolves.
 */
export function getSiteUrl(): URL {
  const origin =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:3000')
  return new URL(origin)
}

/**
 * Locale-aware alternates for the page at the given unprefixed `href`:
 * the canonical path for the active locale plus an hreflang entry for every
 * configured locale and `x-default` (the default locale). Shared by
 * generateMetadata and app/sitemap.ts so canonical and hreflang can never
 * drift apart.
 */
export function localeAlternates(
  locale: string,
  href: string
): NonNullable<Metadata['alternates']> {
  const languages: Record<string, string> = {}
  for (const l of routing.locales) {
    languages[l] = getPathname({ locale: l, href })
  }
  languages['x-default'] = getPathname({ locale: routing.defaultLocale, href })
  return {
    canonical: getPathname({ locale, href }),
    languages
  }
}
