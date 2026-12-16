"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Sprite-sheet emoji rendering.
 *
 * Sheets are 200×200 webp files with 40px cells (5×5, the last sheet is 4
 * columns wide). `map.json` maps a lowercase hexcode without FE0F
 * ("1f44d-1f3fb") to [sheet, col, row].
 */
export type EmojiSpriteMap = {
  cell: number
  cols: number
  rows: number
  sheets: number
  lastCols: number
  map: Record<string, [number, number, number]>
}

type SpriteCtx = { baseUrl: string; data: EmojiSpriteMap | null }

const EmojiSpriteContext = React.createContext<SpriteCtx | null>(null)

const cache = new Map<string, Promise<EmojiSpriteMap>>()
function loadMap(url: string) {
  let p = cache.get(url)
  if (!p) {
    p = fetch(url).then((r) => {
      if (!r.ok) throw new Error(`Failed to load emoji sprite map: ${r.status}`)
      return r.json() as Promise<EmojiSpriteMap>
    })
    cache.set(url, p)
  }
  return p
}

/**
 * Enables sprite rendering for every `Emoji`, `EmojiText`, `EmojiPicker`
 * and `ReactionPicker` below it. Without a provider, they fall back to the
 * system emoji font.
 */
function EmojiSpriteProvider({
  baseUrl = "/emoji/40",
  map,
  children,
}: {
  /** Folder holding `0.webp`…`151.webp` (and `map.json` unless `map` is given). */
  baseUrl?: string
  map?: EmojiSpriteMap
  children: React.ReactNode
}) {
  // eslint-disable-next-line no-restricted-syntax -- a provider: holding the sprite map is its job
  const [loaded, setLoaded] = React.useState<EmojiSpriteMap | null>(null)
  React.useEffect(() => {
    if (map) return
    let alive = true
    loadMap(`${baseUrl}/map.json`)
      .then((m) => alive && setLoaded(m))
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [baseUrl, map])
  const value = React.useMemo(
    () => ({ baseUrl, data: map ?? loaded }),
    [baseUrl, map, loaded]
  )
  return (
    <EmojiSpriteContext.Provider value={value}>
      {children}
    </EmojiSpriteContext.Provider>
  )
}

function useEmojiSprite() {
  return React.useContext(EmojiSpriteContext)
}

/** "👍🏻" → "1f44d-1f3fb" (FE0F dropped). */
function toHexcode(emoji: string) {
  return [...emoji]
    .map((c) => c.codePointAt(0)!)
    .filter((cp) => cp !== 0xfe0f)
    .map((cp) => cp.toString(16))
    .join("-")
}

/**
 * One emoji. Renders the sprite cell when a provider is present and the
 * emoji is in the map, otherwise the native glyph.
 */
function Emoji({
  emoji,
  size = 20,
  className,
  style,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  emoji: string
  size?: number
}) {
  const ctx = useEmojiSprite()
  const pos = ctx?.data?.map[toHexcode(emoji)]
  if (!ctx?.data || !pos) {
    return (
      <span
        data-slot="emoji"
        className={cn("inline-block text-center leading-none", className)}
        style={{ fontSize: size * 0.9, width: size, ...style }}
        {...props}
      >
        {emoji}
      </span>
    )
  }
  const { cols, rows, sheets, lastCols } = ctx.data
  const [sheet, col, row] = pos
  const sheetCols = sheet === sheets - 1 ? lastCols : cols
  return (
    <span
      data-slot="emoji"
      role="img"
      aria-label={emoji}
      className={cn(
        "inline-block shrink-0 bg-no-repeat align-[-0.2em]",
        className
      )}
      style={{
        width: size,
        height: size,
        backgroundImage: `url(${ctx.baseUrl}/${sheet}.webp)`,
        backgroundSize: `${sheetCols * size}px ${rows * size}px`,
        backgroundPosition: `-${col * size}px -${row * size}px`,
        ...style,
      }}
      {...props}
    />
  )
}

const EMOJI_RE =
  /(\p{RI}\p{RI}|[#*0-9]️?⃣|\p{Extended_Pictographic}(?:️|\p{EMod})?(?:‍\p{Extended_Pictographic}(?:️|\p{EMod})?|‍[♀♂⚕➡]️?)*(?:[\u{E0020}-\u{E007E}]+\u{E007F})?)/u

/**
 * Text with every emoji swapped for its sprite (copy/paste still yields
 * the characters, via aria-label + a hidden text node).
 */
function EmojiText({
  children,
  size = 20,
}: {
  children: string
  size?: number
}) {
  const ctx = useEmojiSprite()
  if (!ctx?.data) return <>{children}</>
  const parts = children.split(new RegExp(EMOJI_RE.source, "gu"))
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <Emoji key={i} emoji={p} size={size} />
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        )
      )}
    </>
  )
}

export { EmojiSpriteProvider, useEmojiSprite, Emoji, EmojiText, toHexcode }
