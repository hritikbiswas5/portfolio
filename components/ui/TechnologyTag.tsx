export default function TechnologyTag({ label }: { label: string }) {
  return (
    <span className="border border-border px-2 py-1 text-xs font-mono">
      {label}
    </span>
  )
}
