"use client"

import * as React from "react"
import { ArrowLeft, X } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Drawer panel (contact info, starred messages, search, new chat...).
 * Slides in from the side and keeps its own header + scroll area.
 */
function SidePanel({
  className,
  open = true,
  side = "right",
  ...props
}: React.ComponentProps<"aside"> & {
  open?: boolean
  side?: "left" | "right"
}) {
  if (!open) return null
  return (
    <aside
      data-slot="side-panel"
      data-side={side}
      className={cn(
        "flex h-full min-h-0 w-full shrink-0 flex-col bg-background duration-200 ease-wa-emphasized animate-in",
        side === "right"
          ? "border-l slide-in-from-right-8 fade-in-0"
          : "border-r slide-in-from-left-8 fade-in-0",
        className
      )}
      {...props}
    />
  )
}

function SidePanelHeader({
  className,
  title,
  onClose,
  variant = "close",
  children,
  ...props
}: Omit<React.ComponentProps<"header">, "title"> & {
  title: React.ReactNode
  onClose?: () => void
  /** "back" shows an arrow (stacked drawers), "close" an X. */
  variant?: "back" | "close"
}) {
  return (
    <header
      data-slot="side-panel-header"
      className={cn("flex h-16 shrink-0 items-center gap-4 px-4", className)}
      {...props}
    >
      {onClose && (
        <button
          type="button"
          aria-label={variant === "back" ? "Back" : "Close"}
          onClick={onClose}
          className="flex size-10 cursor-pointer items-center justify-center rounded-full text-wa-action transition-colors outline-none hover:bg-wa-highlight focus-visible:outline-2 focus-visible:outline-ring"
        >
          {variant === "back" ? <ArrowLeft className="size-6" /> : <X className="size-6" />}
        </button>
      )}
      <h2 className="min-w-0 flex-1 truncate text-base font-medium">{title}</h2>
      {children}
    </header>
  )
}

function SidePanelBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="side-panel-body"
      className={cn("min-h-0 flex-1 overflow-y-auto [scrollbar-width:thin]", className)}
      {...props}
    />
  )
}

/** Block separated by the wash colour (contact info sections). */
function SidePanelSection({
  className,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="side-panel-section"
      className={cn("border-b-8 border-wa-wash py-3 last:border-b-0", className)}
      {...props}
    />
  )
}

/** Avatar + name + subtitle hero at the top of a profile drawer. */
function SidePanelProfile({
  className,
  avatar,
  title,
  subtitle,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  avatar: React.ReactNode
  title: React.ReactNode
  subtitle?: React.ReactNode
}) {
  return (
    <div
      data-slot="side-panel-profile"
      className={cn("flex flex-col items-center gap-1 px-6 pt-4 pb-6 text-center", className)}
      {...props}
    >
      <div className="mb-3">{avatar}</div>
      <div className="text-2xl leading-8">{title}</div>
      {subtitle && <div className="text-base text-muted-foreground">{subtitle}</div>}
      {children && <div className="mt-4 flex gap-3">{children}</div>}
    </div>
  )
}

/** Square tile action under the profile (Audio, Video, Search). */
function SidePanelAction({
  className,
  icon,
  children,
  ...props
}: React.ComponentProps<"button"> & { icon: React.ReactNode }) {
  return (
    <button
      type="button"
      data-slot="side-panel-action"
      className={cn(
        "flex h-[72px] w-[92px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl text-sm text-foreground ring-1 ring-border ring-inset transition-colors hover:bg-wa-highlight [&_svg]:size-6 [&_svg]:text-wa-action-emphasized",
        className
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  )
}

export {
  SidePanel,
  SidePanelHeader,
  SidePanelBody,
  SidePanelSection,
  SidePanelProfile,
  SidePanelAction,
}
