"use client"

import * as React from "react"
import { IcClose } from "@/registry/fastwa/icons/ic-close"
import { IcContentCopy } from "@/registry/fastwa/icons/ic-content-copy"
import { IcDelete } from "@/registry/fastwa/icons/ic-delete"
import { IcExpandMore } from "@/registry/fastwa/icons/ic-expand-more"
import { IcFastForward } from "@/registry/fastwa/icons/ic-fast-forward"
import { IcGrade } from "@/registry/fastwa/icons/ic-grade"
import { IcGroupFilled } from "@/registry/fastwa/icons/ic-group-filled"
import { IcPushPin } from "@/registry/fastwa/icons/ic-push-pin"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import { EmojiText } from "@/registry/fastwa/ui/emoji"

export type MentionCandidate = {
  id: string
  name: string
  subtitle?: string
  avatar?: React.ReactNode
}

/**
 * List of people to mention: 360px rows with a 32px
 * avatar, seven at a time. ComposerMentions opens it while typing "@".
 */
function MentionPicker({
  className,
  items,
  activeIndex = 0,
  onActiveIndexChange,
  onSelect,
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  items: MentionCandidate[]
  activeIndex?: number
  /** The pointer moves the highlight, there is no separate hover style. */
  onActiveIndexChange?: (index: number) => void
  onSelect?: (item: MentionCandidate) => void
}) {
  const listRef = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const list = listRef.current
    const row = list?.children[activeIndex] as HTMLElement | undefined
    if (!list || !row) return
    // Not scrollIntoView: that would also scroll the page around the list.
    if (row.offsetTop < list.scrollTop + 10) list.scrollTop = row.offsetTop - 10
    else if (
      row.offsetTop + row.offsetHeight >
      list.scrollTop + list.clientHeight - 10
    )
      list.scrollTop = row.offsetTop + row.offsetHeight - list.clientHeight + 10
  }, [activeIndex])

  if (!items.length) return null
  return (
    <div
      ref={listRef}
      role="listbox"
      aria-label="Mention suggestions"
      data-slot="mention-picker"
      className={cn(
        "relative flex max-h-[384px] w-[380px] max-w-full flex-col overflow-x-hidden overflow-y-auto rounded-2xl bg-background p-2.5 shadow-[0_2px_10px_rgb(11_20_26/.16),0_2px_5px_rgb(11_20_26/.26)]",
        className
      )}
      {...props}
    >
      {items.map((m, i) => (
        <button
          key={m.id}
          id={props.id && `${props.id}-${i}`}
          type="button"
          role="option"
          tabIndex={-1}
          aria-selected={i === activeIndex}
          onMouseDown={(e) => e.preventDefault()}
          onMouseEnter={() => onActiveIndexChange?.(i)}
          onClick={() => onSelect?.(m)}
          className="flex w-full shrink-0 cursor-pointer items-center rounded-lg px-2 py-2.5 text-start text-[13px] leading-5 aria-selected:bg-wa-highlight"
        >
          {m.avatar && (
            <span className="me-2.5 size-8 shrink-0 *:size-full [&_[data-slot=avatar-fallback]_svg]:size-[60%]">
              {m.avatar}
            </span>
          )}
          <span className="flex min-w-0 flex-col">
            <span className={cn("truncate", m.subtitle && "text-sm leading-5")}>
              <EmojiText size={20}>{m.name}</EmojiText>
            </span>
            {m.subtitle && (
              <span className="truncate text-xs leading-4 text-muted-foreground">
                {m.subtitle}
              </span>
            )}
          </span>
        </button>
      ))}
    </div>
  )
}

const MENTION_ALL: MentionCandidate = {
  id: "all",
  name: "all",
  subtitle: "Mention all members in this chat",
  avatar: (
    <Avatar size="sm">
      <AvatarFallback color="gray">
        <IcGroupFilled />
      </AvatarFallback>
    </Avatar>
  ),
}

