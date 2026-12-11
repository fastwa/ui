"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Ported from WDSActionTile / WDSActionTileGroup.
 *
 * - `icon` (default config): transparent container, min-width 60px, 8px
 *   radius; a 60×48 pill on surface-highlight holds the icon in the
 *   action colour and scales to .94 while pressed. Label is Body3.
 * - `outline`: bordered tile on surface-default (max-width 160px) that
 *   highlights on hover/active.
 *
 * Used for the contact / group / community info headers ("Add members",
 * "Add groups", "Invite", "Audio", "Video", "Search"…).
 */
const actionTileVariants = cva(
  "group/action-tile relative flex shrink cursor-pointer flex-col items-center box-border outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-40 aria-busy:cursor-wait focus-visible:ring-2 focus-visible:ring-ring",
  {
    variants: {
      variant: {
        icon: "w-auto min-w-[60px] gap-2 rounded-lg px-2 bg-transparent",
        outline:
          "w-full max-w-[160px] gap-1 rounded-2xl border border-border bg-background py-4 hover:bg-wa-highlight active:bg-wa-highlight",
      },
    },
    defaultVariants: { variant: "icon" },
  }
)

function ActionTile({
  className,
  variant = "icon",
  icon,
  label,
  loading = false,
  ...props
}: Omit<React.ComponentProps<"button">, "children"> &
  VariantProps<typeof actionTileVariants> & {
    icon: React.ReactNode
    label: React.ReactNode
    loading?: boolean
  }) {
  return (
    <button
      type="button"
      data-slot="action-tile"
      data-variant={variant}
      aria-busy={loading || undefined}
      className={cn(actionTileVariants({ variant }), className)}
      {...props}
    >
      <span
        data-slot="action-tile-icon"
        className={cn(
          "relative isolate flex items-center justify-center overflow-hidden text-wa-action [&_svg]:size-6",
          variant === "icon" &&
            "h-12 w-[60px] rounded-full bg-wa-highlight transition-transform duration-100 group-active/action-tile:scale-[.94] group-disabled/action-tile:scale-100 motion-reduce:transform-none"
        )}
      >
        {variant === "icon" && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] group-hover/action-tile:bg-foreground/[.06] group-active/action-tile:bg-foreground/10"
          />
        )}
        <span className={cn("flex transition-[opacity,filter] duration-[120ms]", loading && "opacity-0 blur-[2px]")}>
          {icon}
        </span>
        {loading && (
          <span className="absolute inset-0 flex items-center justify-center duration-[120ms] animate-in fade-in-0">
            <svg viewBox="0 0 50 50" className="size-5 animate-[wa-spinner-rotate_2s_linear_infinite]" aria-hidden>
              <circle
                cx="25"
                cy="25"
                r="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                className="animate-[wa-spinner-dash_1.5s_ease-in-out_infinite]"
              />
            </svg>
          </span>
        )}
      </span>
      <span data-slot="action-tile-label" className="max-w-full truncate text-xs leading-4 text-foreground">
        {label}
      </span>
    </button>
  )
}

function ActionTileGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="action-tile-group"
      className={cn("box-border flex w-full justify-center gap-x-4 px-4", className)}
      {...props}
    />
  )
}

export { ActionTile, ActionTileGroup, actionTileVariants }
