"use client"

import * as React from "react"
import { Smile, Sticker as StickerIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type ExpressionTab = "emoji" | "gif" | "sticker"

/**
 * Tray that opens above the composer with Emoji / GIF / Stickers.
 * Pass each picker as a slot; only the ones provided get a tab.
 */
function ExpressionPanel({
  className,
  emoji,
  gif,
  sticker,
  defaultTab = "emoji",
  tab,
  onTabChange,
  ...props
}: React.ComponentProps<"div"> & {
  emoji?: React.ReactNode
  gif?: React.ReactNode
  sticker?: React.ReactNode
  defaultTab?: ExpressionTab
  tab?: ExpressionTab
  onTabChange?: (tab: ExpressionTab) => void
}) {
  const [inner, setInner] = React.useState<ExpressionTab>(defaultTab)
  const current = tab ?? inner
  const set = (t: ExpressionTab) => {
    if (tab === undefined) setInner(t)
    onTabChange?.(t)
  }

  const tabs = [
    // Labels from WAWebExpressionsPanelPicker.
    emoji && { id: "emoji" as const, label: "Emojis selector", icon: <Smile className="size-5" /> },
    gif && { id: "gif" as const, label: "Gifs selector", icon: <GifGlyph /> },
    sticker && { id: "sticker" as const, label: "Stickers selector", icon: <StickerIcon className="size-5" /> },
  ].filter(Boolean) as { id: ExpressionTab; label: string; icon: React.ReactNode }[]

  return (
    <div
      data-slot="expression-panel"
      className={cn(
        "flex w-full flex-col overflow-hidden border-t bg-wa-tray duration-200 ease-wa-emphasized animate-in slide-in-from-bottom-4 fade-in-0",
        className
      )}
      {...props}
    >
      <div className="min-h-0 flex-1">
        {current === "emoji" && emoji}
        {current === "gif" && gif}
        {current === "sticker" && sticker}
      </div>
      {tabs.length > 1 && (
        <div role="tablist" aria-label="Emojis, GIFs, Stickers" className="flex h-12 shrink-0 items-center justify-center gap-2 border-t">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={current === t.id}
              aria-label={t.label}
              title={t.label}
              onClick={() => set(t.id)}
              className={cn(
                "flex h-9 cursor-pointer items-center justify-center rounded-full px-4 text-muted-foreground transition-colors hover:bg-wa-highlight",
                current === t.id && "bg-wa-filter-selected text-wa-accent-emphasized hover:bg-wa-filter-selected"
              )}
            >
              {t.icon}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function GifGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="2.5" y="5" width="19" height="14" rx="3" />
      <path d="M9.5 10.2c-.4-.5-1-.7-1.6-.7-1.2 0-2 1-2 2.5s.8 2.5 2 2.5c.8 0 1.5-.5 1.6-1.4V12H8.3M12.5 9.6v4.8M15.5 14.4V9.6h2.8M15.5 12h2.2" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
    </svg>
  )
}

export { ExpressionPanel, type ExpressionTab }
