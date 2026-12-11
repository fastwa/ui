"use client"

import * as React from "react"
import {
  Apple,
  Car,
  Clock3,
  Flag,
  Hash,
  Lightbulb,
  PawPrint,
  Search,
  Smile,
  Volleyball,
  X,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Emoji, useEmojiSprite } from "@/registry/fastwa/ui/emoji"

/* -------------------------------------------------------------------------- */
/*                                    Data                                    */
/* -------------------------------------------------------------------------- */

/** Subset of the emojibase "compact" format. */
export type EmojiData = {
  hexcode: string
  label: string
  unicode: string
  group?: number
  order?: number
  tags?: string[]
  skins?: { unicode: string; hexcode: string }[]
}

export type SkinTone = 0 | 1 | 2 | 3 | 4 | 5

const DEFAULT_DATA_URL =
  "https://cdn.jsdelivr.net/npm/emojibase-data@16/en/compact.json"

/** WhatsApp groups "smileys" and "people" together and hides "component". */
const CATEGORIES = [
  { id: "recent", label: "Recent", icon: Clock3, groups: [] as number[] },
  { id: "smileys", label: "Smileys & people", icon: Smile, groups: [0, 1] },
  { id: "animals", label: "Animals & nature", icon: PawPrint, groups: [3] },
  { id: "food", label: "Food & drink", icon: Apple, groups: [4] },
  { id: "activity", label: "Activity", icon: Volleyball, groups: [6] },
  { id: "travel", label: "Travel & places", icon: Car, groups: [5] },
  { id: "objects", label: "Objects", icon: Lightbulb, groups: [7] },
  { id: "symbols", label: "Symbols", icon: Hash, groups: [8] },
  { id: "flags", label: "Flags", icon: Flag, groups: [9] },
] as const

const SKIN_SWATCHES = ["#ffc93a", "#f7dece", "#f3d2a2", "#d5ab88", "#af7e57", "#7c533e"]

const cache = new Map<string, Promise<EmojiData[]>>()

function loadEmojis(url: string) {
  if (!cache.has(url)) {
    cache.set(
      url,
      fetch(url)
        .then((r) => {
          if (!r.ok) throw new Error(`emoji data: ${r.status}`)
          return r.json() as Promise<EmojiData[]>
        })
        .then((list) =>
          list
            .filter((e) => e.group != null && e.group !== 2)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        )
        .catch((err) => {
          cache.delete(url)
          throw err
        })
    )
  }
  return cache.get(url)!
}

const RECENT_KEY = "fastwa:emoji-recent"
const SKIN_KEY = "fastwa:emoji-skin"

/* localStorage-backed stores read through useSyncExternalStore, so the
 * server render (empty / default tone) and hydration always agree. */
const storeListeners = new Set<() => void>()
const subscribeStore = (cb: () => void) => {
  storeListeners.add(cb)
  window.addEventListener("storage", cb)
  return () => {
    storeListeners.delete(cb)
    window.removeEventListener("storage", cb)
  }
}
const writeStore = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value)
  } catch {}
  storeListeners.forEach((l) => l())
}
const readKey = (key: string) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
const EMPTY: string[] = []
const REACTION_RECENT_KEY = "fastwa:reaction-recent"
const recentCache: Record<string, { raw: string | null; value: string[] }> = {}
function readRecentKey(key: string): string[] {
  const raw = readKey(key)
  const c = recentCache[key]
  if (!c || raw !== c.raw) {
    let value = EMPTY
    try {
      value = raw ? JSON.parse(raw) : EMPTY
    } catch {}
    recentCache[key] = { raw, value }
  }
  return recentCache[key].value
}
const readRecent = () => readRecentKey(RECENT_KEY)
const readReactionRecent = () => readRecentKey(REACTION_RECENT_KEY)
const readTone = () => (Number(readKey(SKIN_KEY)) || 0) as SkinTone

function withSkin(e: EmojiData, tone: SkinTone) {
  return tone > 0 && e.skins?.[tone - 1] ? e.skins[tone - 1].unicode : e.unicode
}

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */

