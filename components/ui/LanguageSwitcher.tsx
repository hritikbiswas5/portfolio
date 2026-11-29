'use client'

import { useRouter, usePathname } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'
import { routing, type Locale } from '@/i18n/routing'

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const router = useRouter()
  const pathname = usePathname()
  const shouldReduceMotion = useReducedMotion()

  const handleSwitch = (nextLocale: Locale) => {
    if (nextLocale === locale) return
    const segments = pathname.split('/')
    segments[1] = nextLocale
    router.push(segments.join('/'))
  }

  return (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center gap-2 font-mono text-sm font-medium uppercase tracking-[0.18em]"
    >
      {routing.locales.map((loc, i) => (
        <div key={loc} className="flex items-center">
          {i > 0 && <span className="mr-2 text-brand-border select-none">|</span>}
          <button
            type="button"
            onClick={() => handleSwitch(loc)}
            aria-current={locale === loc ? 'true' : undefined}
            className={`relative w-8 pb-1 text-center transition-colors duration-200 ${
              locale === loc
                ? 'text-brand-accent'
                : 'text-brand-muted-readable hover:text-brand-text'
            }`}
          >
            {loc.toUpperCase()}
            {locale === loc && (
              <motion.span
                layoutId="lang-underline"
                className="absolute bottom-0 left-0 h-px w-8 bg-brand-accent"
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 500, damping: 35 }
                }
              />
            )}
          </button>
        </div>
      ))}
    </div>
  )
}