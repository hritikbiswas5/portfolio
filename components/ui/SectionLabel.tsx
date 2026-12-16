export default function SectionLabel({ label }: { label: string }) {
  return <span className="font-mono text-sm uppercase tracking-widest text-brand-muted-readable">[{label.trim()}]</span>
}
