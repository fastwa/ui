"use client"

import * as React from "react"
import { IcGif } from "@/registry/fastwa/icons/ic-gif"
import { IcMood } from "@/registry/fastwa/icons/ic-mood"
import { IcSticker } from "@/registry/fastwa/icons/ic-sticker"

import { cn } from "@/lib/utils"

type ExpressionTab = "emoji" | "gif" | "sticker"

/**
 * Tray that opens above the composer with Emoji / GIF / Stickers.
 * Pass each picker as a slot; only the ones provided get a tab.
 */
function ExpressionPicker({
  className,
  emoji,
  gif,
  sticker,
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
  tab: ExpressionTab
  onTabChange: (tab: ExpressionTab) => void
}) {
  const tabs = [
    // Labels of the web client's tabs.
    emoji && {
      id: "emoji" as const,
      label: "Emojis selector",
      icon: <IcMood className="size-5" />,
    },
    gif && {
      id: "gif" as const,
      label: "Gifs selector",
      icon: <IcGif className="size-6" />,
    },
    sticker && {
      id: "sticker" as const,
      label: "Stickers selector",
      icon: <IcSticker className="size-5" />,
    },
  ].filter(Boolean) as {
    id: ExpressionTab
    label: string
    icon: React.ReactNode
  }[]

  const ref = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    if (variant !== "floating" || !onClose) return
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    const down = (e: PointerEvent) => {
      const t = e.target as Element
      // Clicks on the composer's own toggle are handled by the toggle.
      if (
        ref.current &&
        !ref.current.contains(t) &&
        !t.closest?.("[data-slot=composer]")
      )
        onClose()
    }
    document.addEventListener("keydown", key)
    document.addEventListener("pointerdown", down)
    return () => {
      document.removeEventListener("keydown", key)
      document.removeEventListener("pointerdown", down)
    }
  }, [variant, onClose])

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
      const left = Math.min(
        Math.max(r.left + r.width / 2 - w / 2, margin),
        window.innerWidth - w - margin
      )
      // Written straight to the element: a position is not worth a render.
      Object.assign(el.style, {
        position: "fixed",
        left: `${left}px`,
        bottom: `${window.innerHeight - r.top + gap}px`,
        maxHeight: `${r.top - gap - margin}px`,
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
      data-slot="expression-picker"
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
      style={style}
      {...props}
    >
      <div className="min-h-0 flex-1">
        {tab === "emoji" && emoji}
        {tab === "gif" && gif}
        {tab === "sticker" && sticker}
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
          <div
            className={cn(
              "flex items-center",
              variant === "floating" &&
                "divide-x overflow-hidden rounded-full border"
            )}
          >
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                aria-label={t.label}
                title={t.label}
                onClick={() => onTabChange(t.id)}
                className={cn(
                  "flex h-9 cursor-pointer items-center justify-center px-4 text-muted-foreground transition-colors hover:bg-wa-highlight",
                  variant === "floating" ? "w-[68px]" : "rounded-full",
                  tab === t.id &&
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

export { ExpressionPicker, type ExpressionTab }
