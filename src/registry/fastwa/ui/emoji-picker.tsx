"use client"

import * as React from "react"
import {
  IcClose,
  IcDirectionsCar,
  IcEmojiFoodBeverage,
  IcEmojiNature,
  IcEmojiObjects,
  IcEmojiSymbols,
  IcFlag,
  IcMood,
  IcSchedule,
  IcSearch,
  IcSportsBasketball,
} from "@/registry/fastwa/lib/icons"

import { cn } from "@/lib/utils"
import { Emoji, useEmojiSprite } from "@/registry/fastwa/ui/emoji"
import { EMOJI_ORDER } from "@/registry/fastwa/ui/emoji-order"

/** Subset of the emojibase "compact" format. */
export type EmojiData = {
  hexcode: string
  label: string
  unicode: string
  group?: number
  order?: number
  tags?: string[]
  skins?: { unicode: string; hexcode: string; label?: string }[]
}

const DEFAULT_DATA_URL =
  "https://cdn.jsdelivr.net/npm/emojibase-data@16/en/compact.json"

const CATEGORIES = [
  { id: "recent", label: "Recent", icon: IcSchedule },
  { id: "smileys", label: "Smileys & People", icon: IcMood },
  { id: "animals", label: "Animals & Nature", icon: IcEmojiNature },
  { id: "food", label: "Food & Drink", icon: IcEmojiFoodBeverage },
  { id: "activity", label: "Activity", icon: IcSportsBasketball },
  { id: "travel", label: "Travel & Places", icon: IcDirectionsCar },
  { id: "objects", label: "Objects", icon: IcEmojiObjects },
  { id: "symbols", label: "Symbols", icon: IcEmojiSymbols },
  { id: "flags", label: "Flags", icon: IcFlag },
] as const

/** How long to hold an emoji before its skin tones open. */
const HOLD_MS = 250
const EMOJI_FONT = {
  fontFamily:
    '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',
}

/** The data and the order table disagree on FE0F, so match without it. */
const plain = (emoji: string) => emoji.replace(/\ufe0f/g, "")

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
const REACTION_RECENT_KEY = "fastwa:reaction-recent"
/** Tone last chosen for each emoji: base hexcode to variant hexcode. */
const TONES_KEY = "fastwa:emoji-tones"
const REACTION_TONES_KEY = "fastwa:reaction-tones"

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
/** Parsed values are cached per key so snapshots stay referentially stable. */
const parsed = new Map<string, { raw: string | null; value: unknown }>()
function readJson<T>(key: string, fallback: T): T {
  const raw = readKey(key)
  const hit = parsed.get(key)
  if (hit && hit.raw === raw) return hit.value as T
  let value: unknown = fallback
  try {
    value = (raw && JSON.parse(raw)) || fallback
  } catch {}
  parsed.set(key, { raw, value })
  return value as T
}
const NO_RECENT: string[] = []
const NO_TONES: Record<string, string> = {}
const neverChanges = () => () => {}

type EmojiGlyph = { unicode: string; hexcode: string; label: string }

/** Skin tones of a variant as indexes, e.g. [0, 4] for light + dark. */
const tonesOf = (hexcode: string) =>
  [...hexcode.matchAll(/1F3F([B-F])/gi)].map((m) =>
    "BCDEF".indexOf(m[1].toUpperCase())
  )

/**
 * What the tone popup offers: the base and its five tones in a row, or the
 * 5 x 5 grid of pairs for emoji with two people.
 */
function toneOptions(e: EmojiData): EmojiGlyph[] {
  const skins = (e.skins ?? []).map((s) => ({
    ...s,
    label: s.label ?? e.label,
  }))
  if (skins.length <= 5) return [e, ...skins]
  const rank = (hexcode: string) => {
    const [a, b = a] = tonesOf(hexcode)
    return a * 5 + b
  }
  return skins.sort((a, b) => rank(a.hexcode) - rank(b.hexcode))
}

type TonePopup = {
  emoji: EmojiData
  options: EmojiGlyph[]
  anchor: HTMLElement
  top: number
  left: number
}

const readOnce = (key: string) => {
  let value: string[] | undefined
  return () => (value ??= readJson(key, NO_RECENT))
}

/**
 * Data, search, open category, recents and skin tones of an EmojiPicker.
 * Recents and tones are kept in localStorage. Call it in a component that mounts
 * together with the picker, or call `reset()` when the picker opens.
 */
