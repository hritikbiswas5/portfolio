import { ReactNode } from 'react'

type SectionProps = {
  id?: string
  children: ReactNode
  className?: string
  bordered?: boolean
  dataHero?: boolean
}

export default function Section({ id, children, className = '', bordered = true, dataHero = false }: SectionProps) {
  return (
    <section id={id} data-hero={dataHero ? '' : undefined} className={`${bordered ? 'border-t border-brand-border ' : ''}py-14 md:py-24 ${className}`}>
      <div className="max-w-360 mx-auto px-6">
        {children}
      </div>
    </section>
  )
}
