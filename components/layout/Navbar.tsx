'use client'

import type { Locale } from '@/i18n/routing'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'
import LanguageSwitcher from '../ui/LanguageSwitcher'

const MotionLink = motion.create(Link)

export default function Navbar({ locale, links }: { locale: Locale; links: { label: string; href: string }[] }) {
  const pathname = usePathname()
  const reduce = useReducedMotion()

  return (
    <nav className="w-full border-b border-brand-border">
      <div className="max-w-360 mx-auto px-6 flex items-center justify-between h-16">
        <div className="flex gap-6">
          {links.map((link) => {
            const active = pathname === link.href
            return (
              <MotionLink
                key={link.href}
                href={link.href}
                className={`group font-mono text-sm font-medium uppercase tracking-[0.18em] transition-colors focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand-accent 
                  ${active ? 'text-brand-accent' : 'text-brand-muted-readable hover:text-brand-text'}`}
                whileHover={reduce ? undefined : { y: -2 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              >
                <span className="nav-link">
                  {link.label}
                </span>
              </MotionLink>
            )
          })}
        </div>
        <LanguageSwitcher locale={locale} />
      </div>
    </nav>
  )
}
