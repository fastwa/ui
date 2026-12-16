import * as React from "react"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"
import { IcCallFilled } from "@/registry/fastwa/icons/ic-call-filled"
import { IcClose } from "@/registry/fastwa/icons/ic-close"
import { IcVideocamFilled } from "@/registry/fastwa/icons/ic-videocam-filled"
import { Skeleton } from "@/components/ui/skeleton"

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

/**
 * Ongoing-call preview: the part
 * before the "•" separator is highlighted in the accent colour and never
 * shrinks; the rest truncates.
 */
function ChatListItemCallPreview({
  className,
  text,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & { text: string }) {
  const at = text.indexOf("\u2022")
  if (at <= 0)
    return (
      <span className={cn("truncate", className)} {...props}>
        {text}
      </span>
    )
  return (
    <span
      data-slot="chat-list-item-call-preview"
      className={cn("flex min-w-0 flex-1 overflow-hidden", className)}
      {...props}
    >
      <span className="shrink-0 whitespace-pre text-primary">
        {text.slice(0, at)}
      </span>
      <span className="min-w-0 grow truncate">{text.slice(at)}</span>
    </span>
  )
}

/**
 * Call shortcut in a chat row: Join an ongoing group call,
 * Call back after a missed call with a
 * hover-only dismiss, or Accept an
 * incoming call. The button bodies are
 * lazy-loaded in the source and were rebuilt from WDS small buttons.
 * Rendered as a focusable span because the row itself is a button.
 */
function ChatListItemCallAction({
  className,
  kind,
  video = false,
  onAction,
  onDismiss,
  ...props
}: Omit<React.ComponentProps<"span">, "children" | "onClick"> & {
  kind: "join" | "callback" | "accept"
  video?: boolean
  onAction?: () => void
  onDismiss?: () => void
}) {
  const fire = (fn?: () => void) => (e: React.SyntheticEvent) => {
    e.stopPropagation()
    e.preventDefault()
    fn?.()
  }
  const key = (fn?: () => void) => (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") fire(fn)(e)
  }
  const Icon = video ? IcVideocamFilled : IcCallFilled
  const label =
    kind === "join" ? "Join" : kind === "callback" ? "Call back" : "Accept"
  return (
    <span
      data-slot="chat-list-item-call-action"
      data-kind={kind}
      className={cn("flex shrink-0 items-center gap-1", className)}
      {...props}
    >
      {kind === "callback" && onDismiss && (
        <span
          role="button"
          tabIndex={0}
          aria-label="Dismiss"
          onClick={fire(onDismiss)}
          onKeyDown={key(onDismiss)}
          className="hidden size-6 items-center justify-center rounded-full text-muted-foreground group-hover/chat:flex hover:bg-wa-pressed"
        >
          <IcClose className="size-4" />
        </span>
      )}
      <span
        role="button"
        tabIndex={0}
        aria-label={`${label} ${video ? "video" : "voice"} call`}
        onClick={fire(onAction)}
        onKeyDown={key(onAction)}
        className={cn(
          "inline-flex h-7 items-center gap-1 rounded-full px-3 text-xs font-medium transition-colors",
          kind === "callback"
            ? "bg-wa-accent-deemphasized text-wa-accent-emphasized hover:brightness-95"
            : "bg-primary text-primary-foreground hover:bg-primary/90"
        )}
      >
        <Icon className="size-4" />
        {label}
      </span>
    </span>
  )
}

/** Placeholder for a 72px chat row while the list loads. */
function ChatListItemSkeleton({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chat-list-item-skeleton"
      className={cn("flex h-[72px] items-center gap-3 px-3", className)}
      {...props}
    >
      <Skeleton className="size-[49px] shrink-0 rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex justify-between gap-6">
          <Skeleton className="h-3.5 w-2/5" />
          <Skeleton className="h-3 w-10" />
        </div>
        <Skeleton className="h-3 w-3/4" />
      </div>
    </div>
  )
}

export {
  ChatList,
  ChatListItem,
  ChatListItemSkeleton,
  ChatListItemAvatar,
  ChatListItemBody,
  ChatListItemRow,
  ChatListItemTitle,
  ChatListItemTime,
  ChatListItemPreview,
  ChatListItemActions,
  ChatListItemCallAction,
  ChatListItemCallPreview,
}