/**
 * Emoji picker: search, category tabs that scroll to their section,
 * recents (localStorage), skin tones and a 9-column grid of 40px cells.
 * Renders sprite sheets inside an `EmojiSpriteProvider`, native glyphs otherwise.
 */
function EmojiPicker({
  className,
  onSelect,
  data,
  dataUrl = DEFAULT_DATA_URL,
  columns,
  maxRecent = 27,
  variant = "default",
  searchPlaceholder = variant === "reaction" ? "Search reaction" : "Search emoji",
  showSearch = true,
  imageUrl,
  toneButton = true,
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  /**
   * Default skin tone button next to the search. The web client only has
   * the per-emoji bubble (right click / long press): pass false to match.
   */
  toneButton?: boolean
  /**
   * "reaction" is the full reaction picker (WAWebEmojiPanelContent with
   * "Search reaction" and a separate "Recent reactions" section).
   */
  variant?: "default" | "reaction"
  onSelect?: (emoji: string, data: EmojiData) => void
  /** Pass the data yourself to avoid the network request. */
  data?: EmojiData[]
  dataUrl?: string
  /** Fixed column count. Defaults to as many 44px cells as fit. */
  columns?: number
  maxRecent?: number
  searchPlaceholder?: string
  showSearch?: boolean
  /**
   * Render emoji as images (e.g. Twemoji / Noto sprites) instead of the
   * OS font. Receives the hexcode of the emoji (with skin tone applied).
   */
  imageUrl?: (hexcode: string) => string
}) {
  const sprites = useEmojiSprite()?.data != null
  const [fetched, setFetched] = React.useState<EmojiData[] | null>(null)
  const emojis = data ?? fetched
  const [error, setError] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const recentKey = variant === "reaction" ? REACTION_RECENT_KEY : RECENT_KEY
  const recent = React.useSyncExternalStore(subscribeStore, variant === "reaction" ? readReactionRecent : readRecent, () => EMPTY)
  const tone = React.useSyncExternalStore(subscribeStore, readTone, () => 0 as SkinTone)
  const [toneOpen, setToneOpen] = React.useState(false)
  const [activeCat, setActiveCat] = React.useState<string>("smileys")
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const sectionRefs = React.useRef<Record<string, HTMLElement | null>>({})
  const jumping = React.useRef<number | null>(null)

  React.useEffect(() => {
    if (data) return
    let alive = true
    loadEmojis(dataUrl)
      .then((d) => alive && setFetched(d))
      .catch(() => alive && setError(true))
    return () => {
      alive = false
    }
  }, [data, dataUrl])

  const byHex = React.useMemo(
    () => new Map((emojis ?? []).map((e) => [e.hexcode, e])),
    [emojis]
  )

  const sections = React.useMemo(() => {
    if (!emojis) return []
    return CATEGORIES.map((c) => ({
      ...c,
      label: c.id === "recent" && variant === "reaction" ? "Recent reactions" : c.label,
      items:
        c.id === "recent"
          ? recent.map((h) => byHex.get(h)).filter(Boolean) as EmojiData[]
          : emojis.filter((e) => (c.groups as readonly number[]).includes(e.group!)),
    })).filter((s) => s.items.length > 0)
  }, [emojis, recent, byHex, variant])

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q || !emojis) return null
    return emojis.filter(
      (e) => e.label.toLowerCase().includes(q) || e.tags?.some((t) => t.startsWith(q))
    )
  }, [query, emojis])

  const pick = (e: EmojiData, t: SkinTone = tone) => {
    const next = [e.hexcode, ...recent.filter((h) => h !== e.hexcode)].slice(0, maxRecent)
    writeStore(recentKey, JSON.stringify(next))
    onSelect?.(withSkin(e, t), e)
  }

  /** Per-emoji skin tone bubble (right click or long press), as on the web client. */
  const [variants, setVariants] = React.useState<null | { e: EmojiData; top: number; left: number }>(null)
  const pressTimer = React.useRef<number | null>(null)
  const openVariants = (e: EmojiData, el: HTMLElement) => {
    const root = scrollRef.current
    if (!root || !e.skins?.length) return
    const r = el.getBoundingClientRect()
    const rr = root.getBoundingClientRect()
    setVariants({ e, top: r.top - rr.top + root.scrollTop, left: Math.min(Math.max(r.left - rr.left + r.width / 2, 134), rr.width - 134) })
  }

  const chooseTone = (t: SkinTone) => {
    setToneOpen(false)
    writeStore(SKIN_KEY, String(t))
  }

  // Highlight the tab of the section currently at the top.
  const onScroll = () => {
    const root = scrollRef.current
    if (!root || results || jumping.current != null) return
    const top = root.scrollTop + 8
    let current = sections[0]?.id
    for (const s of sections) {
      const el = sectionRefs.current[s.id]
      if (el && el.offsetTop <= top) current = s.id
    }
    if (current) setActiveCat(current)
  }

  const jump = (id: string) => {
    setQuery("")
    const root = scrollRef.current
    const el = sectionRefs.current[id]
    if (root && el) root.scrollTo({ top: el.offsetTop, behavior: "smooth" })
    setActiveCat(id)
    // Ignore scroll-spy while the smooth scroll runs.
    if (jumping.current != null) window.clearTimeout(jumping.current)
    jumping.current = window.setTimeout(() => {
      jumping.current = null
    }, 600)
  }

  const grid = (items: EmojiData[]) => (
    <div
      className="grid px-2"
      style={{
        gridTemplateColumns: columns
          ? `repeat(${columns}, minmax(0, 1fr))`
          : "repeat(auto-fill, minmax(44px, 1fr))",
      }}
    >
      {items.map((e) => (
        <button
          key={e.hexcode}
          type="button"
          title={e.label}
          aria-label={e.label}
          onClick={() => pick(e)}
          onContextMenu={(ev) => {
            if (!e.skins?.length) return
            ev.preventDefault()
            openVariants(e, ev.currentTarget)
          }}
          onPointerDown={(ev) => {
            if (ev.pointerType === "mouse" || !e.skins?.length) return
            const el = ev.currentTarget
            pressTimer.current = window.setTimeout(() => openVariants(e, el), 450)
          }}
          onPointerUp={() => pressTimer.current != null && clearTimeout(pressTimer.current)}
          className="flex h-11 cursor-pointer items-center justify-center rounded-lg text-[28px] leading-none transition-colors outline-none hover:bg-wa-highlight focus-visible:bg-wa-highlight"
          style={{ fontFamily: '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif' }}
        >
          {imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageUrl(tone > 0 && e.skins?.[tone - 1] ? e.skins[tone - 1].hexcode : e.hexcode)}
              alt={withSkin(e, tone)}
              loading="lazy"
              className="size-8"
            />
          ) : sprites ? (
            <Emoji emoji={withSkin(e, tone)} size={32} />
          ) : (
            withSkin(e, tone)
          )}
        </button>
      ))}
    </div>
  )

  return (
    <div
      data-slot="emoji-picker"
      className={cn("flex h-[360px] w-full min-w-0 flex-col bg-wa-tray text-foreground", className)}
      {...props}
    >
      {/* Category tabs */}
      <div role="tablist" className="flex h-11 shrink-0 items-stretch px-2">
        {CATEGORIES.filter((c) => sections.some((s) => s.id === c.id) || !emojis).map((c) => {
          const Icon = c.icon
          const active = !results && activeCat === c.id
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={c.id === "recent" && variant === "reaction" ? "Recent reactions" : c.label}
              title={c.label}
              onClick={() => jump(c.id)}
              className={cn(
                "relative flex flex-1 cursor-pointer items-center justify-center text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:text-foreground",
                "after:absolute after:inset-x-2 after:bottom-0 after:h-1 after:rounded-t-full after:bg-primary after:opacity-0 after:transition-opacity",
                active && "text-wa-action-emphasized after:opacity-100"
              )}
            >
              <Icon className="size-5" />
            </button>
          )
        })}
      </div>

      {/* Search + skin tone */}
      {showSearch && (
        <div className="flex shrink-0 items-center gap-2 px-3 py-2">
          <div className="flex h-10 flex-1 items-center gap-3 rounded-full bg-wa-wash px-4 ring-primary transition-colors focus-within:bg-background focus-within:ring-2">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear"
                onClick={() => setQuery("")}
                className="cursor-pointer text-muted-foreground"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
          <div className={cn("relative", !toneButton && "hidden")}>
            <button
              type="button"
              aria-label="Skin tone"
              aria-expanded={toneOpen}
              onClick={() => setToneOpen((o) => !o)}
              className="flex size-9 cursor-pointer items-center justify-center rounded-full hover:bg-wa-highlight"
            >
              <span className="size-5 rounded-full ring-1 ring-black/10" style={{ background: SKIN_SWATCHES[tone] }} />
            </button>
            {toneOpen && (
              <div className="absolute top-full right-0 z-10 mt-1 flex gap-1 rounded-full bg-popover p-1.5 shadow-wa-menu">
                {SKIN_SWATCHES.map((c, i) => (
                  <button
                    key={c}
                    type="button"
                    aria-label={`Skin tone ${i}`}
                    onClick={() => chooseTone(i as SkinTone)}
                    className={cn(
                      "size-7 cursor-pointer rounded-full ring-1 ring-black/10 transition-transform hover:scale-110",
                      tone === i && "ring-2 ring-primary ring-offset-2 ring-offset-popover"
                    )}
                    style={{ background: c }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Grid */}
      <div
        ref={scrollRef}
        onScroll={onScroll}
        className="relative min-h-0 flex-1 overflow-y-auto pb-2 [scrollbar-width:thin]"
        onPointerDown={(ev) => variants && !(ev.target as Element).closest("[data-slot=emoji-variants]") && setVariants(null)}
        onKeyDown={(ev) => ev.key === "Escape" && variants && (ev.stopPropagation(), setVariants(null))}
      >
        {variants && (
          <div
            data-slot="emoji-variants"
            role="listbox"
            aria-label="Skin tones"
            style={{ top: Math.max(4, variants.top - 52), left: variants.left }}
            className="absolute z-10 flex -translate-x-1/2 gap-0.5 rounded-xl bg-popover p-1 shadow-wa-menu duration-150 animate-in fade-in-0 zoom-in-95"
          >
            {([0, 1, 2, 3, 4, 5] as SkinTone[]).map((t) => (
              <button
                key={t}
                type="button"
                role="option"
                aria-selected={t === tone}
                aria-label={withSkin(variants.e, t)}
                onClick={() => {
                  pick(variants.e, t)
                  setVariants(null)
                }}
                className="flex size-10 cursor-pointer items-center justify-center rounded-lg text-[28px] leading-none hover:bg-wa-highlight"
                style={{ fontFamily: '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif' }}
              >
                {imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={imageUrl(t > 0 && variants.e.skins?.[t - 1] ? variants.e.skins[t - 1].hexcode : variants.e.hexcode)} alt="" className="size-8" />
                ) : sprites ? (
                  <Emoji emoji={withSkin(variants.e, t)} size={32} />
                ) : (
                  withSkin(variants.e, t)
                )}
              </button>
            ))}
          </div>
        )}
        {!emojis && !error && (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(44px,1fr))] gap-1 px-3 pt-2">
            {Array.from({ length: 45 }, (_, i) => (
              <div key={i} className="h-10 animate-pulse rounded-lg bg-wa-badge-muted" />
            ))}
          </div>
        )}
        {error && (
          <p className="p-6 text-center text-sm text-muted-foreground">
            Couldn&apos;t load emoji.
          </p>
        )}
        {results &&
          (results.length ? (
            <>
              <SectionTitle>Search results</SectionTitle>
              {grid(results)}
            </>
          ) : (
            <p className="p-6 text-center text-sm text-muted-foreground">No emoji found</p>
          ))}
        {!results &&
          sections.map((s) => (
            <section
              key={s.id}
              ref={(el) => {
                sectionRefs.current[s.id] = el
              }}
            >
              <SectionTitle>{s.label}</SectionTitle>
              {grid(s.items)}
            </section>
          ))}
      </div>
    </div>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="sticky top-0 z-[1] bg-wa-tray/95 px-4 pt-3 pb-2 text-sm font-medium text-muted-foreground backdrop-blur-sm">
      {children}
    </h3>
  )
}

export { EmojiPicker, CATEGORIES as EMOJI_CATEGORIES }
