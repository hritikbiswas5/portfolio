'use client'

import { useEffect, useState } from 'react'
import type { Locale } from '@/i18n/routing'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'
import { Link as I18nLink } from '@/i18n/navigation'
import LanguageSwitcher from '../ui/LanguageSwitcher'

const MotionLink = motion.create(Link)

type NavbarProps = {
  locale: Locale
  brand?: string
  links: { label: string; href: string }[]
}

export default function Navbar({ locale, brand, links }: NavbarProps) {
  const pathname = usePathname()
  const reduce = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`sticky top-0 z-50 w-full border-b ${scrolled ? 'bg-brand-bg border-brand-border' : 'bg-transparent border-transparent'}`}>
      <div className="max-w-360 mx-auto px-6 flex items-center justify-between h-16">
        {brand && (
          <I18nLink
            href="/"
            className="font-heading font-bold uppercase tracking-tight text-base sm:text-lg text-brand-text transition-colors duration-150 hover:text-brand-accent focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
          >
            {brand}
          </I18nLink>
        )}
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex gap-6">
            {links.map((link) => {
              const active = pathname === link.href
              return (
                <MotionLink
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`group font-mono text-sm font-medium uppercase tracking-[0.18em] transition-colors focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand-accent 
                    ${active ? 'text-brand-accent' : 'text-brand-muted-readable hover:text-brand-text'}`}
                  whileHover={reduce ? undefined : { y: -2 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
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
      </div>
    </nav>
  )
}
