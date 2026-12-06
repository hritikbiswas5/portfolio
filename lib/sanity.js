import { cache } from 'react'
import { createClient } from 'next-sanity'
import { siteSettingsQuery } from './queries'

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: '2026-06-21',
  useCdn: true,
  token: process.env.SANITY_API_TOKEN
})

// Locale-aware so /en and /de never share a cached result: the locale is part
// of the cache key, and each locale page is a separate request/render pass.
export const getSiteSettings = cache(async (locale) => {
  return client.fetch(siteSettingsQuery, { locale })
})

export default client
