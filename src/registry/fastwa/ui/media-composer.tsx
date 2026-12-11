"use client"

import * as React from "react"
import { Crop, Plus, SendHorizontal, Smile, Type, Undo2, X } from "lucide-react"

import { cn } from "@/lib/utils"

export type ComposerMedia = {
  id: string
  src: string
  type: "image" | "video" | "document"
  name?: string
  caption?: string
}

/**
 * "Send media" screen that replaces the conversation after picking files:
 * editing toolbar, large preview, caption field, thumbnails strip with
 * "+" to add more, and the send button.
 */
function MediaComposer({
  className,
  items,
  onItemsChange,
  onAdd,
  onClose,
  onSend,
  recipient,
  ...props
}: React.ComponentProps<"div"> & {
  items: ComposerMedia[]
  onItemsChange?: (items: ComposerMedia[]) => void
  onAdd?: () => void
  onClose?: () => void
  onSend?: (items: ComposerMedia[]) => void
  /** Name shown in the send pill. */
  recipient?: React.ReactNode
}) {
  const [activeId, setActiveId] = React.useState(items[0]?.id)
  const active = items.find((i) => i.id === activeId) ?? items[0]

  const update = (patch: Partial<ComposerMedia>) =>
    onItemsChange?.(items.map((i) => (i.id === active?.id ? { ...i, ...patch } : i)))

  const tool =
    "flex size-10 cursor-pointer items-center justify-center rounded-full text-wa-action transition-colors hover:bg-wa-highlight [&_svg]:size-5"

  return (
    <div
      data-slot="media-composer"
      className={cn("flex h-full min-h-0 flex-col bg-wa-wash duration-200 animate-in fade-in-0 slide-in-from-bottom-4", className)}
      {...props}
    >
      <header className="flex h-16 shrink-0 items-center gap-2 px-4">
        <button type="button" aria-label="Close" onClick={onClose} className={tool}>
          <X className="!size-6" />
        </button>
        <div className="flex flex-1 items-center justify-center gap-1">
          {active?.type === "image" && (
            <>
              <button type="button" aria-label="Emoji" className={tool}><Smile /></button>
              <button type="button" aria-label="Text" className={tool}><Type /></button>
              <button type="button" aria-label="Crop" className={tool}><Crop /></button>
              <button type="button" aria-label="Undo" className={tool}><Undo2 /></button>
            </>
          )}
        </div>
        <span className="size-10" />
      </header>

      <div className="flex min-h-0 flex-1 items-center justify-center px-10 py-4">
        {active?.type === "image" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={active.id} src={active.src} alt="" className="max-h-full max-w-full rounded-md object-contain shadow-wa-bubble" />
        ) : active?.type === "video" ? (
          <video key={active.id} src={active.src} controls className="max-h-full max-w-full rounded-md" />
        ) : active ? (
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="flex h-24 w-[72px] items-end justify-center rounded-md bg-wa-avatar-gray-foreground pb-2 text-xs font-bold text-white uppercase">
              {active.name?.split(".").pop()}
            </span>
            <span className="text-sm">{active.name}</span>
            <span className="text-xs text-muted-foreground">No preview available</span>
          </div>
        ) : null}
      </div>

      <div className="mx-auto w-full max-w-[640px] shrink-0 px-6">
        <input
          value={active?.caption ?? ""}
          onChange={(e) => update({ caption: e.target.value })}
          placeholder="Add a caption"
          className="h-11 w-full rounded-xl bg-background px-4 text-[15px] shadow-wa-bubble outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
        />
      </div>

      <footer className="flex shrink-0 items-center gap-4 border-t px-6 py-4 mt-4">
        <div className="flex min-w-0 flex-1 items-center justify-center gap-2 overflow-x-auto p-1.5">
          {items.map((i) => (
            <div key={i.id} className="group/thumb relative shrink-0">
              <button
                type="button"
                aria-label="Select"
                onClick={() => setActiveId(i.id)}
                className={cn(
                  "block size-14 cursor-pointer overflow-hidden rounded-md ring-offset-2 ring-offset-wa-wash transition-shadow",
                  i.id === active?.id ? "ring-2 ring-primary" : "opacity-80 hover:opacity-100"
                )}
              >
                {i.type === "image" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={i.src} alt="" className="size-full object-cover" />
                ) : (
                  <span className="flex size-full items-center justify-center bg-wa-highlight text-[10px] font-semibold uppercase">
                    {i.type === "video" ? "Video" : i.name?.split(".").pop()}
                  </span>
                )}
              </button>
              {items.length > 1 && (
                <button
                  type="button"
                  aria-label="Remove"
                  onClick={() => {
                    const next = items.filter((x) => x.id !== i.id)
                    onItemsChange?.(next)
                    if (i.id === active?.id) setActiveId(next[0]?.id)
                  }}
                  className="absolute -top-1.5 -right-1.5 hidden size-5 cursor-pointer items-center justify-center rounded-full bg-wa-inverse text-wa-inverse-foreground group-hover/thumb:flex"
                >
                  <X className="size-3" />
                </button>
              )}
            </div>
          ))}
          {onAdd && (
            <button
              type="button"
              aria-label="Add file"
              onClick={onAdd}
              className="flex size-14 shrink-0 cursor-pointer flex-col items-center justify-center rounded-md text-xs text-muted-foreground ring-1 ring-input ring-inset hover:bg-wa-highlight"
            >
              <Plus className="size-5" />
              Add file
            </button>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-3">
          {recipient && <span className="hidden max-w-[160px] truncate text-sm text-muted-foreground sm:block">{recipient}</span>}
          <button
            type="button"
            aria-label="Send"
            onClick={() => onSend?.(items)}
            className="relative flex size-[60px] cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-wa-floating transition-transform active:scale-95"
          >
            <SendHorizontal className="size-7" />
            {items.length > 1 && (
              <span className="absolute -top-1 -right-1 flex size-6 items-center justify-center rounded-full border-2 border-wa-wash bg-background text-xs font-semibold text-foreground">
                {items.length}
              </span>
            )}
          </button>
        </div>
      </footer>
    </div>
  )
}

export { MediaComposer }
