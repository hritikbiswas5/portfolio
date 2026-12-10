import { cache } from 'react'
import { createClient } from 'next-sanity'
import { siteSettingsQuery } from './queries'

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: '2026-06-21',
  // The CDN can drop idle connections (ECONNRESET) during local dev and
  // Playwright runs; the direct API endpoint is reliable there. Production
  // keeps the edge cache.
  useCdn: process.env.NODE_ENV === 'production',
  token: process.env.SANITY_API_TOKEN
})

// Locale-aware so /en and /de never share a cached result: the locale is part
// of the cache key, and each locale page is a separate request/render pass.
// A transient network failure must not crash the render, so callers receive
// `null` and fall back to their own defaults.
export const getSiteSettings = cache(async (locale) => {
  try {
    return await client.fetch(siteSettingsQuery, { locale })
  } catch (error) {
    console.error(`[sanity] Failed to fetch site settings for "${locale}"`, error)
    return null
  }
})

export default client
