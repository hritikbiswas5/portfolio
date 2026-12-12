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
  // Sitemap hreflang values must be absolute, so every path is resolved
  // against getSiteUrl() here; page metadata keeps using relative paths that
  // metadataBase resolves.
  const absolute = (path: string) => new URL(path, base).toString()

  const entry = (locale: string, href: string) => {
    // localeAlternates always returns path strings for these fields; the
    // Metadata type additionally allows URL and descriptor forms we never emit.
    const { canonical, languages } = localeAlternates(locale, href) as {
      canonical: string
      languages: Record<string, string>
    }
    const absoluteLanguages = Object.fromEntries(
      Object.entries(languages).map(([lang, path]) => [lang, absolute(path)])
    )
    return { url: absolute(canonical), alternates: { languages: absoluteLanguages } }
  }

  const staticRoutes = routing.locales.flatMap(locale =>
    ['/', '/projects', '/about'].map(href => entry(locale, href))
  )

  const projectRoutes = routing.locales.flatMap(locale =>
    projectSlugs.map(slug => entry(locale, `/projects/${slug}`))
  )

  return [...staticRoutes, ...projectRoutes]
}
