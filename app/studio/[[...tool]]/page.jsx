'use client'

import { NextStudio } from 'next-sanity/studio'

const sanityConfig = {
  // TODO — fill after running `npx sanity init`
}

export default function StudioPage() {
  return <NextStudio config={sanityConfig} />
}
