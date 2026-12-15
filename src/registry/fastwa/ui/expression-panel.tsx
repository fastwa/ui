"use client"

import * as React from "react"
import { Smile } from "lucide-react"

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
  variant = "floating",
  onClose,
  anchor,
  style,
  ...props
}: React.ComponentProps<"div"> & {
  /**
   * "floating": the web client's popover card above the composer
   * (rounded, shadowed, pill tab switcher). "tray": full-width drawer.
   */
  variant?: "floating" | "tray"
  /** Escape / click outside (floating only). */
  onClose?: () => void
  /**
   * Floating only: the button the card opens from. Like the web client,
   * the card is centered over it (clamped to the viewport) and sits just
   * above it, so it may overlap the chat list. Without it the card is
   * placed by `className`.
   */
  anchor?: () => Element | null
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
    sticker && { id: "sticker" as const, label: "Stickers selector", icon: <StickerGlyph className="size-5" /> },
  ].filter(Boolean) as { id: ExpressionTab; label: string; icon: React.ReactNode }[]

  const ref = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    if (variant !== "floating" || !onClose) return
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    const down = (e: PointerEvent) => {
      const t = e.target as Element
      // Clicks on the composer's own toggle are handled by the toggle.
      if (ref.current && !ref.current.contains(t) && !t.closest?.("[data-slot=composer]")) onClose()
    }
    document.addEventListener("keydown", key)
    document.addEventListener("pointerdown", down)
    return () => {
      document.removeEventListener("keydown", key)
      document.removeEventListener("pointerdown", down)
    }
  }, [variant, onClose])

  const [pos, setPos] = React.useState<React.CSSProperties | null>(null)
  React.useLayoutEffect(() => {
    if (variant !== "floating" || !anchor) return
    const place = () => {
      const el = ref.current
      const a = anchor()
      if (!el || !a) return
      const r = a.getBoundingClientRect()
      const margin = 8
      const gap = 16
      const w = el.offsetWidth
      const left = Math.min(Math.max(r.left + r.width / 2 - w / 2, margin), window.innerWidth - w - margin)
      setPos({
        position: "fixed",
        left,
        bottom: window.innerHeight - r.top + gap,
        maxHeight: r.top - gap - margin,
        transformOrigin: `${r.left + r.width / 2 - left}px bottom`,
      })
    }
    place()
    window.addEventListener("resize", place)
    return () => window.removeEventListener("resize", place)
  }, [variant, anchor])

  return (
    <div
      ref={ref}
      data-slot="expression-panel"
      data-variant={variant}
      role={variant === "floating" ? "dialog" : undefined}
      aria-label={variant === "floating" ? "Emojis, GIFs, Stickers" : undefined}
      className={cn(
        "flex flex-col overflow-hidden duration-200 ease-wa-emphasized animate-in fade-in-0",
        variant === "floating"
          ? // Pickers paint with wa-tray: map it to the popover surface here.
            "rounded-2xl bg-popover shadow-wa-menu slide-in-from-bottom-2 zoom-in-[0.98] origin-bottom-left [--color-wa-tray:var(--color-popover)]"
          : "w-full border-t bg-wa-tray slide-in-from-bottom-4",
        className
      )}
      style={pos ? { ...style, ...pos } : style}
      {...props}
    >
      <div className="min-h-0 flex-1">
        {current === "emoji" && emoji}
        {current === "gif" && gif}
        {current === "sticker" && sticker}
      </div>
      {tabs.length > 1 && (
        <div
          role="tablist"
          aria-label="Emojis, GIFs, Stickers"
          className={cn(
            "flex shrink-0 items-center justify-center",
            variant === "floating" ? "py-2" : "h-12 gap-2 border-t"
          )}
        >
          <div className={cn("flex items-center", variant === "floating" && "divide-x overflow-hidden rounded-full border")}>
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
                "flex h-9 cursor-pointer items-center justify-center px-4 text-muted-foreground transition-colors hover:bg-wa-highlight",
                variant === "floating" ? "w-[68px]" : "rounded-full",
                current === t.id &&
                  (variant === "floating"
                    ? "bg-wa-highlight text-foreground"
                    : "bg-wa-filter-selected text-wa-accent-emphasized hover:bg-wa-filter-selected")
              )}
            >
              {t.icon}
            </button>
          ))}
          </div>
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

/** wds-ic-sticker-smiley, the web client's sticker glyph. */
function StickerGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M8.5 10.25a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm8.5-1.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.82 19.98A6.97 6.97 0 0 1 12 22H9.27A7.27 7.27 0 0 1 2 14.73V9.27A7.27 7.27 0 0 1 9.27 2h5.46A7.27 7.27 0 0 1 22 9.27v2.54c0 1.94-.77 3.8-2.15 5.17l-3.03 3ZM14.72 4H9.28A5.27 5.27 0 0 0 4 9.27v5.46A5.27 5.27 0 0 0 9.27 20h2.06a.9.9 0 0 0 .68-.88l-.02-2.26v-.11a5.5 5.5 0 0 1-4.65-2.6.6.6 0 0 1 .03-.6c.12-.2.3-.3.53-.3h5.7a4.8 4.8 0 0 1 3.22-1.23l2.26.01c.5 0 .9-.4.9-.9V9.07H20A5.27 5.27 0 0 0 14.73 4Zm-.71 15.11c0 .15-.01.3-.04.44a4.96 4.96 0 0 0 1.44-.99l3.03-3c.46-.46.83-.99 1.09-1.56-.15.02-.3.03-.46.03h-2.26A2.8 2.8 0 0 0 14 16.84l.02 2.26Z"
      />
    </svg>
  )
}

export { ExpressionPanel, type ExpressionTab }
