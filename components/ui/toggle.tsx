"use client"

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { cn } from "@/lib/utils"

// Scoped (not `transition-colors`): that utility also transitions
// `outline-color`, which would fade the focus ring in instead of showing it
// instantly.
const toggleVariants =
  "inline-flex w-12 items-center justify-center gap-1 font-mono text-sm font-medium uppercase tracking-[0.18em] whitespace-nowrap rounded-none px-3 py-1 text-brand-muted-readable transition-[color,background-color,border-color] duration-150 ease-out select-none cursor-pointer disabled:pointer-events-none hover:text-brand-text data-pressed:text-brand-accent data-pressed:bg-brand-surface motion-reduce:transition-none"

function Toggle({ className, ...props }: TogglePrimitive.Props) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants, className)}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
