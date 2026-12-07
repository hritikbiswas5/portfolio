// Date formatting for the About page timelines. Dates from Sanity are ISO
// strings ("2024-10-01"); they are rendered as "MMM YYYY" using the active
// locale so month names are always localized. The locale is mapped to a
// concrete ICU tag (en -> en-GB, de -> de-DE) to keep output stable.

const LOCALE_TAGS: Record<string, string> = {
  en: 'en-GB',
  de: 'de-DE'
}

export function formatMonthYear(value: string | undefined, locale: string): string | undefined {
  if (!value) {
    return undefined
  }
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return undefined
  }
  return new Intl.DateTimeFormat(LOCALE_TAGS[locale] ?? locale, {
    month: 'short',
    year: 'numeric'
  }).format(date)
}

// "MMM YYYY – MMM YYYY" for closed ranges, "MMM YYYY – Present" (localized
// label) for open-ended ones (current role / currently studying).
export function formatDateRange(
  startDate: string | undefined,
  endDate: string | undefined,
  locale: string,
  presentLabel: string
): string | undefined {
  const start = formatMonthYear(startDate, locale)
  if (!start) {
    return undefined
  }
  const end = formatMonthYear(endDate, locale)
  return end ? `${start} – ${end}` : `${start} – ${presentLabel}`
}
