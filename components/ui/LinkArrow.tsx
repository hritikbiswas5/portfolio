import Link from 'next/link'
import { ReactNode } from 'react'

export default function LinkArrow({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-mono text-sm">
      {children} {'>>>'}
    </Link>
  )
}
