"use client"

import * as React from "react"
import {
  IcAdd,
  IcAddCircle,
  IcClose,
  IcContentCopy,
  IcDelete,
  IcGrade,
  IcInfo,
  IcSchedule,
  IcSearch,
  IcSendFilled,
  IcShare,
  IcSticker,
} from "@/registry/fastwa/lib/icons"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/fastwa/ui/button"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/registry/fastwa/ui/context-menu"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/fastwa/ui/dialog"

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

/** Category filters, matched against sticker emojis. */
const STICKER_CATEGORIES: { name: string; emojis: string[] }[] = [
  { name: "Love", emojis: ["❤️", "😍", "🥰", "😘", "💕"] },
  { name: "Greetings", emojis: ["👋", "🙋", "🤝"] },
  { name: "Happy", emojis: ["😀", "😄", "😂", "🤣", "😊"] },
  { name: "Sad", emojis: ["😢", "😭", "😞", "🥺"] },
  { name: "Angry", emojis: ["😠", "😡", "🤬"] },
  { name: "Celebrate", emojis: ["🎉", "🥳", "🎊", "🍾"] },
]

/** Search, open tab, favorites, recents and dialogs of a StickerPicker. */
function useStickerPicker({
  packs,
  recent: initialRecent = [],
  favorites: initialFavorites = [],
}: {
  packs: StickerPack[]
  recent?: Sticker[]
  favorites?: Sticker[]
}) {
  const [query, setQuery] = React.useState("")
  const [category, setCategory] = React.useState<string | null>(null)
  const [activeId, setActiveId] = React.useState(
    initialRecent.length ? "__recent" : (packs[0]?.id ?? "__recent")
  )
  const [recent, setRecent] = React.useState(initialRecent)
  const [favorites, setFavorites] = React.useState(initialFavorites)
  const [showAll, setShowAll] = React.useState(false)
  const [details, setDetails] = React.useState<Sticker | null>(null)
  const [packInfo, setPackInfo] = React.useState<StickerPack | null>(null)
  return {
    query,
    setQuery,
    category,
    setCategory,
    activeId,
    setActiveId,
    recent,
    setRecent,
    favorites,
    setFavorites,
    showAll,
    setShowAll,
    details,
    setDetails,
    packInfo,
    setPackInfo,
  }
}

