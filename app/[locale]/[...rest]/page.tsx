import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'

/**
 * Catch-all for any path that does not match a real route inside a locale
 * (e.g. /en/does-not-exist). Calling notFound() makes Next.js render the
 * nearest not-found page — the localized app/[locale]/not-found.tsx — while
 * keeping the requested URL and a 404 status. Unknown locales (e.g. /fr) are
 * rewritten by the middleware to the default locale's prefix and land here too.
 */
export default async function CatchAllPage({
  params
}: {
  params: Promise<{ locale: string; rest?: string[] }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  notFound()
}
