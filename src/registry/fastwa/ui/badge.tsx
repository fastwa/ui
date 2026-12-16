import * as React from "react"
import { Slot } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full font-semibold whitespace-nowrap tabular-nums [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        /** Unread counter (green). */
        unread: "bg-primary text-primary-foreground",
        /** Unread counter on a muted chat. */
        muted:
          "bg-wa-badge-muted text-muted-foreground shadow-[inset_0_0_0_0.5px_var(--input)]",
        /** Soft accent label: "Business", "Admin"... */
        tonal:
          "bg-wa-accent-deemphasized text-wa-accent-emphasized font-medium",
        /** Neutral label. */
        secondary: "bg-wa-badge-muted text-foreground font-medium",
        outline:
          "text-muted-foreground font-medium ring-1 ring-input ring-inset",
        destructive: "bg-destructive text-white",
        warning: "bg-wa-warning-deemphasized text-foreground font-medium",
      },
      size: {
        default: "h-5 min-w-5 px-1 text-xs",
        sm: "h-4 min-w-4 px-1 text-xs leading-4",
        lg: "h-6 min-w-6 px-2 text-xs",
      },
    },
    defaultVariants: { variant: "unread", size: "default" },
  }
)

function Badge({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  )
}

/** Unread dot used when a chat is marked as unread without a count. */
function BadgeDot({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="badge-dot"
      className={cn(
        "inline-block size-3 shrink-0 rounded-full bg-primary",
        className
      )}
      {...props}
    />
  )
}

export { Badge, BadgeDot, badgeVariants }
