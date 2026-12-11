"use client"

import * as React from "react"
import { Plus } from "lucide-react"

import { cn } from "@/lib/utils"
import { Emoji } from "@/registry/fastwa/ui/emoji"

const DEFAULT_REACTIONS = ["👍", "❤️", "😂", "😮", "😢", "🙏"]

/**
 * Quick reaction bar shown above a message (hover / long press).
 * The "+" opens the full emoji picker.
 */
function ReactionPicker({
  className,
  reactions = DEFAULT_REACTIONS,
  selected,
  onSelect,
  onMore,
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  reactions?: string[]
  selected?: string
  onSelect?: (emoji: string) => void
  onMore?: () => void
}) {
  return (
    <div
      role="toolbar"
      aria-label="Reactions"
      data-slot="reaction-picker"
      className={cn(
        "flex w-fit items-center gap-0.5 rounded-full bg-popover p-1 shadow-wa-menu",
        "origin-bottom duration-200 ease-wa-emphasized animate-in fade-in-0 zoom-in-75",
        className
      )}
      {...props}
    >
      {reactions.map((r, i) => (
        <button
          key={r}
          type="button"
          aria-label={`React with ${r}`}
          aria-pressed={selected === r}
          onClick={() => onSelect?.(r)}
          className={cn(
            "flex size-10 cursor-pointer items-center justify-center rounded-full text-[26px] leading-none transition-transform duration-150 outline-none hover:scale-125 focus-visible:bg-wa-highlight",
            "animate-in fade-in-0 slide-in-from-bottom-2 fill-mode-backwards",
            selected === r && "bg-wa-highlight"
          )}
          style={{ animationDelay: `${i * 25}ms` }}
        >
          <Emoji emoji={r} size={30} />
        </button>
      ))}
      {onMore && (
        <button
          type="button"
          aria-label="More reactions"
          onClick={onMore}
          className="ml-0.5 flex size-9 cursor-pointer items-center justify-center rounded-full bg-wa-highlight text-muted-foreground transition-colors hover:text-foreground"
        >
          <Plus className="size-5" />
        </button>
      )}
    </div>
  )
}

/** Small round button that appears next to a hovered bubble. */
function ReactionTrigger({
  className,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-label="React"
      data-slot="reaction-trigger"
      className={cn(
        "flex size-7 cursor-pointer items-center justify-center rounded-full bg-wa-bubble-system/80 text-muted-foreground shadow-wa-bubble transition-opacity hover:text-foreground",
        className
      )}
      {...props}
    >
      <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <circle cx="11" cy="12" r="8" />
        <path d="M8 14.5c.8 1 1.8 1.5 3 1.5s2.2-.5 3-1.5M8.5 9.5h.01M13.5 9.5h.01" strokeLinecap="round" strokeWidth="2.2" />
        <path d="M19.5 2v5M17 4.5h5" strokeLinecap="round" />
      </svg>
    </button>
  )
}

export { ReactionPicker, ReactionTrigger, DEFAULT_REACTIONS }
