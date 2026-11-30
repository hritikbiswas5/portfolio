import Link from 'next/link'
import { ReactNode } from 'react'

export default function LinkArrow({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`font-mono text-sm outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-brand-accent focus-visible:outline-offset-2 ${className}`}>
      {children} →
    </Link>
  )
}
