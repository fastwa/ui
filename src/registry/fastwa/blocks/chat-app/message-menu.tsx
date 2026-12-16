"use client"

import * as React from "react"
import { IcAi } from "@/registry/fastwa/icons/ic-ai"
import { IcBookmark } from "@/registry/fastwa/icons/ic-bookmark"
import { IcChat } from "@/registry/fastwa/icons/ic-chat"
import { IcContentCopy } from "@/registry/fastwa/icons/ic-content-copy"
import { IcDelete } from "@/registry/fastwa/icons/ic-delete"
import { IcEdit } from "@/registry/fastwa/icons/ic-edit"
import { IcFastForward } from "@/registry/fastwa/icons/ic-fast-forward"
import { IcGrade } from "@/registry/fastwa/icons/ic-grade"
import { IcInfo } from "@/registry/fastwa/icons/ic-info"
import { IcMood } from "@/registry/fastwa/icons/ic-mood"
import { IcPersonReply } from "@/registry/fastwa/icons/ic-person-reply"
import { IcPrivacyTip } from "@/registry/fastwa/icons/ic-privacy-tip"
import { IcPushPin } from "@/registry/fastwa/icons/ic-push-pin"
import { IcReply } from "@/registry/fastwa/icons/ic-reply"
import { IcSearch } from "@/registry/fastwa/icons/ic-search"
import { IcSticker } from "@/registry/fastwa/icons/ic-sticker"
import { IcThumbDown } from "@/registry/fastwa/icons/ic-thumb-down"
import {
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
} from "@/registry/fastwa/ui/context-menu"
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/registry/fastwa/ui/dropdown-menu"
import { ReactionPicker } from "@/registry/fastwa/ui/reaction-picker"
import { toast } from "@/registry/fastwa/ui/toast"
import { type Message } from "./data"
import { ReactionEmojis } from "./pickers"

