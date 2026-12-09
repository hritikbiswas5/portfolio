import SectionDivider from '@/components/effects/SectionDivider'

type DividerProps = {
  className?: string
  /**
   * Renders a plain static 1px line instead of the scroll-drawn accent
   * divider. Use for structural separators that are not section-title
   * dividers (e.g. inside cards).
   */
  plain?: boolean
}

export default function Divider({ className = '', plain = false }: DividerProps) {
  if (plain) {
    return <div aria-hidden="true" className={`w-full border-t border-border ${className}`} />
  }
  return <SectionDivider className={className} />
}
