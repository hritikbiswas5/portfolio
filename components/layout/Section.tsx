import { ReactNode } from 'react'

type SectionProps = {
  id?: string
  children: ReactNode
  className?: string
  spacing?: 'default' | 'primary' | 'secondary'
}

const spacingClasses = {
  default: 'py-14 md:py-24',
  primary: 'py-20 md:py-24',
  secondary: 'py-14 md:py-20'
}

export default function Section({ id, children, className = '', spacing = 'default' }: SectionProps) {
  return (
    <section id={id} className={`border-t border-b border-brand-border ${spacingClasses[spacing]} ${className}`}>
      <div className="max-w-[1440px] mx-auto px-6">
        {children}
      </div>
    </section>
  )
}
