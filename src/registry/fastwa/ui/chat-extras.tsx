"use client"

import * as React from "react"
import { ChevronDown, Copy, Forward, Pin, Star, Trash2, X } from "lucide-react"

import { cn } from "@/lib/utils"

/* -------------------------------------------------------------------------- */
/*                          Mention suggestions (@)                           */
/* -------------------------------------------------------------------------- */

export type MentionCandidate = {
  id: string
  name: string
  subtitle?: string
  avatar?: React.ReactNode
}

/** Autocomplete list that pops above the composer while typing "@". */
function MentionSuggestions({
  className,
  items,
  activeIndex = 0,
  onSelect,
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  items: MentionCandidate[]
  activeIndex?: number
  onSelect?: (item: MentionCandidate) => void
}) {
  if (!items.length) return null
  return (
    <div
      role="listbox"
      data-slot="mention-suggestions"
      className={cn(
        "mx-4 mb-1 max-h-[264px] overflow-y-auto rounded-2xl bg-popover p-2 shadow-wa-menu duration-150 animate-in fade-in-0 slide-in-from-bottom-2",
        className
      )}
      {...props}
    >
      {items.map((m, i) => (
        <button
          key={m.id}
          type="button"
          role="option"
          aria-selected={i === activeIndex}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onSelect?.(m)}
          className="flex h-14 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-left hover:bg-wa-highlight aria-selected:bg-wa-highlight"
        >
          {m.avatar}
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-base leading-[21px]">{m.name}</span>
            {m.subtitle && <span className="truncate text-xs text-muted-foreground">{m.subtitle}</span>}
          </span>
        </button>
      ))}
    </div>
  )
}

/** Highlighted @mention inside message text. */
function Mention({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="mention"
      className={cn("cursor-pointer text-wa-link hover:underline", className)}
      {...props}
    />
  )
}

/* -------------------------------------------------------------------------- */
/*                             Selection toolbar                              */
/* -------------------------------------------------------------------------- */

/** Replaces the composer while messages are being selected. */
function SelectionToolbar({
  className,
  count,
  onCancel,
  children,
  ...props
}: React.ComponentProps<"div"> & { count: number; onCancel?: () => void }) {
  return (
    <div
      role="toolbar"
      data-slot="selection-toolbar"
      className={cn(
        "flex h-[62px] shrink-0 items-center gap-2 border-t bg-wa-tray px-4 duration-150 animate-in fade-in-0 slide-in-from-bottom-2",
        className
      )}
      {...props}
    >
      <button
        type="button"
        aria-label="Cancel selection"
        onClick={onCancel}
        className="flex size-10 cursor-pointer items-center justify-center rounded-full text-wa-action hover:bg-wa-highlight"
      >
        <X className="size-6" />
      </button>
      <span className="flex-1 text-base">{count} selected</span>
      {children ?? (
        <>
          <SelectionAction label="Copy"><Copy /></SelectionAction>
          <SelectionAction label="Star"><Star /></SelectionAction>
          <SelectionAction label="Delete"><Trash2 /></SelectionAction>
          <SelectionAction label="Forward"><Forward /></SelectionAction>
        </>
      )}
    </div>
  )
}

function SelectionAction({
  className,
  label,
  ...props
}: React.ComponentProps<"button"> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        "flex size-10 cursor-pointer items-center justify-center rounded-full text-wa-action transition-colors hover:bg-wa-highlight disabled:opacity-40 [&_svg]:size-5",
        className
      )}
      {...props}
    />
  )
}

/* -------------------------------------------------------------------------- */
/*                              Pinned messages                               */
/* -------------------------------------------------------------------------- */

