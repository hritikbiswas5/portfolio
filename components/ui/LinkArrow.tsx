import Link from 'next/link'
import { ReactNode } from 'react'

export default function LinkArrow({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`z-10 font-mono text-sm hover:text-brand-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-accent after:content-[''] after:absolute after:inset-0 after:z-0 ${className}`}>
      {children} →
    </Link>
  )
}
