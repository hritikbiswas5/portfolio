import SectionLabel from './SectionLabel'
import Divider from './Divider'

export default function SectionHeader({ label, title, description, hideDivider }: { label: string; title: string; description?: string; hideDivider?: boolean }) {
  return (
    <div className="space-y-4">
      <SectionLabel label={label} />
      <h2 className="text-4xl md:text-5xl font-bold wrap-break-word break-all">{title}</h2>
      {!hideDivider && <Divider />}
      {description && <p className="text-brand-muted-readable text-base md:text-lg">{description}</p>}
    </div>
  )
}