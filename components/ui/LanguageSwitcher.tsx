'use client'

import { useOptimistic, useTransition } from 'react'
import { useTranslations } from 'next-intl'
import { usePathname, useRouter } from '@/i18n/navigation'
import { routing, type Locale } from '@/i18n/routing'
import { ToggleGroup, ToggleGroupItem } from './toggle-group'

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations('navigation')
  const [, startTransition] = useTransition()
  const [optimisticLocale, setOptimisticLocale] = useOptimistic<Locale>(locale)

  const switchLocale = (next: Locale) => {
    startTransition(() => {
      setOptimisticLocale(next)
      router.replace(pathname, { locale: next, scroll: false })
    })
  }

  return (
    <ToggleGroup
      aria-label={t('language')}
      value={[optimisticLocale]}
      onValueChange={(value) => {
        const next = value[0]
        if (next && next !== optimisticLocale) switchLocale(next as Locale)
      }}
    >
      {routing.locales.map((loc, i) => {
        const corner =
          i === 0
            ? 'rounded-l-[2px]'
            : i === routing.locales.length - 1
              ? 'rounded-r-[2px]'
              : ''
        const divider = i > 0 ? 'border-l border-brand-border' : ''
        return (
          <ToggleGroupItem
            key={loc}
            value={loc}
            lang={loc}
            aria-label={t(loc === 'en' ? 'languageEn' : 'languageDe')}
            className={`${corner} ${divider}`.trim() || undefined}
          >
            {loc.toUpperCase()}
          </ToggleGroupItem>
        )
      })}
    </ToggleGroup>
  )
}