function useEmojiPicker({
  variant = "default",
  data,
  dataUrl = DEFAULT_DATA_URL,
  maxRecent = 36,
  enabled = true,
}: {
  /**
   * "reaction" is the full reaction picker (with "Search reaction" and a separate "Recent reactions" section).
   */
  variant?: "default" | "reaction"
  /** Pass the data yourself to avoid the network request. */
  data?: EmojiData[]
  dataUrl?: string
  maxRecent?: number
  /** `false` holds the request back until the picker is needed. */
  enabled?: boolean
} = {}) {
  const recentKey = variant === "reaction" ? REACTION_RECENT_KEY : RECENT_KEY
  const tonesKey = variant === "reaction" ? REACTION_TONES_KEY : TONES_KEY
  const [fetched, setFetched] = React.useState<EmojiData[] | null>(null)
  const [error, setError] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [category, setCategory] = React.useState<string | null>(null)
  /** Skin tone popup of one emoji, opened by holding it or by right click. */
  const [picking, setPicking] = React.useState<TonePopup | null>(null)
  // Recents are read once, so picking never shifts the grid under the pointer.
  const [readRecent, setReadRecent] = React.useState(() => readOnce(recentKey))
  const recent = React.useSyncExternalStore(
    neverChanges,
    readRecent,
    () => NO_RECENT
  )
  const tones = React.useSyncExternalStore(
    subscribeStore,
    () => readJson(tonesKey, NO_TONES),
    () => NO_TONES
  )

  React.useEffect(() => {
    if (data || !enabled) return
    let alive = true
    loadEmojis(dataUrl)
      .then((d) => alive && setFetched(d))
      .catch(() => alive && setError(true))
    return () => {
      alive = false
    }
  }, [data, dataUrl, enabled])

  return {
    variant,
    emojis: data ?? fetched,
    error,
    query,
    setQuery,
    category,
    setCategory,
    picking,
    setPicking,
    recent,
    tones,
    addRecent: (hexcode: string) => {
      const before = readJson(recentKey, NO_RECENT)
      writeStore(
        recentKey,
        JSON.stringify(
          [hexcode, ...before.filter((h) => h !== hexcode)].slice(0, maxRecent)
        )
      )
    },
    setTone: (base: string, hexcode: string) =>
      writeStore(tonesKey, JSON.stringify({ ...tones, [base]: hexcode })),
    /** Back to how the picker opens, with fresh recents. */
    reset: () => {
      setQuery("")
      setCategory(null)
      setPicking(null)
      setReadRecent(() => readOnce(recentKey))
    },
  }
}

/** What the parts of an EmojiPicker share. */
function useEmojiPickerParts({
  state,
  onSelect,
}: {
  state: ReturnType<typeof useEmojiPicker>
  onSelect?: (emoji: string, data: EmojiData) => void
}) {
  const {
    emojis,
    query,
    setQuery,
    category: scrolledCat,
    setCategory: setActiveCat,
    recent,
    tones,
    setPicking,
  } = state
  const reaction = state.variant === "reaction"
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const sectionRefs = React.useRef<Record<string, HTMLElement | null>>({})
  const jumping = React.useRef<number | null>(null)

  const byHex = React.useMemo(
    () => new Map((emojis ?? []).map((e) => [e.hexcode, e])),
    [emojis]
  )

  const sections = React.useMemo(() => {
    if (!emojis) return []
    const byGlyph = new Map(emojis.map((e) => [plain(e.unicode), e]))
    return CATEGORIES.map((c) => ({
      ...c,
      label: c.id === "recent" && reaction ? "Recent reactions" : c.label,
      items: (c.id === "recent"
        ? recent.map((h) => byHex.get(h))
        : EMOJI_ORDER[c.id].split(" ").map((g) => byGlyph.get(plain(g)))
      ).filter((e) => e !== undefined),
    })).filter((s) => s.items.length > 0)
  }, [emojis, recent, byHex, reaction])
  const tabs = CATEGORIES.filter((c) =>
    emojis ? sections.some((s) => s.id === c.id) : c.id !== "recent"
  )
  const activeCat = scrolledCat ?? tabs[0]?.id
  const activeIndex = tabs.findIndex((c) => c.id === activeCat)

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q || !emojis) return null
    return emojis.filter(
      (e) =>
        e.label.toLowerCase().includes(q) ||
        e.tags?.some((t) => t.startsWith(q))
    )
  }, [query, emojis])

  const glyphOf = (e: EmojiData): EmojiGlyph => {
    const skin = e.skins?.find((s) => s.hexcode === tones[e.hexcode])
    return skin ? { ...skin, label: skin.label ?? e.label } : e
  }

  const pick = (e: EmojiData, glyph: EmojiGlyph) => {
    state.addRecent(e.hexcode)
    onSelect?.(glyph.unicode, e)
  }

  const jump = (id: string) => {
    setQuery("")
    setPicking(null)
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

  return {
    ...state,
    reaction,
    scrollRef,
    sectionRefs,
    jumping,
    sections,
    tabs,
    activeCat,
    activeIndex,
    results,
    glyphOf,
    pick,
    jump,
  }
}