export function MessageMenu({
  message,
  onReply,
  onDelete,
  onInfo,
  onStar,
  onEdit,
  onPin,
  onAdminReview,
  onKeep,
  onReport,
  onViewReplies,
  onForward,
  onSearchWeb,
  onReact,
  onQuickReact,
  onMessageAuthor,
  onAskAI,
  group = false,
  kind,
}: {
  message: Message
  onReact?: () => void
  /** Quick reaction pill shown above the context menu. */
  onQuickReact?: (emoji: string) => void
  /** Groups: "Message <author>". */
  onMessageAuthor?: () => void
  /** Own text messages: "Ask Meta AI" (wire it to your assistant). */
  onAskAI?: () => void
  group?: boolean
  onInfo: () => void
  onStar: () => void
  onReply: () => void
  onDelete: () => void
  onEdit?: () => void
  onPin?: () => void
  /** Group chats: report the message to the admins. */
  onAdminReview?: () => void
  /** Disappearing messages: keep in chat, explained on first use. */
  onKeep?: () => void
  onReport?: () => void
  onForward?: () => void
  onSearchWeb?: () => void
  /** Shown when other messages quote this one. */
  onViewReplies?: () => void
  kind: "context" | "dropdown"
}) {
  const Content = kind === "context" ? ContextMenuContent : DropdownMenuContent
  const Item = kind === "context" ? ContextMenuItem : DropdownMenuItem
  const Sep = kind === "context" ? ContextMenuSeparator : DropdownMenuSeparator
  const text =
    message.kind === "text" || message.kind === "link" ? message.text : null
  const mine = message.from === "me"
  if (message.revoked)
    /* Only Delete (for me) is left */
    return (
      <Content {...(kind === "dropdown" ? { align: "end" as const } : {})}>
        <Item variant="destructive" onSelect={onDelete}>
          <IcDelete /> Delete
        </Item>
      </Content>
    )
  return (
    <Content
      {...(kind === "dropdown" ? { align: "end" as const } : {})}
      className={onQuickReact ? "overflow-visible" : undefined}
    >
      {onQuickReact && (
        /* Reaction tray, floating above the menu */
        <div className="absolute right-0 bottom-full mb-2">
          <ReactionPicker
            onSelect={(e) => {
              onQuickReact(e)
              document.dispatchEvent(
                new KeyboardEvent("keydown", { key: "Escape", bubbles: true })
              )
            }}
            onMore={() => {
              document.dispatchEvent(
                new KeyboardEvent("keydown", { key: "Escape", bubbles: true })
              )
              onReact?.()
            }}
          />
        </div>
      )}
      {mine && (
        <Item onSelect={onInfo}>
          <IcInfo /> Message info
        </Item>
      )}
      <Item onSelect={onReply}>
        <IcReply /> Reply
      </Item>
      {!mine && group && (
        <Item onSelect={() => toast("Private reply to " + message.from)}>
          <IcPersonReply /> Reply privately
        </Item>
      )}
      {!mine && group && onMessageAuthor && (
        <Item onSelect={onMessageAuthor}>
          <IcChat /> Message {message.from}
        </Item>
      )}
      {text && (
        <Item
          onSelect={() => {
            void navigator.clipboard?.writeText(text)
            toast("Message copied")
          }}
        >
          <IcContentCopy /> Copy
        </Item>
      )}
      {onReact && (
        <Item onSelect={onReact}>
          <IcMood /> React
        </Item>
      )}
      {message.kind === "sticker" && (
        /* Sticker options */
        <>
          <Item
            onSelect={() =>
              message.from === "me"
                ? toast("Added to Favorites")
                : /* Received stickers from other apps */
                  toast.error(
                    "Couldn't add this sticker to favorites. Please try again."
                  )
            }
          >
            <IcGrade /> Add to Favorites
          </Item>
          <Item onSelect={() => toast("Sticker image copied")}>
            <IcContentCopy /> Copy sticker image
          </Item>
          <Item onSelect={() => toast("Sticker pack would open here")}>
            <IcSticker /> View sticker pack
          </Item>
        </>
      )}
      <Item onSelect={() => (onForward ? onForward() : toast("Forward"))}>
        <IcFastForward /> Forward
      </Item>
      {mine && (
        <Item onSelect={() => (onPin ? onPin() : toast("Message pinned"))}>
          <IcPushPin /> Pin
        </Item>
      )}
      {mine && text && onAskAI && (
        <Item onSelect={onAskAI}>
          <IcAi /> Ask Meta AI
        </Item>
      )}
      <Item onSelect={onStar}>
        <IcGrade /> {message.starred ? "Unstar" : "Star"}
      </Item>
      {mine && message.kind === "text" && onEdit && (
        <Item onSelect={onEdit}>
          <IcEdit /> Edit
        </Item>
      )}
      {message.disappearing && onKeep && (
        <Item onSelect={onKeep}>
          <IcBookmark /> Keep
        </Item>
      )}
      {!mine && onAdminReview && (
        <Item onSelect={onAdminReview}>
          <IcPrivacyTip /> Send for admin review
        </Item>
      )}
      {onViewReplies && (
        <Item onSelect={onViewReplies}>
          <IcChat /> View replies
        </Item>
      )}
      {!mine &&
        message.kind === "text" &&
        onSearchWeb &&
        kind === "dropdown" && (
          <Item onSelect={onSearchWeb}>
            <IcSearch /> Search web
          </Item>
        )}
      <Sep />
      {!mine && onReport && (
        <Item variant="destructive" onSelect={onReport}>
          <IcThumbDown /> Report
        </Item>
      )}
      <Item variant={mine ? "destructive" : "default"} onSelect={onDelete}>
        <IcDelete /> Delete
      </Item>
    </Content>
  )
}

export function ReactButton({
  onPick,
  onReply,
}: {
  onPick: (emoji: string) => void
  onReply?: () => void
}) {
  const [open, setOpen] = React.useState(false)
  const [full, setFull] = React.useState(false)
  return (
    <div className="relative flex shrink-0 gap-1 opacity-0 transition-opacity group-hover/row:opacity-100 has-[[aria-expanded=true]]:opacity-100">
      {onReply && (
        <button
          type="button"
          aria-label="Reply to message"
          onClick={onReply}
          className="flex size-7 cursor-pointer items-center justify-center rounded-full bg-wa-bubble-system text-muted-foreground shadow-wa-bubble hover:text-foreground"
        >
          <IcReply className="size-[18px]" />
        </button>
      )}
      <button
        type="button"
        aria-label="React to message"
        title="Add reaction"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex size-7 cursor-pointer items-center justify-center rounded-full bg-wa-bubble-system text-muted-foreground shadow-wa-bubble hover:text-foreground"
      >
        <IcMood className="size-[18px]" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setOpen(false)} />
          <ReactionPicker
            className="absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2"
            onSelect={(e) => {
              onPick(e)
              setOpen(false)
            }}
            onMore={() => {
              setOpen(false)
              setFull(true)
            }}
          />
        </>
      )}
      {full && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setFull(false)} />
          <div className="absolute bottom-full left-1/2 z-30 mb-2 w-[340px] -translate-x-1/2 overflow-hidden rounded-2xl bg-popover shadow-wa-menu">
            <ReactionEmojis
              className="h-[320px]"
              onSelect={(e) => {
                onPick(e)
                setFull(false)
              }}
            />
          </div>
        </>
      )}
    </div>
  )
}
