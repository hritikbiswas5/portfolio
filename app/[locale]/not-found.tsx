import { getLocale, getTranslations } from 'next-intl/server'
import { hasLocale } from 'next-intl'
import { routing } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { buttonVariants } from '@/components/ui/Button'

// `not-found.tsx` is rendered by Next.js and does not receive `params`; the
// active locale is read from the next-intl request context instead.
export default async function NotFound() {
  const locale = await getLocale()

  if (!hasLocale(routing.locales, locale)) {
    return null
  }

  const t = await getTranslations('errors')

  return (
    <section className="py-14 md:py-24">
      <div className="max-w-360 mx-auto px-6">
        <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col justify-center gap-6 border border-brand-border bg-brand-surface card-treatment p-8 md:p-12">
          <span className="font-mono text-sm uppercase tracking-widest text-brand-accent">
            [ {t('notFoundLabel')} ]
          </span>
          <h1 className="text-4xl md:text-5xl font-bold wrap-break-word">
            {t('notFoundTitle')}
          </h1>
          <p className="font-sans text-base md:text-lg leading-relaxed text-brand-muted-readable">
            {t('notFoundMessage')}
          </p>
          <div>
            <Link href="/" locale={locale} className={buttonVariants({ variant: 'primary' })}>
              {t('backHome')} →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
