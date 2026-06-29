import SectionLabel from './SectionLabel'
import Divider from './Divider'

export default function SectionHeader({ label, title, description }: { label: string; title: string; description?: string }) {
  return (
    <div className="space-y-4">
      <SectionLabel label={label} />
      <h2 className="text-3xl font-bold">{title}</h2>
      <Divider />
      {description && <p className="text-brand-muted">{description}</p>}
    </div>
  )
}