/** What the parts of a StickerPicker share. */
function useStickerPickerParts({
  packs,
  state,
  columns,
  onSelect,
}: {
  packs: StickerPack[]
  state: ReturnType<typeof useStickerPicker>
  columns: number
  onSelect?: (sticker: Sticker, pack?: StickerPack) => void
}) {
  const {
    query,
    category,
    activeId,
    recent,
    setRecent,
    favorites,
    setFavorites,
    showAll,
  } = state

  const tabs = [
    { id: "__recent", name: "Recent", stickers: recent },
    { id: "__favorites", name: "Favorite", stickers: favorites },
    ...packs,
  ]
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0]
  const isFav = (st: Sticker) => favorites.some((f) => f.id === st.id)
  const packOf = (st: Sticker) =>
    packs.find((p) => p.stickers.some((x) => x.id === st.id))
  const send = (st: Sticker) => {
    setRecent((r) => [st, ...r.filter((x) => x.id !== st.id)].slice(0, 32))
    onSelect?.(st, packOf(st))
  }
  const toggleFav = (st: Sticker) =>
    setFavorites(
      isFav(st) ? favorites.filter((f) => f.id !== st.id) : [st, ...favorites]
    )

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    const cat = STICKER_CATEGORIES.find((c) => c.name === category)
    if (!q && !cat) return null
    return packs.flatMap((p) =>
      p.stickers.filter((st) =>
        cat
          ? st.emojis?.some((e) => cat.emojis.includes(e))
          : st.label?.toLowerCase().includes(q) ||
            st.emojis?.some((e) => e === q)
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

  return {
    ...state,
    tabs,
    active,
    isFav,
    packOf,
    send,
    toggleFav,
    results,
    all,
    items,
    empty,
    columns,
  }
}

const StickerPickerContext = React.createContext<ReturnType<
  typeof useStickerPickerParts
> | null>(null)

function useStickerPickerContext() {
  const context = React.useContext(StickerPickerContext)
  if (!context)
    throw new Error("StickerPicker parts must be used in a <StickerPicker>")
  return context
}

/**
 * Sticker picker: Recent and Favorite tabs (with their
 * empty states), pack tabs, "+" to create, category chips, search with the
 * "Search via WhatsApp sticker store" footer, and a per-sticker context
 * menu: Send sticker, Add to / Remove
 * from Favorites, Copy sticker image, Remove from recents, View pack.
 *
 * Pass the parts as children to arrange it yourself.
 */
function StickerPicker({
  className,
  packs,
  state,
  onSelect,
  onCreate,
  onCopy,
  onStoreSearch,
  columns = 5,
  searchPlaceholder,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  packs: StickerPack[]
  /** From `useStickerPicker({ packs })`. */
  state: ReturnType<typeof useStickerPicker>
  onSelect?: (sticker: Sticker, pack?: StickerPack) => void
  onCreate?: () => void
  /** Copy sticker image. */
  onCopy?: (sticker: Sticker) => void
  /** "Search via WhatsApp sticker store" footer under search results. */
  onStoreSearch?: (query: string) => void
  columns?: number
  searchPlaceholder?: string
}) {
  const parts = useStickerPickerParts({ packs, state, columns, onSelect })
  const { details, setDetails, packInfo, setPackInfo } = parts
  const { packOf, isFav, toggleFav, send } = parts
  return (
    <StickerPickerContext value={parts}>
      <div
        data-slot="sticker-picker"
        className={cn(
          "flex h-[360px] w-full min-w-0 flex-col bg-wa-tray",
          className
        )}
        {...props}
      >
        {children ?? (
          <>
            <StickerPickerTabs onCreate={onCreate} />
            <div className="flex shrink-0 flex-col gap-2 px-3 py-2">
              <StickerPickerSearch placeholder={searchPlaceholder} />
              <StickerPickerCategories />
            </div>
            <StickerPickerContent
              onCreate={onCreate}
              onCopy={onCopy}
              onStoreSearch={onStoreSearch}
            />
          </>
        )}

        <Dialog
          open={details !== null}
          onOpenChange={(o) => !o && setDetails(null)}
        >
          <DialogContent size="md">
            <DialogHeader>
              <DialogTitle>Sticker details</DialogTitle>
            </DialogHeader>
            {details && (
              <div className="flex flex-col items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={details.src}
                  alt={details.label ?? "Sticker with no label"}
                  className="size-40 object-contain"
                />
                {packOf(details) && (
                  <p className="text-sm text-muted-foreground">
                    {packOf(details)!.name}
                  </p>
                )}
                <p className="text-center text-sm text-muted-foreground">
                  View this sticker on your phone to learn how to access and use
                  it.
                </p>
              </div>
            )}
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => details && toggleFav(details)}
              >
                {details && isFav(details)
                  ? "Remove From Favorites"
                  : "Add to Favorites"}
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

        <Dialog
          open={packInfo !== null}
          onOpenChange={(o) => !o && setPackInfo(null)}
        >
          <DialogContent size="md">
            <DialogHeader>
              <DialogTitle>Sticker pack info</DialogTitle>
            </DialogHeader>
            {packInfo && (
              <>
                <p className="text-base">{packInfo.name}</p>
                <p className="text-sm text-muted-foreground">
                  {packInfo.stickers.length} stickers
                </p>
                <div className="grid grid-cols-5 gap-2">
                  {packInfo.stickers.map((st) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={st.id}
                      src={st.src}
                      alt={st.label ?? "Sticker with no label"}
                      className="aspect-square object-contain"
                    />
                  ))}
                </div>
              </>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setPackInfo(null)}>
                Close
              </Button>
              <Button
                onClick={() =>
                  packInfo && navigator.clipboard?.writeText(packInfo.name)
                }
              >
                <IcShare /> Share this pack
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </StickerPickerContext>
  )
}