const EmojiPickerContext = React.createContext<ReturnType<
  typeof useEmojiPickerParts
> | null>(null)

function useEmojiPickerContext() {
  const context = React.useContext(EmojiPickerContext)
  if (!context)
    throw new Error("EmojiPicker parts must be used in an <EmojiPicker>")
  return context
}

/**
 * Emoji picker: category tabs that scroll to their section, search, recents
 * and 44px cells in the web client's order. Hold or right click an emoji to
 * choose its skin tone; the choice is remembered for that emoji.
 * Renders sprite sheets inside an `EmojiSpriteProvider`, native glyphs otherwise.
 *
 * Pass the parts as children to arrange it yourself.
 */
function EmojiPicker({
  className,
  onSelect,
  state,
  columns,
  searchPlaceholder,
  showSearch = true,
  imageUrl,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  /** From `useEmojiPicker()`. */
  state: ReturnType<typeof useEmojiPicker>
  onSelect?: (emoji: string, data: EmojiData) => void
  /** Fixed column count. Defaults to as many 44px cells as fit. */
  columns?: number
  searchPlaceholder?: string
  showSearch?: boolean
  /**
   * Render emoji as images (e.g. Twemoji / Noto sprites) instead of the
   * OS font. Receives the hexcode of the emoji (with skin tone applied).
   */
  imageUrl?: (hexcode: string) => string
}) {
  const parts = useEmojiPickerParts({ state, onSelect })
  return (
    <EmojiPickerContext value={parts}>
      <div
        data-slot="emoji-picker"
        className={cn(
          "flex h-[360px] w-full min-w-0 flex-col bg-popover text-foreground in-data-[variant=tray]:bg-wa-tray",
          className
        )}
        {...props}
      >
        {children ?? (
          <>
            <EmojiPickerTabs />
            {showSearch && (
              <EmojiPickerSearch placeholder={searchPlaceholder} />
            )}
            <EmojiPickerContent columns={columns} imageUrl={imageUrl} />
          </>
        )}
      </div>
    </EmojiPickerContext>
  )
}

