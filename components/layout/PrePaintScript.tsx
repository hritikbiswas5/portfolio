'use client'

import { useEffect } from 'react'
import { PRE_PAINT_SCRIPT } from '@/lib/headingDecode'

// The pre-paint script only needs to be in the initial HTML: the browser runs
// it during parsing, before first paint. After the first client mount it must
// never be rendered again — React does not execute scripts it creates on the
// client and logs a warning for them (e.g. a locale switch remounts the
// [locale] layout subtree, which would otherwise re-create the tag).
let hasMounted = false

export default function PrePaintScript() {
  useEffect(() => {
    hasMounted = true
  }, [])

  if (hasMounted) return null

  return <script dangerouslySetInnerHTML={{ __html: PRE_PAINT_SCRIPT }} />
}
