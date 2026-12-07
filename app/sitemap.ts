import type { MetadataRoute } from 'next'
import client from '@/lib/sanity'
import { projectSlugsQuery } from '@/lib/queries'
import { getSiteUrl, localeAlternates } from '@/lib/metadata'
import { routing } from '@/i18n/routing'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl()
  const slugs = await client.fetch(projectSlugsQuery)
  const projectSlugs = (slugs ?? []).map(({ slug }: { slug: string }) => slug)

  // One entry per locale per route. The URL is the locale-prefixed canonical
  // (e.g. /en/about); alternates point at the same page in every locale plus
  // x-default, so the sitemap and the on-page hreflang stay in lockstep.
  const entry = (locale: string, href: string) => {
    const { canonical, languages } = localeAlternates(locale, href)
    return { url: base.origin + canonical, alternates: { languages } }
  }

  const staticRoutes = routing.locales.flatMap(locale =>
    ['/', '/projects', '/about'].map(href => entry(locale, href))
  )

  const projectRoutes = routing.locales.flatMap(locale =>
    projectSlugs.map(slug => entry(locale, `/projects/${slug}`))
  )

  return [...staticRoutes, ...projectRoutes]
}
