import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center shrink-0 whitespace-nowrap font-mono text-xs uppercase tracking-widest border transition-colors duration-150 outline-none select-none cursor-pointer disabled:pointer-events-none disabled:opacity-50 focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent focus-visible:outline-offset-2",
  {
    variants: {
      variant: {
        primary:
          "border-accent text-accent bg-transparent hover:bg-accent hover:text-brand-bg",
        secondary:
          "border-brand-border text-brand-text bg-transparent hover:border-brand-text",
        ghost:
          "border-transparent text-brand-muted hover:text-brand-text hover:border-brand-border",
        danger:
          "border-danger text-danger bg-transparent hover:bg-danger hover:text-brand-bg",
      },
      size: {
        default: "h-9 px-4 gap-2",
        sm: "h-7 px-3 gap-1.5 text-[0.6875rem]",
        lg: "h-11 px-6 gap-2",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }
