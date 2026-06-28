export default function MetadataStrip({ items }: { items: string[] }) {
  return (
    <div className="w-full border-t border-b border-border py-3 px-4">
      <p className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-muted">
        {items.join(' · ')}
      </p>
    </div>
  )
}