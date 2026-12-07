import type { getTranslations } from 'next-intl/server'

type TranslateFn = Awaited<ReturnType<typeof getTranslations>>

// Maps a CMS enum value (e.g. "Completed", "Research") to its localized label
// via projects.status.* / projects.category.* messages. Falls back to the raw
// value when the key is missing, so new enum values never break rendering.
export function enumLabel(t: TranslateFn, kind: 'status' | 'category', value: string) {
  const key = `${kind}.${value}`
  return t.has(key) ? t(key) : value
}