/** Where a character sits inside a textarea, measured on a hidden copy of it. */
function characterPosition(el: HTMLTextAreaElement, index: number) {
  const copy = document.createElement("div")
  const style = getComputedStyle(el)
  for (const p of [
    "font",
    "letterSpacing",
    "lineHeight",
    "padding",
    "textIndent",
    "tabSize",
    "direction",
  ] as const)
    copy.style[p] = style[p]
  Object.assign(copy.style, {
    position: "absolute",
    visibility: "hidden",
    boxSizing: "border-box",
    width: `${el.clientWidth}px`,
    whiteSpace: "pre-wrap",
    overflowWrap: "break-word",
  })
  const mark = document.createElement("span")
  mark.textContent = el.value.slice(index, index + 1)
  copy.append(el.value.slice(0, index), mark)
  document.body.append(copy)
  const position = {
    left: mark.offsetLeft - el.scrollLeft,
    top: mark.offsetTop - el.scrollTop,
  }
  copy.remove()
  return position
}

/** Like the web client, matches the start of any word in the name. */
const startsAnyWord = (name: string, query: string) =>
  ` ${name.toLowerCase()}`.includes(` ${query}`)

/** The "@" being typed and the highlighted person, for ComposerMentions. */
function useMentions() {
  const [token, setToken] = React.useState<null | {
    start: number
    query: string
    left: number
    bottom: number
  }>(null)
  const [active, setActive] = React.useState(0)
  return { token, setToken, active, setActive }
}

/**
 * Wraps a Composer and opens MentionPicker over the "@" being typed.
 * Arrows move, Enter or Tab picks, Escape dismisses.
 */
function ComposerMentions({
  className,
  textareaRef,
  value,
  onValueChange,
  items,
  mentionAll = false,
  state: { token, setToken, active, setActive },
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** The composer's textarea, e.g. the ref passed to `Composer`. */
  textareaRef: React.RefObject<HTMLTextAreaElement | null>
  value: string
  onValueChange: (value: string) => void
  items: MentionCandidate[]
  /** Adds the "all" row. */
  mentionAll?: boolean
  /** From `useMentions()`. */
  state: ReturnType<typeof useMentions>
}) {
  const id = React.useId()
  const rootRef = React.useRef<HTMLDivElement>(null)
  /** Index of an "@" closed with Escape: it stays closed until another one is typed. */
  const dismissedRef = React.useRef<number | null>(null)

  // The text can change without typing (sent, cleared): drop a token that is no longer there.
  const open =
    token && value.startsWith(`@${token.query}`, token.start) ? token : null
  const query = open?.query.toLowerCase() ?? ""
  const found = !open
    ? []
    : [
        ...(mentionAll && MENTION_ALL.name.startsWith(query)
          ? [MENTION_ALL]
          : []),
        ...items.filter((m) => startsAnyWord(m.name, query)),
      ].slice(0, 15)
  const index = Math.min(active, found.length - 1)

  React.useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    const close = () => setToken(null)
    const update = () => {
      const typed =
        el.selectionStart === el.selectionEnd
          ? el.value.slice(0, el.selectionStart).match(/(?:^|\s)@([^\s@]*)$/)
          : null
      const start = typed ? el.selectionStart - typed[1].length - 1 : null
      if (start !== dismissedRef.current) dismissedRef.current = null
      const root = rootRef.current
      if (!typed || start === null || !root || dismissedRef.current !== null)
        return close()
      const at = characterPosition(el, start)
      const box = el.getBoundingClientRect()
      const around = root.getBoundingClientRect()
      const left = Math.max(
        8,
        Math.min(box.left - around.left + at.left, around.width - 388)
      )
      const bottom = around.bottom - box.top - at.top + 10
      setActive(0)
      setToken({ start, query: typed[1], left, bottom })
    }
    const onKeyUp = (e: KeyboardEvent) =>
      ["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key) && update()
    el.addEventListener("input", update)
    el.addEventListener("click", update)
    el.addEventListener("focus", update)
    el.addEventListener("keyup", onKeyUp)
    el.addEventListener("blur", close)
    return () => {
      el.removeEventListener("input", update)
      el.removeEventListener("click", update)
      el.removeEventListener("focus", update)
      el.removeEventListener("keyup", onKeyUp)
      el.removeEventListener("blur", close)
    }
  }, [textareaRef, setToken, setActive])

  const pick = (item: MentionCandidate) => {
    if (!open) return
    const before = `${value.slice(0, open.start)}@${item.name} `
    onValueChange(
      before + value.slice(open.start + open.query.length + 1).replace(/^ /, "")
    )
    setToken(null)
    requestAnimationFrame(() => {
      textareaRef.current?.focus()
      textareaRef.current?.setSelectionRange(before.length, before.length)
    })
  }

  return (
    <div
      ref={rootRef}
      data-slot="composer-mentions"
      className={cn("relative", className)}
      onKeyDownCapture={(e) => {
        if (
          !open ||
          !found.length ||
          e.target !== textareaRef.current ||
          e.nativeEvent.isComposing
        )
          return
        if (e.key === "ArrowDown") setActive((index + 1) % found.length)
        else if (e.key === "ArrowUp")
          setActive((index - 1 + found.length) % found.length)
        else if ((e.key === "Enter" && !e.shiftKey) || e.key === "Tab")
          pick(found[index])
        else if (e.key === "Escape") {
          dismissedRef.current = open.start
          setToken(null)
        } else return
        e.preventDefault()
        e.stopPropagation()
      }}
      {...props}
    >
      {open && found.length > 0 && (
        <MentionPicker
          id={id}
          items={found}
          activeIndex={index}
          onActiveIndexChange={setActive}
          onSelect={pick}
          className="absolute z-20 max-w-[calc(100%-1rem)]"
          style={{ left: open.left, bottom: open.bottom }}
        />
      )}
      <span role="status" className="sr-only">
        {open &&
          found.length > 0 &&
          `${found[index].name}, ${index + 1} of ${found.length}`}
      </span>
      {children}
    </div>
  )
}