/** Bar under the chat header showing the current pinned message. */
function PinnedMessageBar({
  className,
  total = 1,
  current = 0,
  children,
  onUnpin,
  ...props
}: React.ComponentProps<"button"> & {
  total?: number
  current?: number
  onUnpin?: () => void
}) {
  return (
    <div data-slot="pinned-message-bar" className={cn("flex h-12 shrink-0 items-center gap-3 border-b bg-background px-4", className)}>
      {total > 1 && (
        <span className="flex h-8 w-[3px] flex-col gap-0.5">
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className={cn("flex-1 rounded-full", i === current ? "bg-wa-action-emphasized" : "bg-wa-badge-muted-dot")} />
          ))}
        </span>
      )}
      <Pin className="size-4 shrink-0 rotate-45 text-muted-foreground" />
      <button type="button" className="min-w-0 flex-1 cursor-pointer truncate text-left text-sm" {...props}>
        {children}
      </button>
      {onUnpin && (
        <button type="button" aria-label="Unpin" onClick={onUnpin} className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-wa-highlight">
          <X className="size-4" />
        </button>
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*                           Bubble hover affordance                          */
/* -------------------------------------------------------------------------- */

/**
 * Chevron that fades in on the top-right of a hovered MessageBubble and
 * opens the message menu (wrap it in a DropdownMenuTrigger).
 */
function MessageMenuTrigger({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-label="Open message options"
      data-slot="message-menu-trigger"
      className={cn(
        "absolute top-0.5 right-0.5 z-[1] flex h-6 w-9 cursor-pointer items-start justify-end rounded-tr-lg pr-1 pt-0.5 text-wa-bubble-meta opacity-0 transition-opacity group-hover/bubble:opacity-100 focus-visible:opacity-100 data-[state=open]:opacity-100",
        "bg-[radial-gradient(at_top_right,var(--wa-bubble-incoming)_60%,transparent_80%)] in-data-[direction=outgoing]:bg-[radial-gradient(at_top_right,var(--wa-bubble-outgoing)_60%,transparent_80%)]",
        className
      )}
      {...props}
    >
      <ChevronDown className="size-5" />
    </button>
  )
}

/* -------------------------------------------------------------------------- */
/*                                 QR login                                   */
/* -------------------------------------------------------------------------- */

/**
 * "Link a device" landing: numbered steps on the left and the QR code
 * (any node, e.g. an <svg> from a QR library) on the right.
 */
function QrLogin({
  className,
  title = "Log in to Fastwa",
  steps,
  qr,
  loading = false,
  footer,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode
  steps: React.ReactNode[]
  qr?: React.ReactNode
  loading?: boolean
  footer?: React.ReactNode
}) {
  return (
    <div
      data-slot="qr-login"
      className={cn(
        "mx-auto flex w-full max-w-[1000px] flex-col gap-10 rounded-3xl border bg-background p-10 md:flex-row md:p-14",
        className
      )}
      {...props}
    >
      <div className="flex flex-1 flex-col gap-6">
        <h1 className="text-[32px] leading-10 font-light">{title}</h1>
        <ol className="flex flex-col gap-5">
          {steps.map((s, i) => (
            <li key={i} className="flex gap-4 text-base">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full ring-1 ring-foreground/60 text-sm">
                {i + 1}
              </span>
              <span className="pt-0.5">{s}</span>
            </li>
          ))}
        </ol>
        {footer && <div className="mt-auto pt-4 text-sm">{footer}</div>}
      </div>
      <div className="flex shrink-0 items-center justify-center">
        <div className="relative flex size-[264px] items-center justify-center rounded-xl bg-white p-3">
          {qr}
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-white/90">
              <svg viewBox="0 0 50 50" className="size-10 animate-[wa-spinner-rotate_2s_linear_infinite] text-[#1daa61]">
                <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" className="animate-[wa-spinner-dash_1.5s_ease-in-out_infinite]" />
              </svg>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export {
  MentionSuggestions,
  Mention,
  SelectionToolbar,
  SelectionAction,
  PinnedMessageBar,
  MessageMenuTrigger,
  QrLogin,
}