/** Recent, Favorite and one tab per pack, with "+" when there is `onCreate`. */
function StickerPickerTabs({
  className,
  onCreate,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { onCreate?: () => void }) {
  const { tabs, active, results, setQuery, setCategory, setActiveId } =
    useStickerPickerContext()
  return (
    <div
      role="tablist"
      data-slot="sticker-picker-tabs"
      className={cn(
        "flex h-12 shrink-0 items-stretch gap-1 overflow-x-auto px-2 [scrollbar-width:none]",
        className
      )}
      {...props}
    >
      {tabs.map((t) => {
        const isActive = !results && t.id === active?.id
        const icon =
          t.id === "__recent" ? (
            <IcSchedule className="size-5" />
          ) : t.id === "__favorites" ? (
            <IcGrade className="size-5" />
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
        /* Trailing "+" after the packs */
        <button
          type="button"
          aria-label="Create sticker"
          onClick={onCreate}
          className="ml-auto flex w-11 shrink-0 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground"
        >
          <IcAddCircle className="size-6" />
        </button>
      )}
    </div>
  )
}

/** Search field. `className` goes to the pill, everything else to the input. */
function StickerPickerSearch({
  className,
  onChange,
  placeholder = "Search stickers",
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue">) {
  const { query, setQuery, setCategory, setShowAll } = useStickerPickerContext()
  return (
    <div
      data-slot="sticker-picker-search"
      className={cn(
        "flex h-10 flex-1 items-center gap-3 rounded-full bg-wa-wash px-4 ring-primary transition-colors focus-within:bg-background focus-within:ring-2",
        className
      )}
    >
      <IcSearch className="size-4 shrink-0 text-muted-foreground" />
      <input
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        {...props}
        value={query}
        onChange={(e) => {
          onChange?.(e)
          setQuery(e.target.value)
          setCategory(null)
          setShowAll(false)
        }}
      />
      {query && (
        <button
          type="button"
          aria-label="Clear"
          onClick={() => setQuery("")}
          className="cursor-pointer text-muted-foreground"
        >
          <IcClose className="size-4" />
        </button>
      )}
    </div>
  )
}

/** Filters by what the sticker expresses: "Love", "Sad"... */
function StickerPickerCategories({
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children">) {
  const { category, setCategory, setQuery, setShowAll } =
    useStickerPickerContext()
  return (
    <div
      data-slot="sticker-picker-categories"
      className={cn(
        "flex gap-1.5 overflow-x-auto [scrollbar-width:none]",
        className
      )}
      {...props}
    >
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
            category === c.name
              ? "border-transparent bg-wa-accent-deemphasized text-wa-accent-emphasized"
              : "hover:bg-wa-highlight"
          )}
        >
          {c.name}
        </button>
      ))}
    </div>
  )
}