/** Highlighted @mention inside message text. */
function MentionPill({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="mention-pill"
      className={cn("cursor-pointer text-wa-link hover:underline", className)}
      {...props}
    />
  )
}

/** Replaces the composer while messages are being selected. */
function MultiSelectBar({
  className,
  count,
  onCancel,
  children,
  ...props
}: React.ComponentProps<"div"> & { count: number; onCancel?: () => void }) {
  return (
    <div
      role="toolbar"
      data-slot="multi-select-bar"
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
        <IcClose className="size-6" />
      </button>
      <span className="flex-1 text-base">{count} selected</span>
      {children ?? (
        <>
          <MultiSelectBarAction label="Copy">
            <IcContentCopy />
          </MultiSelectBarAction>
          <MultiSelectBarAction label="Star">
            <IcGrade />
          </MultiSelectBarAction>
          <MultiSelectBarAction label="Delete">
            <IcDelete />
          </MultiSelectBarAction>
          <MultiSelectBarAction label="Forward">
            <IcFastForward />
          </MultiSelectBarAction>
        </>
      )}
    </div>
  )
}

function MultiSelectBarAction({
  className,
  label,
  ...props
}: React.ComponentProps<"button"> & { label: string }) {
  return (
    <button
      data-slot="multi-select-bar-action"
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

/** Bar under the chat header showing the current pinned message. */
function PinnedMessagesBanner({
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
    <div
      data-slot="pinned-messages-banner"
      className={cn(
        "flex h-12 shrink-0 items-center gap-3 border-b bg-background px-4",
        className
      )}
    >
      {total > 1 && (
        <span className="flex h-8 w-[3px] flex-col gap-0.5">
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              className={cn(
                "flex-1 rounded-full",
                i === current
                  ? "bg-wa-action-emphasized"
                  : "bg-wa-badge-muted-dot"
              )}
            />
          ))}
        </span>
      )}
      <IcPushPin className="size-4 shrink-0 rotate-45 text-muted-foreground" />
      <button
        type="button"
        className="min-w-0 flex-1 cursor-pointer truncate text-left text-sm"
        {...props}
      >
        {children}
      </button>
      {onUnpin && (
        <button
          type="button"
          aria-label="Unpin"
          onClick={onUnpin}
          className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-wa-highlight"
        >
          <IcClose className="size-4" />
        </button>
      )}
    </div>
  )
}

/**
 * Chevron that fades in on the top-right of a hovered MessageBubble and
 * opens the message menu (wrap it in a DropdownMenuTrigger).
 */
function MessageMenuTrigger({
  className,
  ...props
}: React.ComponentProps<"button">) {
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
      <IcExpandMore className="size-5" />
    </button>
  )
}

export {
  MentionPicker,
  ComposerMentions,
  useMentions,
  MentionPill,
  MultiSelectBar,
  MultiSelectBarAction,
  PinnedMessagesBanner,
  MessageMenuTrigger,
}
