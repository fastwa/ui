"use client"

import * as React from "react"
import { Clock3, Plus, Search, Star, X } from "lucide-react"

import { cn } from "@/lib/utils"

export type Sticker = {
  id: string
  src: string
  /** Accessible label / emoji association used by search. */
  label?: string
  emojis?: string[]
}

export type StickerPack = {
  id: string
  name: string
  /** Image shown in the pack tab bar. Defaults to the first sticker. */
  icon?: string
  stickers: Sticker[]
}

/**
 * Sticker picker: pack tabs (recent, favorites, packs, "+" to create),
 * search by label/emoji and a 4-column grid of 96px stickers.
 */
function StickerPicker({
  className,
  packs,
  recent = [],
  favorites = [],
  onSelect,
  onCreate,
  columns = 4,
  searchPlaceholder = "Search stickers",
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  packs: StickerPack[]
  recent?: Sticker[]
  favorites?: Sticker[]
  onSelect?: (sticker: Sticker, pack?: StickerPack) => void
  onCreate?: () => void
  columns?: number
  searchPlaceholder?: string
}) {
  const [query, setQuery] = React.useState("")
  const tabs = React.useMemo(
    () => [
      ...(recent.length ? [{ id: "__recent", name: "Recent", stickers: recent }] : []),
      ...(favorites.length ? [{ id: "__favorites", name: "Favorites", stickers: favorites }] : []),
      ...packs,
    ],
    [packs, recent, favorites]
  )
  const [activeId, setActiveId] = React.useState(tabs[0]?.id)
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0]

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return null
    return packs.flatMap((p) =>
      p.stickers.filter(
        (s) => s.label?.toLowerCase().includes(q) || s.emojis?.some((e) => e === q)
      )
    )
  }, [query, packs])

  const items = results ?? active?.stickers ?? []

  return (
    <div
      data-slot="sticker-picker"
      className={cn("flex h-[360px] w-full min-w-0 flex-col bg-wa-tray", className)}
      {...props}
    >
      <div role="tablist" className="flex h-12 shrink-0 items-center gap-1 overflow-x-auto border-b px-2 [scrollbar-width:none]">
        {onCreate && (
          <button
            type="button"
            aria-label="Create sticker"
            onClick={onCreate}
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:bg-wa-highlight"
          >
            <Plus className="size-5" />
          </button>
        )}
        {tabs.map((t) => {
          const isActive = !results && t.id === active?.id
          const icon =
            t.id === "__recent" ? (
              <Clock3 className="size-5" />
            ) : t.id === "__favorites" ? (
              <Star className="size-5" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={("icon" in t && t.icon) || t.stickers[0]?.src}
                alt=""
                className="size-7 object-contain"
              />
            )
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={t.name}
              title={t.name}
              onClick={() => {
                setQuery("")
                setActiveId(t.id)
              }}
              className={cn(
                "relative flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-wa-highlight",
                isActive && "bg-wa-highlight text-wa-action-emphasized"
              )}
            >
              {icon}
            </button>
          )
        })}
      </div>

      <div className="flex shrink-0 items-center px-3 py-2">
        <div className="flex h-9 flex-1 items-center gap-2 rounded-full bg-background px-3 ring-ring focus-within:ring-2">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          {query && (
            <button type="button" aria-label="Clear" onClick={() => setQuery("")} className="cursor-pointer text-muted-foreground">
              <X className="size-4" />
            </button>
          )}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-3 [scrollbar-width:thin]">
        {!results && active && (
          <h3 className="pt-1 pb-2 text-sm font-medium text-muted-foreground">{active.name}</h3>
        )}
        {items.length === 0 ? (
          <p className="p-6 text-center text-sm text-muted-foreground">No stickers found</p>
        ) : (
          <div
            className="grid gap-2"
            style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
          >
            {items.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-label={s.label ?? "Sticker"}
                onClick={() => onSelect?.(s, packs.find((p) => p.stickers.includes(s)))}
                className="flex aspect-square cursor-pointer items-center justify-center rounded-xl p-1.5 transition-[background-color,transform] outline-none hover:bg-wa-highlight focus-visible:bg-wa-highlight active:scale-95"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt="" loading="lazy" className="size-full object-contain" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/** Sticker message: no bubble, 190px max, meta pill in the corner. */
function StickerMessage({
  className,
  src,
  alt = "Sticker",
  time,
  status,
  ...props
}: React.ComponentProps<"div"> & {
  src: string
  alt?: string
  time?: React.ReactNode
  status?: React.ReactNode
}) {
  return (
    <div
      data-slot="sticker-message"
      className={cn("relative w-fit max-w-[190px] in-data-[direction=outgoing]:self-end", className)}
      {...props}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="size-[190px] object-contain" />
      {time != null && (
        <span className="absolute right-1 bottom-1 flex items-center gap-1 rounded-full bg-wa-bubble-system px-1.5 py-0.5 text-[11px] text-wa-bubble-meta shadow-wa-bubble">
          {time}
          {status}
        </span>
      )}
    </div>
  )
}

export { StickerPicker, StickerMessage }
