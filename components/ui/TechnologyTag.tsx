export default function TechnologyTag({ label }: { label: string }) {
  return (
    <span className="inline-flex border border-brand-border bg-brand-surface px-6 py-3 text-base font-mono uppercase rounded-[2px]">
      {label}
    </span>
  )
}
