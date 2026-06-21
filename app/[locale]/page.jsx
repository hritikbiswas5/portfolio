'use client'

import { useTranslations } from 'next-intl'

export default function HomePage() {
  const t = useTranslations('hero')

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-bg text-center px-6">
      <h1 className="text-6xl md:text-7xl font-bold text-accent font-heading">
        HRITIK BISWAS
      </h1>

      <p className="mt-6 text-lg text-muted max-w-xl">
        {t('subtitle')}
      </p>
    </section>
  )
}
