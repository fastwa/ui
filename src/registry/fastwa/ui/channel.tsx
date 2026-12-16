"use client"

import * as React from "react"
import { Slot } from "radix-ui"
import {
  IcFastForward,
  IcShare,
  IcVerifiedFilled,
} from "@/registry/fastwa/lib/icons"

import { cn } from "@/lib/utils"
import { EmojiText } from "@/registry/fastwa/ui/emoji"

/** Verified tick (persistent-verified). */
function VerifiedBadge({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <IcVerifiedFilled
      data-slot="verified-badge"
      aria-label="Verified"
      className={cn(
        "inline size-4 shrink-0 fill-wa-verified text-white",
        className
      )}
      {...props}
    />
  )
}

/** Channel row in the Updates tab. */
function ChannelListItem({
  className,
  avatar,
  name,
  verified = false,
  preview,
  time,
  unread,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> & {
  avatar: React.ReactNode
  name: React.ReactNode
  verified?: boolean
  preview?: React.ReactNode
  time?: React.ReactNode
  unread?: number
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      type={asChild ? undefined : "button"}
      data-slot="channel-list-item"
      className={cn(
        "mx-3 flex h-[72px] w-[calc(100%-1.5rem)] cursor-pointer items-center gap-3 rounded-xl px-3 text-left transition-colors hover:bg-wa-highlight",
        className
      )}
      {...props}
    >
      <Slot.Slottable>{children}</Slot.Slottable>
      <span className="shrink-0">{avatar}</span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex items-center gap-1.5">
          <span className="truncate text-base leading-[21px]">{name}</span>
          {verified && <VerifiedBadge />}
          <span
            className={cn(
              "ml-auto shrink-0 text-xs",
              unread ? "font-medium text-primary" : "text-muted-foreground"
            )}
          >
            {time}
          </span>
        </span>
        <span className="flex items-center gap-2">
          <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground">
            {preview}
          </span>
          {!!unread && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-semibold text-primary-foreground">
              {unread}
            </span>
          )}
        </span>
      </span>
    </Comp>
  )
}

/** Suggested channel row with a Follow button. */
function ChannelSuggestion({
  className,
  avatar,
  name,
  verified,
  followers,
  following = false,
  onFollow,
  ...props
}: React.ComponentProps<"div"> & {
  avatar: React.ReactNode
  name: React.ReactNode
  verified?: boolean
  followers?: React.ReactNode
  following?: boolean
  onFollow?: () => void
}) {
  return (
    <div
      data-slot="channel-suggestion"
      className={cn(
        "mx-3 flex h-[72px] items-center gap-3 rounded-xl px-3",
        className
      )}
      {...props}
    >
      <span className="shrink-0">{avatar}</span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-center gap-1.5">
          <span className="truncate text-base">{name}</span>
          {verified && <VerifiedBadge />}
        </span>
        {followers && (
          <span className="truncate text-sm text-muted-foreground">
            {followers}
          </span>
        )}
      </span>
      <button
        type="button"
        onClick={onFollow}
        className={cn(
          "h-8 shrink-0 cursor-pointer rounded-full px-4 text-sm font-medium transition-colors",
          following
            ? "text-muted-foreground ring-1 ring-input ring-inset hover:bg-wa-highlight"
            : "bg-wa-accent-deemphasized text-wa-accent-emphasized hover:brightness-95"
        )}
      >
        {following ? "Following" : "Follow"}
      </button>
    </div>
  )
}

/**
 * Channel post: one-way bubble with reaction totals and share/forward
 * on the side.
 */
function ChannelPost({
  className,
  children,
  time,
  reactions,
  onShare,
  ...props
}: React.ComponentProps<"div"> & {
  time: React.ReactNode
  /** e.g. [["❤️", 1200], ["👍", 340]] */
  reactions?: [string, number][]
  onShare?: () => void
}) {
  const total = reactions?.reduce((n, [, c]) => n + c, 0) ?? 0
  const fmt = (n: number) =>
    n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}K` : String(n)
  return (
    <div
      data-slot="channel-post"
      className={cn(
        "group/post flex items-center gap-2",
        reactions?.length && "mb-5",
        className
      )}
      {...props}
    >
      <div className="relative max-w-[min(75%,560px)] rounded-lg bg-wa-bubble-incoming text-sm leading-[19px] shadow-wa-bubble">
        <div className="px-[9px] pt-1.5 pb-5">{children}</div>
        <span className="absolute right-[7px] bottom-[3px] text-[11px] text-wa-bubble-meta">
          {time}
        </span>
        {reactions && reactions.length > 0 && (
          <span className="absolute -bottom-[22px] left-2 flex h-[26px] items-center gap-0.5 rounded-full bg-wa-bubble-incoming px-2 text-sm shadow-[0_1px_3px_rgba(11,20,26,0.16)] ring-2 ring-wa-chat-wallpaper">
            <EmojiText size={16}>
              {reactions
                .slice(0, 3)
                .map(([e]) => e)
                .join("")}
            </EmojiText>
            <span className="ml-1 text-xs text-muted-foreground">
              {fmt(total)}
            </span>
          </span>
        )}
      </div>
      {onShare && (
        <button
          type="button"
          aria-label="Forward"
          onClick={onShare}
          className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-wa-bubble-system text-muted-foreground opacity-0 shadow-wa-bubble transition-opacity group-hover/post:opacity-100 hover:text-foreground"
        >
          <IcFastForward className="size-4" />
        </button>
      )}
    </div>
  )
}

/** Channel header actions: follower count + share. */
function ChannelInfo({
  className,
  followers,
  onShare,
  ...props
}: React.ComponentProps<"div"> & {
  followers: React.ReactNode
  onShare?: () => void
}) {
  return (
    <div
      data-slot="channel-info"
      className={cn(
        "flex items-center gap-2 text-xs text-muted-foreground",
        className
      )}
      {...props}
    >
      <span>Channel · {followers} followers</span>
      {onShare && (
        <button
          type="button"
          aria-label="Share channel"
          onClick={onShare}
          className="cursor-pointer hover:text-foreground"
        >
          <IcShare className="size-3.5" />
        </button>
      )}
    </div>
  )
}

export {
  VerifiedBadge,
  ChannelListItem,
  ChannelSuggestion,
  ChannelPost,
  ChannelInfo,
}
