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

export const getSiteSettings = cache(async () => {
  return client.fetch(siteSettingsQuery)
})

export default client