/** Category tabs. They scroll the content to their section. */
function EmojiPickerTabs({
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children">) {
  const { tabs, activeCat, activeIndex, reaction, jump } =
    useEmojiPickerContext()
  return (
    <div
      role="tablist"
      data-slot="emoji-picker-tabs"
      className={cn("relative flex h-11 shrink-0 items-center", className)}
      {...props}
    >
      {tabs.map((c) => {
        const Icon = c.icon
        const active = activeCat === c.id
        const label =
          c.id === "recent" && reaction ? "Recent reactions" : c.label
        return (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={active}
            aria-label={label}
            title={label}
            onClick={() => jump(c.id)}
            className={cn(
              "flex h-11 min-w-0 flex-1 cursor-pointer items-center justify-center rounded-lg text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
              active && "text-foreground"
            )}
          >
            <Icon className="size-5" />
          </button>
        )
      })}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 transition-transform duration-300 ease-[cubic-bezier(.1,.82,.25,1)]"
        style={{
          width: `${100 / tabs.length}%`,
          transform: `translateX(${activeIndex * 100}%)`,
        }}
      >
        <div className="mx-auto h-1 w-[65%] max-w-6 rounded-full bg-primary" />
      </div>
    </div>
  )
}

/** Search field. `className` goes to the pill, everything else to the input. */
function EmojiPickerSearch({
  className,
  onChange,
  placeholder,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue">) {
  const { query, setQuery, setPicking, reaction } = useEmojiPickerContext()
  const label = placeholder ?? (reaction ? "Search reaction" : "Search emoji")
  return (
    <div className="shrink-0 px-4 py-2">
      <div
        data-slot="emoji-picker-search"
        className={cn(
          "flex h-10 items-center rounded-full bg-wa-highlight pr-2 pl-4 ring-primary focus-within:bg-background focus-within:ring-2",
          className
        )}
      >
        <IcSearch className="mr-3 size-5 shrink-0 text-muted-foreground" />
        <input
          placeholder={label}
          aria-label={label}
          className="min-w-0 flex-1 bg-transparent text-sm caret-primary outline-none placeholder:text-muted-foreground"
          {...props}
          value={query}
          onChange={(e) => {
            onChange?.(e)
            setQuery(e.target.value)
            setPicking(null)
          }}
        />
        {query && (
          <button
            type="button"
            aria-label="Clear"
            onClick={() => setQuery("")}
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-wa-highlight"
          >
            <IcClose className="size-5" />
          </button>
        )}
      </div>
    </div>
  )
}

/** Sections, search results and the skin tone popup, in the part that scrolls. */
function EmojiPickerContent({
  className,
  columns,
  imageUrl,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "ref"> & {
  /** Fixed column count. Defaults to as many 44px cells as fit. */
  columns?: number
  /** Same as in `EmojiPicker`. */
  imageUrl?: (hexcode: string) => string
}) {
  const sprites = useEmojiSprite()?.data != null
  const {
    emojis,
    error,
    picking,
    setPicking,
    setCategory: setActiveCat,
    setTone,
    scrollRef,
    sectionRefs,
    jumping,
    sections,
    results,
    glyphOf,
    pick,
  } = useEmojiPickerContext()

  const holdTimer = React.useRef<number | undefined>(undefined)
  /** The click that ends a hold must not insert the emoji. */
  const held = React.useRef(false)
  const cancelHold = () => window.clearTimeout(holdTimer.current)
  React.useEffect(() => () => window.clearTimeout(holdTimer.current), [])

  const openTones = (e: EmojiData, anchor: HTMLElement) => {
    const root = scrollRef.current
    if (!root || !e.skins?.length) return
    const options = toneOptions(e)
    const cols = Math.min(options.length, options.length > 6 ? 5 : 6)
    const width = cols * 40 + 8
    const height = Math.ceil(options.length / cols) * 40 + 8
    const cell = anchor.getBoundingClientRect()
    const box = root.getBoundingClientRect()
    // Above the emoji, below it when there is no room, always inside the list.
    const y = cell.top - box.top
    const above = y - height - 4
    const wanted = above >= 4 ? above : y + cell.height + 4
    const top = Math.max(4, Math.min(wanted, root.clientHeight - height - 4))
    const left = Math.max(
      4,
      Math.min(cell.left - box.left, root.clientWidth - width - 4)
    )
    setPicking({ emoji: e, options, anchor, top: top + root.scrollTop, left })
  }

  // On window in the capture phase: Escape closes the popup, not the dialog around it.
  const tonePopup = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    if (!picking) return
    const popup = tonePopup.current
    popup
      ?.querySelector<HTMLElement>("[aria-selected=true]")
      ?.focus({ preventScroll: true })
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") {
        ev.preventDefault()
        ev.stopPropagation()
        setPicking(null)
        picking.anchor.focus({ preventScroll: true })
        return
      }
      const options = [
        ...(popup?.querySelectorAll<HTMLElement>("[role=option]") ?? []),
      ]
      const at = options.indexOf(document.activeElement as HTMLElement)
      const cols = options.length > 6 ? 5 : options.length
      const step = {
        ArrowLeft: -1,
        ArrowRight: 1,
        ArrowUp: -cols,
        ArrowDown: cols,
      }[ev.key]
      if (at < 0 || !step) return
      ev.preventDefault()
      ev.stopPropagation()
      options[at + step]?.focus({ preventScroll: true })
    }
    const onDown = (ev: PointerEvent) => {
      if (!popup?.contains(ev.target as Node)) setPicking(null)
    }
    window.addEventListener("keydown", onKey, true)
    window.addEventListener("pointerdown", onDown, true)
    return () => {
      window.removeEventListener("keydown", onKey, true)
      window.removeEventListener("pointerdown", onDown, true)
    }
  }, [picking, setPicking])

  const chooseTone = (glyph: EmojiGlyph) => {
    if (!picking) return
    setTone(picking.emoji.hexcode, glyph.hexcode)
    pick(picking.emoji, glyph)
    setPicking(null)
    picking.anchor.focus({ preventScroll: true })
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

  const draw = (glyph: EmojiGlyph) =>
    imageUrl ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={imageUrl(glyph.hexcode)}
        alt=""
        loading="lazy"
        draggable={false}
        className="size-8"
      />
    ) : sprites ? (
      <Emoji emoji={glyph.unicode} size={32} />
    ) : (
      glyph.unicode
    )

  const grid = (items: EmojiData[]) => (
    <div
      className="grid justify-between px-3 pb-3"
      style={{
        gridTemplateColumns: columns
          ? `repeat(${columns}, minmax(0, 1fr))`
          : "repeat(auto-fill, 44px)",
      }}
    >
      {items.map((e) => (
        <button
          key={e.hexcode}
          type="button"
          title={e.label}
          aria-label={e.label}
          aria-haspopup={e.skins?.length ? "listbox" : undefined}
          onClick={(ev) => {
            cancelHold()
            const endsHold = held.current && ev.detail > 0
            held.current = false
            if (!endsHold) pick(e, glyphOf(e))
          }}
          onContextMenu={(ev) => {
            if (!e.skins?.length) return
            ev.preventDefault()
            cancelHold()
            openTones(e, ev.currentTarget)
          }}
          onPointerDown={(ev) => {
            held.current = false
            cancelHold()
            if (ev.button !== 0 || !e.skins?.length) return
            const anchor = ev.currentTarget
            holdTimer.current = window.setTimeout(() => {
              held.current = true
              openTones(e, anchor)
            }, HOLD_MS)
          }}
          onPointerUp={cancelHold}
          onPointerLeave={cancelHold}
          onPointerCancel={cancelHold}
          className="flex h-11 cursor-pointer items-center justify-center rounded-[3px] text-[28px] leading-none outline-none select-none [-webkit-touch-callout:none] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
          style={EMOJI_FONT}
        >
          {draw(glyphOf(e))}
        </button>
      ))}
    </div>
  )

  return (
    <div
      ref={scrollRef}
      data-slot="emoji-picker-content"
      className={cn(
        "relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto",
        className
      )}
      {...props}
      onScroll={(e) => {
        props.onScroll?.(e)
        onScroll()
      }}
    >
      {picking && (
        <div
          ref={tonePopup}
          data-slot="emoji-tones"
          role="listbox"
          aria-label="Skin tones"
          style={{
            top: picking.top,
            left: picking.left,
            gridTemplateColumns: `repeat(${picking.options.length > 6 ? 5 : picking.options.length}, 40px)`,
          }}
          className="absolute z-10 grid rounded-xl bg-popover p-1 shadow-wa-menu duration-150 animate-in fade-in-0 zoom-in-95"
        >
          {picking.options.map((glyph, i) => {
            const current = glyphOf(picking.emoji).hexcode
            const selected = picking.options.some((o) => o.hexcode === current)
              ? glyph.hexcode === current
              : i === 0
            return (
              <button
                key={glyph.hexcode}
                type="button"
                role="option"
                aria-selected={selected}
                aria-label={glyph.label}
                onClick={() => chooseTone(glyph)}
                onContextMenu={(ev) => ev.preventDefault()}
                className="flex size-10 cursor-pointer items-center justify-center rounded-lg text-[28px] leading-none outline-none select-none hover:bg-wa-highlight focus-visible:bg-wa-highlight"
                style={EMOJI_FONT}
              >
                {draw(glyph)}
              </button>
            )
          })}
        </div>
      )}
      {!emojis && !error && (
        <div className="grid grid-cols-[repeat(auto-fill,44px)] justify-between px-3 pt-2">
          {Array.from({ length: 45 }, (_, i) => (
            <div
              key={i}
              className="m-1.5 size-8 animate-pulse rounded-full bg-wa-badge-muted"
            />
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
          <p className="p-6 text-center text-sm text-muted-foreground">
            No emoji found
          </p>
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
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="px-4 pt-3 pb-2 text-sm font-semibold text-muted-foreground">
      {children}
    </h3>
  )
}

export {
  EmojiPicker,
  EmojiPickerTabs,
  EmojiPickerSearch,
  EmojiPickerContent,
  useEmojiPicker,
  useEmojiPickerContext,
  CATEGORIES as EMOJI_CATEGORIES,
}
