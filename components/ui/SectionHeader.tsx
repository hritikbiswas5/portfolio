import SectionLabel from './SectionLabel'
import Divider from './Divider'

type SectionHeaderProps = {
  label: string
  title: string
  description?: string
  hideDivider?: boolean
  titleClassName?: string
}

export default function SectionHeader({ label, title, description, hideDivider, titleClassName }: SectionHeaderProps) {
  return (
    <div className="space-y-4">
      <SectionLabel label={label} />
      <h2 className={`${titleClassName ?? 'text-4xl md:text-5xl'} font-bold`}>{title}</h2>
      {!hideDivider && <Divider />}
      {description && <p className="text-brand-muted-readable text-base md:text-lg">{description}</p>}
    </div>
  )
}
