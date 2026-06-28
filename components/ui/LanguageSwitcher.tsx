'use client'

import { useRouter, usePathname } from 'next/navigation'

export default function LanguageSwitcher({ locale }: { locale: string }) {
  const router = useRouter()
  const pathname = usePathname()

  const toggle = locale === 'en' ? 'de' : 'en'

  const handleSwitch = () => {
    const segments = pathname.split('/')
    segments[1] = toggle
    router.push(segments.join('/'))
  }

  return (
    <button onClick={handleSwitch} className="font-mono text-sm border border-border px-2 py-1">
      {toggle.toUpperCase()}
    </button>
  )
}