/** Stickers of the open tab or of the search, in the part that scrolls. */
function StickerPickerContent({
  className,
  onCreate,
  onCopy,
  onStoreSearch,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "onCopy"> & {
  onCreate?: () => void
  /** Copy sticker image. */
  onCopy?: (sticker: Sticker) => void
  /** "Search via WhatsApp sticker store" footer under search results. */
  onStoreSearch?: (query: string) => void
}) {
  const {
    query,
    active,
    results,
    all,
    items,
    empty,
    columns,
    isFav,
    packOf,
    send,
    toggleFav,
    setRecent,
    setDetails,
    setPackInfo,
    setShowAll,
  } = useStickerPickerContext()
  return (
    <div
      data-slot="sticker-picker-content"
      className={cn("min-h-0 flex-1 overflow-y-auto px-3 pb-3", className)}
      {...props}
    >
      {!results && active && (
        <div className="flex items-center pt-1 pb-2">
          <h3 className="flex-1 text-sm font-medium text-muted-foreground">
            {active.name}
          </h3>
          {"stickers" in active && !active.id.startsWith("__") && (
            <button
              type="button"
              onClick={() => setPackInfo(active as StickerPack)}
              className="cursor-pointer text-xs text-wa-link hover:underline"
            >
              Sticker pack info
            </button>
          )}
        </div>
      )}
      {items.length === 0 &&
      !(onCreate && !results && active?.id === "__recent") ? (
        <p className="p-6 text-center text-sm text-muted-foreground">{empty}</p>
      ) : (
        <div
          className="grid gap-2"
          style={{
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          }}
        >
          {onCreate &&
            !results &&
            (active?.id === "__recent" || active?.id === "__favorites") && (
              /* Create a sticker */
              <button
                type="button"
                onClick={onCreate}
                className="m-1.5 flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border text-xs text-muted-foreground hover:bg-wa-highlight"
              >
                <IcAdd className="size-6" />
                Create
              </button>
            )}
          {items.map((st) => (
            <ContextMenu key={st.id}>
              <ContextMenuTrigger asChild>
                <button
                  type="button"
                  aria-label={
                    st.label ? `Send ${st.label} sticker` : "Send sticker"
                  }
                  onClick={() => send(st)}
                  className="flex aspect-square cursor-pointer items-center justify-center rounded-xl p-1.5 transition-[background-color,transform] outline-none hover:bg-wa-highlight focus-visible:bg-wa-highlight active:scale-95"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={st.src}
                    alt={st.label ?? "Sticker with no label"}
                    loading="lazy"
                    className="size-full object-contain"
                  />
                </button>
              </ContextMenuTrigger>
              <ContextMenuContent>
                <ContextMenuItem onSelect={() => send(st)}>
                  <IcSendFilled /> Send sticker
                </ContextMenuItem>
                <ContextMenuItem onSelect={() => toggleFav(st)}>
                  <IcGrade />{" "}
                  {isFav(st) ? "Remove from Favorites" : "Add to Favorites"}
                </ContextMenuItem>
                {onCopy && (
                  <ContextMenuItem onSelect={() => onCopy(st)}>
                    <IcContentCopy /> Copy sticker image
                  </ContextMenuItem>
                )}
                <ContextMenuItem onSelect={() => setDetails(st)}>
                  <IcInfo /> Sticker details
                </ContextMenuItem>
                {packOf(st) && (
                  <ContextMenuItem onSelect={() => setPackInfo(packOf(st)!)}>
                    <IcSticker /> View pack
                  </ContextMenuItem>
                )}
                {active?.id === "__recent" && !results && (
                  <ContextMenuItem
                    onSelect={() =>
                      setRecent((r) => r.filter((x) => x.id !== st.id))
                    }
                  >
                    <IcDelete /> Remove from recents
                  </ContextMenuItem>
                )}
              </ContextMenuContent>
            </ContextMenu>
          ))}
        </div>
      )}
      {results && all.length > items.length && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="mt-2 w-full cursor-pointer py-2 text-sm font-medium text-wa-link hover:underline"
        >
          Show more results
        </button>
      )}
      {query && onStoreSearch && (
        <button
          type="button"
          onClick={() => onStoreSearch(query)}
          className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl py-3 text-sm text-wa-link hover:bg-wa-highlight"
        >
          <IcSearch className="size-4" /> Search via WhatsApp sticker store
        </button>
      )}
    </div>
  )
}

/** Sticker message: no bubble, 190px max, with the time in a small pill below. */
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
      className={cn(
        "flex w-fit max-w-[190px] flex-col in-data-[direction=outgoing]:self-end",
        className
      )}
      {...props}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="size-[190px] object-contain" />
      {time != null && (
        <span className="ms-auto flex h-[21px] w-fit items-center gap-[3px] rounded-[7.5px] bg-wa-bubble-incoming ps-1.5 pe-[7px] text-[11px] leading-[15px] whitespace-nowrap text-wa-bubble-meta shadow-[0_1px_1px_rgba(11,20,26,0.13)] in-data-[direction=outgoing]:bg-wa-bubble-outgoing">
          {time}
          {status}
        </span>
      )}
    </div>
  )
}

export {
  StickerPicker,
  StickerPickerTabs,
  StickerPickerSearch,
  StickerPickerCategories,
  StickerPickerContent,
  useStickerPickerContext,
  useStickerPicker,
  StickerMessage,
  STICKER_CATEGORIES,
}
