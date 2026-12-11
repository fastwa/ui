"use client"

import * as React from "react"
import { Clock3, Copy, Info, Package, Plus, PlusCircle, Search, Send, Share2, Star, Trash2, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/fastwa/ui/button"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/registry/fastwa/ui/context-menu"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/registry/fastwa/ui/dialog"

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

/** Category filters from WAWebStickerPanel, matched against sticker emojis. */
const STICKER_CATEGORIES: { name: string; emojis: string[] }[] = [
  { name: "Love", emojis: ["❤️", "😍", "🥰", "😘", "💕"] },
  { name: "Greetings", emojis: ["👋", "🙋", "🤝"] },
  { name: "Happy", emojis: ["😀", "😄", "😂", "🤣", "😊"] },
  { name: "Sad", emojis: ["😢", "😭", "😞", "🥺"] },
  { name: "Angry", emojis: ["😠", "😡", "🤬"] },
  { name: "Celebrate", emojis: ["🎉", "🥳", "🎊", "🍾"] },
]

/**
 * Sticker picker (WAWebStickerPanel): Recent and Favorite tabs (with their
 * empty states), pack tabs, "+" to create, category chips, search with the
 * "Search via WhatsApp sticker store" footer, and a per-sticker context
 * menu (WAWebStickerPanelContentStickerItem): Send sticker, Add to / Remove
 * from Favorites, Copy sticker image, Remove from recents, View pack.
 * Favorites are controlled with `favorites` + `onFavoritesChange`, or kept
 * internally.
 */
function StickerPicker({
  className,
  packs,
  recent: recentProp = [],
  favorites: favoritesProp,
  onFavoritesChange,
  onSelect,
  onCreate,
  onCopy,
  onStoreSearch,
  columns = 5,
  searchPlaceholder = "Search stickers",
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  packs: StickerPack[]
  recent?: Sticker[]
  favorites?: Sticker[]
  onFavoritesChange?: (favorites: Sticker[]) => void
  onSelect?: (sticker: Sticker, pack?: StickerPack) => void
  onCreate?: () => void
  /** Copy sticker image. */
  onCopy?: (sticker: Sticker) => void
  /** "Search via WhatsApp sticker store" footer under search results. */
  onStoreSearch?: (query: string) => void
  columns?: number
  searchPlaceholder?: string
}) {
  const [query, setQuery] = React.useState("")
  const [category, setCategory] = React.useState<string | null>(null)
  const [favState, setFavState] = React.useState<Sticker[]>(favoritesProp ?? [])
  const favorites = favoritesProp && onFavoritesChange ? favoritesProp : favState
  const setFavorites = (f: Sticker[]) => (onFavoritesChange ? onFavoritesChange(f) : setFavState(f))
  const [recent, setRecent] = React.useState<Sticker[]>(recentProp)
  const [showAll, setShowAll] = React.useState(false)
  const [details, setDetails] = React.useState<Sticker | null>(null)
  const [packInfo, setPackInfo] = React.useState<StickerPack | null>(null)

  const tabs = [
    { id: "__recent", name: "Recent", stickers: recent },
    { id: "__favorites", name: "Favorite", stickers: favorites },
    ...packs,
  ]
  const [activeId, setActiveId] = React.useState(recent.length ? "__recent" : packs[0]?.id ?? "__recent")
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0]
  const isFav = (st: Sticker) => favorites.some((f) => f.id === st.id)
  const packOf = (st: Sticker) => packs.find((p) => p.stickers.some((x) => x.id === st.id))
  const send = (st: Sticker) => {
    setRecent((r) => [st, ...r.filter((x) => x.id !== st.id)].slice(0, 32))
    onSelect?.(st, packOf(st))
  }
  const toggleFav = (st: Sticker) => setFavorites(isFav(st) ? favorites.filter((f) => f.id !== st.id) : [st, ...favorites])

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    const cat = STICKER_CATEGORIES.find((c) => c.name === category)
    if (!q && !cat) return null
    return packs.flatMap((p) =>
      p.stickers.filter((st) =>
        cat ? st.emojis?.some((e) => cat.emojis.includes(e)) : st.label?.toLowerCase().includes(q) || st.emojis?.some((e) => e === q)
      )
    )
  }, [query, category, packs])

  const all = results ?? active?.stickers ?? []
  const limit = results && !showAll ? columns * 3 : Infinity
  const items = all.slice(0, limit)
  const empty =
    !results && active?.id === "__recent"
      ? "You haven't sent any stickers yet"
      : !results && active?.id === "__favorites"
        ? "You haven't favorited any stickers yet"
        : "No stickers found"

  return (
    <div data-slot="sticker-picker" className={cn("flex h-[360px] w-full min-w-0 flex-col bg-wa-tray", className)} {...props}>
      <div role="tablist" className="flex h-12 shrink-0 items-stretch gap-1 overflow-x-auto px-2 [scrollbar-width:none]">
        {tabs.map((t) => {
          const isActive = !results && t.id === active?.id
          const icon =
            t.id === "__recent" ? (
              <Clock3 className="size-5" />
            ) : t.id === "__favorites" ? (
              <Star className="size-5" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={("icon" in t && t.icon) || t.stickers[0]?.src} alt="" className="size-7 object-contain" />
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
                setCategory(null)
                setActiveId(t.id)
              }}
              className={cn(
                "relative flex w-11 shrink-0 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:text-foreground",
                "after:absolute after:inset-x-2 after:bottom-0 after:h-1 after:rounded-t-full after:bg-primary after:opacity-0 after:transition-opacity",
                isActive && "text-wa-action-emphasized after:opacity-100"
              )}
            >
              {icon}
            </button>
          )
        })}
        {onCreate && (
          /* WAWebStickerStoreButton: trailing "+" after the packs */
          <button
            type="button"
            aria-label="Create sticker"
            onClick={onCreate}
            className="ml-auto flex w-11 shrink-0 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground"
          >
            <PlusCircle className="size-6" />
          </button>
        )}
      </div>

      <div className="flex shrink-0 flex-col gap-2 px-3 py-2">
        <div className="flex h-10 flex-1 items-center gap-3 rounded-full bg-wa-wash px-4 ring-primary transition-colors focus-within:bg-background focus-within:ring-2">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setCategory(null)
              setShowAll(false)
            }}
            placeholder={searchPlaceholder}
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          {query && (
            <button type="button" aria-label="Clear" onClick={() => setQuery("")} className="cursor-pointer text-muted-foreground">
              <X className="size-4" />
            </button>
          )}
        </div>
        <div className="flex gap-1.5 overflow-x-auto [scrollbar-width:none]">
          {STICKER_CATEGORIES.map((c) => (
            <button
              key={c.name}
              type="button"
              aria-pressed={category === c.name}
              onClick={() => {
                setQuery("")
                setShowAll(false)
                setCategory(category === c.name ? null : c.name)
              }}
              className={cn(
                "h-7 shrink-0 cursor-pointer rounded-full border px-3 text-xs transition-colors",
                category === c.name ? "border-transparent bg-wa-accent-deemphasized text-wa-accent-emphasized" : "hover:bg-wa-highlight"
              )}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-3 [scrollbar-width:thin]">
        {!results && active && (
          <div className="flex items-center pt-1 pb-2">
            <h3 className="flex-1 text-sm font-medium text-muted-foreground">{active.name}</h3>
            {"stickers" in active && !active.id.startsWith("__") && (
              <button type="button" onClick={() => setPackInfo(active as StickerPack)} className="cursor-pointer text-xs text-wa-link hover:underline">
                Sticker pack info
              </button>
            )}
          </div>
        )}
        {items.length === 0 && !(onCreate && !results && active?.id === "__recent") ? (
          <p className="p-6 text-center text-sm text-muted-foreground">{empty}</p>
        ) : (
          <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
            {onCreate && !results && (active?.id === "__recent" || active?.id === "__favorites") && (
              /* WAWebStickerMakerEntryPoint tile */
              <button
                type="button"
                onClick={onCreate}
                className="m-1.5 flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border text-xs text-muted-foreground hover:bg-wa-highlight"
              >
                <Plus className="size-6" />
                Create
              </button>
            )}
            {items.map((st) => (
              <ContextMenu key={st.id}>
                <ContextMenuTrigger asChild>
                  <button
                    type="button"
                    aria-label={st.label ? `Send ${st.label} sticker` : "Send sticker"}
                    onClick={() => send(st)}
                    className="flex aspect-square cursor-pointer items-center justify-center rounded-xl p-1.5 transition-[background-color,transform] outline-none hover:bg-wa-highlight focus-visible:bg-wa-highlight active:scale-95"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={st.src} alt={st.label ?? "Sticker with no label"} loading="lazy" className="size-full object-contain" />
                  </button>
                </ContextMenuTrigger>
                <ContextMenuContent>
                  <ContextMenuItem onSelect={() => send(st)}><Send /> Send sticker</ContextMenuItem>
                  <ContextMenuItem onSelect={() => toggleFav(st)}>
                    <Star /> {isFav(st) ? "Remove from Favorites" : "Add to Favorites"}
                  </ContextMenuItem>
                  {onCopy && <ContextMenuItem onSelect={() => onCopy(st)}><Copy /> Copy sticker image</ContextMenuItem>}
                  <ContextMenuItem onSelect={() => setDetails(st)}><Info /> Sticker details</ContextMenuItem>
                  {packOf(st) && <ContextMenuItem onSelect={() => setPackInfo(packOf(st)!)}><Package /> View pack</ContextMenuItem>}
                  {active?.id === "__recent" && !results && (
                    <ContextMenuItem onSelect={() => setRecent((r) => r.filter((x) => x.id !== st.id))}><Trash2 /> Remove from recents</ContextMenuItem>
                  )}
                </ContextMenuContent>
              </ContextMenu>
            ))}
          </div>
        )}
        {results && all.length > items.length && (
          /* WAWebStickerSuggestionResults */
          <button type="button" onClick={() => setShowAll(true)} className="mt-2 w-full cursor-pointer py-2 text-sm font-medium text-wa-link hover:underline">
            Show more results
          </button>
        )}
        {query && onStoreSearch && (
          <button
            type="button"
            onClick={() => onStoreSearch(query)}
            className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl py-3 text-sm text-wa-link hover:bg-wa-highlight"
          >
            <Search className="size-4" /> Search via WhatsApp sticker store
          </button>
        )}
      </div>

      {/* WAWebStickersDetailsDrawerModal + WAWebStickerDetailsStickerPackInfo */}
      <Dialog open={details !== null} onOpenChange={(o) => !o && setDetails(null)}>
        <DialogContent className="sm:max-w-[380px]">
          <DialogHeader>
            <DialogTitle>Sticker details</DialogTitle>
          </DialogHeader>
          {details && (
            <div className="flex flex-col items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={details.src} alt={details.label ?? "Sticker with no label"} className="size-40 object-contain" />
              {packOf(details) && <p className="text-sm text-muted-foreground">{packOf(details)!.name}</p>}
              <p className="text-center text-sm text-muted-foreground">View this sticker on your phone to learn how to access and use it.</p>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => details && toggleFav(details)}>
              {details && isFav(details) ? "Remove From Favorites" : "Add to Favorites"}
            </Button>
            <Button
              onClick={() => {
                if (details) send(details)
                setDetails(null)
              }}
            >
              Send to this chat
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* WAWebStickerPackInfoDetailsDrawerModal + WAWebStickerPackDrawerButton */}
      <Dialog open={packInfo !== null} onOpenChange={(o) => !o && setPackInfo(null)}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>Sticker pack info</DialogTitle>
          </DialogHeader>
          {packInfo && (
            <>
              <p className="text-base">{packInfo.name}</p>
              <p className="text-sm text-muted-foreground">{packInfo.stickers.length} stickers</p>
              <div className="grid grid-cols-5 gap-2">
                {packInfo.stickers.map((st) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={st.id} src={st.src} alt={st.label ?? "Sticker with no label"} className="aspect-square object-contain" />
                ))}
              </div>
            </>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setPackInfo(null)}>Close</Button>
            <Button onClick={() => packInfo && navigator.clipboard?.writeText(packInfo.name)}>
              <Share2 /> Share this pack
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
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

export { StickerPicker, StickerMessage, STICKER_CATEGORIES }
