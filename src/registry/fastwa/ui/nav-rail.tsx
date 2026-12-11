"use client"

import * as React from "react"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/fastwa/ui/tooltip"

/** 64px vertical navigation bar (components-surface-nav-bar). */
function NavRail({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="nav-rail"
      className={cn(
        "flex h-full w-16 shrink-0 flex-col items-center justify-between border-r bg-wa-nav-bar py-3",
        className
      )}
      {...props}
    />
  )
}

function NavRailGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="nav-rail-group"
      className={cn("flex flex-col items-center gap-2", className)}
      {...props}
    />
  )
}

function NavRailSeparator({
  className,
  ...props
}: React.ComponentProps<"hr">) {
  return (
    <hr
      data-slot="nav-rail-separator"
      className={cn("my-1 w-6 border-t border-border", className)}
      {...props}
    />
  )
}

function NavRailItem({
  className,
  active = false,
  label,
  badge,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> & {
  active?: boolean
  label: string
  /** Number = counter, true = dot. */
  badge?: number | boolean
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Comp
          aria-label={label}
          aria-current={active ? "page" : undefined}
          data-slot="nav-rail-item"
          data-active={active || undefined}
          className={cn(
            "relative flex size-10 cursor-pointer items-center justify-center rounded-full text-wa-action transition-colors outline-none",
            "hover:bg-wa-badge-muted-dot data-[active]:bg-wa-badge-muted-dot",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            "[&_svg]:size-6",
            className
          )}
          {...props}
        >
          {children}
          {badge === true && (
            <span className="absolute top-1.5 right-1.5 size-2.5 rounded-full border-2 border-wa-nav-bar bg-primary" />
          )}
          {typeof badge === "number" && badge > 0 && (
            <span className="absolute -top-0.5 -right-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-wa-nav-bar bg-primary px-1 text-[10px] leading-none font-semibold text-primary-foreground tabular-nums">
              {badge > 99 ? "99+" : badge}
            </span>
          )}
        </Comp>
      </TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  )
}

export { NavRail, NavRailGroup, NavRailItem, NavRailSeparator }
