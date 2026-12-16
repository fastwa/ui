import * as React from "react"
import { Slot } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Spinner } from "@/registry/fastwa/ui/spinner"

/**
 * An icon over a short label.
 *
 * - `icon`: 60×48 pill on surface-highlight (contact / group / community info:
 *   "Add members", "Invite", "Audio"…).
 * - `circle`: 48px round icon (Calls empty state); `tone="primary"` fills it green.
 * - `outline`: 92×72 bordered tile with the icon inside (contact info header).
 */
const actionTileVariants = cva(
  "group/action-tile relative flex shrink cursor-pointer flex-col items-center box-border outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-[0.38] aria-busy:cursor-wait focus-visible:ring-2 focus-visible:ring-ring",
  {
    variants: {
      variant: {
        icon: "min-w-[60px] gap-2 rounded-lg px-2",
        circle: "min-w-[88px] gap-2 rounded-lg px-1",
        outline:
          "h-[72px] min-w-[92px] justify-center gap-1.5 rounded-xl px-3 ring-1 ring-border ring-inset hover:bg-wa-highlight",
      },
    },
    defaultVariants: { variant: "icon" },
  }
)

const actionTileIconVariants = cva(
  "relative isolate flex items-center justify-center overflow-hidden transition-transform duration-100 motion-reduce:transform-none",
  {
    variants: {
      variant: {
        icon: "h-12 w-[60px] rounded-full bg-wa-highlight text-wa-action group-active/action-tile:scale-[.94] [&_svg]:size-6",
        circle:
          "size-12 rounded-full bg-wa-highlight text-foreground group-active/action-tile:scale-95 [&_svg]:size-5",
        outline: "text-wa-action-emphasized [&_svg]:size-6",
      },
      tone: {
        default: "",
        primary: "bg-primary text-primary-foreground",
      },
    },
    defaultVariants: { variant: "icon", tone: "default" },
  }
)

function ActionTile({
  className,
  variant = "icon",
  tone = "default",
  icon,
  label,
  loading = false,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof actionTileVariants> &
  VariantProps<typeof actionTileIconVariants> & {
    icon: React.ReactNode
    label: React.ReactNode
    loading?: boolean
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      type={asChild ? undefined : "button"}
      data-slot="action-tile"
      data-variant={variant}
      aria-busy={loading || undefined}
      className={cn(actionTileVariants({ variant }), className)}
      {...props}
    >
      <Slot.Slottable>{children}</Slot.Slottable>
      <span
        data-slot="action-tile-icon"
        className={cn(actionTileIconVariants({ variant, tone }))}
      >
        {variant !== "outline" && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] group-hover/action-tile:bg-foreground/[.06] group-active/action-tile:bg-foreground/10"
          />
        )}
        <span
          className={cn(
            "flex transition-[opacity,filter] duration-[120ms]",
            loading && "opacity-0 blur-[2px]"
          )}
        >
          {icon}
        </span>
        {loading && (
          <span className="absolute inset-0 flex items-center justify-center duration-[120ms] animate-in fade-in-0">
            <Spinner
              size={20}
              strokeWidth={5}
              aria-hidden
              className="text-current"
            />
          </span>
        )}
      </span>
      <span
        data-slot="action-tile-label"
        className="max-w-full truncate text-xs leading-4 text-foreground group-data-[variant=outline]/action-tile:text-sm"
      >
        {label}
      </span>
    </Comp>
  )
}

function ActionTileGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="action-tile-group"
      className={cn(
        "box-border flex w-full justify-center gap-x-4 px-4",
        className
      )}
      {...props}
    />
  )
}

export {
  ActionTile,
  ActionTileGroup,
  actionTileVariants,
  actionTileIconVariants,
}
