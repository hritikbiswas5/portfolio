'use client'

import { useTranslations } from 'next-intl'
import { buttonVariants } from '@/components/ui/Button'

export default function Error({
  reset
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const t = useTranslations('errors')

  return (
    <section className="py-14 md:py-24">
      <div className="max-w-360 mx-auto px-6">
        <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col justify-center gap-6 border border-brand-border bg-brand-surface card-treatment p-8 md:p-12">
          <span className="font-mono text-sm uppercase tracking-widest text-brand-accent">
            [ {t('errorLabel')} ]
          </span>
          <h1 className="text-4xl md:text-5xl font-bold break-words">
            {t('errorTitle')}
          </h1>
          <p className="font-sans text-base md:text-lg leading-relaxed text-brand-muted-readable">
            {t('errorMessage')}
          </p>
          <div>
            <button
              type="button"
              onClick={reset}
              className={buttonVariants({ variant: 'primary' })}
            >
              {t('backHome')} →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
