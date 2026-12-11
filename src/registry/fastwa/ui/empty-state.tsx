import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Empty state (WAWebEmptyState / WAWebEmptyStateModule): centred,
 * content-deemphasized text, 50px padding; `compact` is the list variant
 * (72px top/bottom, top-aligned). Common copy from the source:
 * "No archived chats" / "View all chats", "No chats, contacts or messages
 * found" / "Search all chats", "No results" / "Clear filter",
 * "No blocked contacts yet".
 */
function EmptyState({
  className,
  icon,
  title,
  description,
  action,
  compact = false,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  /** Button or link rendered under the text (WAWebEmptyStateActionTile). */
  action?: React.ReactNode
  compact?: boolean
}) {
  return (
    <div
      data-slot="empty-state"
      className={cn(
        "flex flex-col items-center text-center text-muted-foreground",
        compact ? "px-5 py-[72px]" : "h-full grow justify-center p-[50px]",
        className
      )}
      {...props}
    >
      {icon && <span className="mb-4 [&_svg]:size-12 [&_svg]:text-muted-foreground/70">{icon}</span>}
      <p className="text-base text-foreground">{title}</p>
      {description && <p className="mt-1 max-w-[320px] text-sm">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

/**
 * Full-panel account notice: temporary ban (WAWebTempBanScreen), strict
 * account settings (WAWebDefenseModeLockedInterstitial), support offline
 * (WAWebSupportOfflinePopUp) and similar blocking screens.
 */
function BlockingScreen({
  className,
  icon,
  title,
  children,
  actions,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  icon?: React.ReactNode
  title: React.ReactNode
  actions?: React.ReactNode
}) {
  return (
    <div
      data-slot="blocking-screen"
      role="alertdialog"
      className={cn("flex h-full flex-col items-center justify-center gap-4 bg-background p-10 text-center", className)}
      {...props}
    >
      {icon && <span className="flex size-20 items-center justify-center rounded-full bg-wa-wash text-wa-action [&_svg]:size-10">{icon}</span>}
      <h2 className="max-w-[420px] text-xl">{title}</h2>
      <div className="max-w-[420px] text-sm text-muted-foreground">{children}</div>
      {actions && <div className="mt-2 flex gap-2">{actions}</div>}
    </div>
  )
}

export { EmptyState, BlockingScreen }
