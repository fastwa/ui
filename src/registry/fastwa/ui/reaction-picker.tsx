"use client"

import * as React from "react"
import { Slot } from "radix-ui"
import { IcAdd, IcMoodAdd } from "@/registry/fastwa/lib/icons"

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
          <IcAdd className="size-5" />
        </button>
      )}
    </div>
  )
}

/** Small round button that appears next to a hovered bubble. */
function ReactionTrigger({
  className,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      type={asChild ? undefined : "button"}
      aria-label="React"
      data-slot="reaction-trigger"
      className={cn(
        "flex size-7 cursor-pointer items-center justify-center rounded-full bg-wa-bubble-system/80 text-muted-foreground shadow-wa-bubble transition-opacity hover:text-foreground",
        className
      )}
      {...props}
    >
      <Slot.Slottable>{children}</Slot.Slottable>
      {(asChild || !children) && <IcMoodAdd className="size-5" />}
    </Comp>
  )
}

type Reactor = {
  id: string
  name: React.ReactNode
  avatar?: React.ReactNode
  emoji: string
  self?: boolean
}

/**
 * Who reacted: "{n} reactions" title, an All tab
 * plus one tab per emoji, and a list where your own row reads
 * "Click to remove".
 */
function ReactionDetailsPane({
  className,
  reactors,
  tab,
  onTabChange,
  onRemove,
  ...props
}: React.ComponentProps<"div"> & {
  reactors: Reactor[]
  /** Emoji of the open tab, null for All. */
  tab: string | null
  onTabChange: (tab: string | null) => void
  onRemove?: (r: Reactor) => void
}) {
  const counts = React.useMemo(() => {
    const m = new Map<string, number>()
    for (const r of reactors) m.set(r.emoji, (m.get(r.emoji) ?? 0) + 1)
    return [...m]
  }, [reactors])
  const shown = tab ? reactors.filter((r) => r.emoji === tab) : reactors
  return (
    <div
      data-slot="reaction-details-pane"
      className={cn("flex w-[340px] flex-col", className)}
      {...props}
    >
      <p className="px-3 pt-4 text-base select-text">
        {reactors.length === 1 ? "1 reaction" : `${reactors.length} reactions`}
      </p>
      <div role="tablist" className="flex gap-1 px-2 pt-2">
        {[null, ...counts.map(([e]) => e)].map((e) => {
          const selected = tab === e
          return (
            <button
              key={e ?? "all"}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onTabChange(e)}
              className={cn(
                "flex h-10 cursor-pointer items-center gap-1 border-b-[3px] px-3 text-sm transition-colors",
                selected
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {e ? <Emoji emoji={e} size={18} /> : "All"}
              <span>
                {e ? counts.find(([x]) => x === e)![1] : reactors.length}
              </span>
            </button>
          )
        })}
      </div>
      <div className="h-px bg-border" />
      <ul className="max-h-[296px] min-h-[151px] overflow-y-auto py-2">
        {shown.map((r) => (
          <li key={r.id}>
            <button
              type="button"
              disabled={!r.self}
              onClick={() => onRemove?.(r)}
              className="flex w-full items-center gap-3 px-4 py-2 text-left enabled:cursor-pointer enabled:hover:bg-wa-highlight"
            >
              <span className="size-10 shrink-0 [&>*]:!size-full">
                {r.avatar}
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-base">{r.name}</span>
                {r.self && (
                  <span className="text-sm text-muted-foreground">
                    Click to remove
                  </span>
                )}
              </span>
              <Emoji emoji={r.emoji} size={22} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export {
  ReactionPicker,
  ReactionTrigger,
  ReactionDetailsPane,
  DEFAULT_REACTIONS,
}
export type { Reactor }
