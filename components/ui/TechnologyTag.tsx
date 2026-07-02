export default function TechnologyTag({ label }: { label: string }) {
  return (
    <span className="inline-flex border border-brand-border bg-brand-surface px-2 py-1 text-xs font-mono uppercase rounded-[2px]">
      {label}
    </span>
  )
}
