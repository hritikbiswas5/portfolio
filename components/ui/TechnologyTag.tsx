import { cn } from "@/lib/utils"

type TechnologyTagProps = {
  label: string
  className?: string
}

export default function TechnologyTag({ label, className }: TechnologyTagProps) {
  return (
    <span
      className={cn(
        "inline-flex border border-brand-border bg-brand-surface px-2 py-1 font-mono text-xs uppercase rounded-[2px]",
        className
      )}
    >
      [ {label} ]
    </span>
  )
}
