import { ReactNode } from 'react'

export default function Section({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`border-t border-b border-brand-border py-16 ${className}`}>
      <div className="max-w-[1440px] mx-auto px-6">
        {children}
      </div>
    </section>
  )
}