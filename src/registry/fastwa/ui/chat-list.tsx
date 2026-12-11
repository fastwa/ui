import * as React from "react"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

function ChatList({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="listbox"
      data-slot="chat-list"
      className={cn("flex flex-col px-3", className)}
      {...props}
    />
  )
}

/**
 * 72px chat row. Hover uses surface-highlight, the open chat uses
 * components-active-list-row. Rows are rounded and inset (2025 layout).
 */
function ChatListItem({
  className,
  active = false,
  unread = false,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & {
  active?: boolean
  unread?: boolean
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      role="option"
      aria-selected={active}
      data-slot="chat-list-item"
      data-active={active || undefined}
      data-unread={unread || undefined}
      className={cn(
        "group/chat flex h-[72px] w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-left transition-colors duration-100 outline-none",
        "hover:bg-wa-highlight data-[active]:bg-wa-active-row data-[active]:hover:bg-wa-active-row",
        "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
        className
      )}
      {...(asChild ? {} : { type: "button" as const })}
      {...props}
    />
  )
}

function ChatListItemAvatar({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chat-list-item-avatar"
      className={cn("flex shrink-0 items-center", className)}
      {...props}
    />
  )
}

function ChatListItemBody({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chat-list-item-body"
      className={cn(
        "flex h-full min-w-0 flex-1 flex-col justify-center gap-0.5",
        className
      )}
      {...props}
    />
  )
}

/** First line: name + time. */
function ChatListItemRow({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chat-list-item-row"
      className={cn("flex min-w-0 items-center gap-1.5", className)}
      {...props}
    />
  )
}

function ChatListItemTitle({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="chat-list-item-title"
      className={cn(
        "min-w-0 flex-1 truncate text-base leading-[21px] text-foreground group-data-[unread]/chat:font-medium",
        className
      )}
      {...props}
    />
  )
}

function ChatListItemTime({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="chat-list-item-time"
      className={cn(
        "shrink-0 text-xs leading-[14px] text-muted-foreground group-data-[unread]/chat:font-medium group-data-[unread]/chat:text-primary",
        className
      )}
      {...props}
    />
  )
}

/** Second line: last message preview. */
function ChatListItemPreview({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="chat-list-item-preview"
      className={cn(
        "flex min-w-0 flex-1 items-center gap-0.5 truncate text-sm leading-5 text-muted-foreground [&_svg]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

/** Trailing icons on the second line: pinned, muted, unread badge. */
function ChatListItemActions({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="chat-list-item-actions"
      className={cn(
        "flex shrink-0 items-center gap-1.5 text-muted-foreground [&_svg]:size-[18px]",
        className
      )}
      {...props}
    />
  )
}

export {
  ChatList,
  ChatListItem,
  ChatListItemAvatar,
  ChatListItemBody,
  ChatListItemRow,
  ChatListItemTitle,
  ChatListItemTime,
  ChatListItemPreview,
  ChatListItemActions,
}
