'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import LanguageSwitcher from '../ui/LanguageSwitcher'

export default function Navbar({ locale, links }: { locale: string; links: { label: string; href: string }[] }) {
  const pathname = usePathname()

  return (
    <nav className="w-full border-b border-border">
      <div className="max-w-[1440px] mx-auto px-6 flex items-center justify-between h-16">
        <div className="flex gap-6">
          {links.map((link) => {
            const active = pathname === link.href
            return (
              <Link key={link.href} href={link.href} className={`font-mono text-xs uppercase tracking-widest transition-colors ${active ? 'text-accent' : 'text-muted hover:text-text'}`}>
                {link.label}
              </Link>
            )
          })}
        </div>
        <LanguageSwitcher locale={locale} />
      </div>
    </nav>
  )
}
