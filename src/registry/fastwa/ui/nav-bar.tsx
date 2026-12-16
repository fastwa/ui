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
function NavBar({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="nav-bar"
      className={cn(
        "flex h-full w-16 shrink-0 flex-col items-center justify-between border-r bg-wa-nav-bar py-3",
        className
      )}
      {...props}
    />
  )
}

function NavBarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="nav-bar-group"
      className={cn("flex flex-col items-center gap-1", className)}
      {...props}
    />
  )
}

function NavBarSeparator({ className, ...props }: React.ComponentProps<"hr">) {
  return (
    <hr
      data-slot="nav-bar-separator"
      className={cn("my-2 w-10 border-t border-border", className)}
      {...props}
    />
  )
}

function NavBarItem({
  className,
  active = false,
  label,
  badge,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> & {
  /** Current page. Pass the filled version of the icon with it. */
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
          data-slot="nav-bar-item"
          data-active={active || undefined}
          className={cn(
            "relative flex size-10 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors outline-none",
            "hover:bg-wa-highlight data-[active]:bg-wa-active-row data-[active]:text-foreground",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            "[&>svg]:size-6",
            className
          )}
          {...props}
        >
          <Slot.Slottable>{children}</Slot.Slottable>
          {badge === true && (
            <span className="absolute top-[3.5px] right-0.5 size-2 rounded-full bg-primary" />
          )}
          {typeof badge === "number" && badge > 0 && (
            <span className="absolute -top-1.5 -right-1.5 flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-wa-nav-bar bg-primary px-0.5 text-xs leading-none font-semibold text-primary-foreground tabular-nums">
              {badge > 99 ? "99+" : badge}
            </span>
          )}
        </Comp>
      </TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  )
}

export { NavBar, NavBarGroup, NavBarItem, NavBarSeparator }
