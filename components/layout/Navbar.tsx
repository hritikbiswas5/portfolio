'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'
import LanguageSwitcher from '../ui/LanguageSwitcher'

const MotionLink = motion.create(Link)

export default function Navbar({ locale, links }: { locale: string; links: { label: string; href: string }[] }) {
  const pathname = usePathname()
  const reduce = useReducedMotion()

  return (
    <nav className="w-full border-b border-brand-border">
      <div className="max-w-[1440px] mx-auto px-6 flex items-center justify-between h-16">
        <div className="flex gap-6">
          {links.map((link) => {
            const active = pathname === link.href
            return (
              <MotionLink
                key={link.href}
                href={link.href}
                className={`font-mono text-xs uppercase tracking-widest transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand-accent ${active ? 'text-brand-accent' : 'text-brand-muted hover:text-brand-text'}`}
                whileHover={reduce ? undefined : { y: -2 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              >
                {active ? `[ ${link.label} ]` : link.label}
              </MotionLink>
            )
          })}
        </div>
        <LanguageSwitcher locale={locale} />
      </div>
    </nav>
  )
}
