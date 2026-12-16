import fs from "node:fs"

/**
 * Writes public/emoji/40/map.json: where each emoji is in the sprite sheets.
 * Only needed when the sheets change, run it with `npm run emoji:build`.
 *
 * The sheets came without a table, so their order was rebuilt. It is described
 * in src/content/docs/emoji.mdx.
 */
const DATA = "https://cdn.jsdelivr.net/npm/emojibase-data@16.0.3/en/data.json"
const OUTPUT = "public/emoji/40/map.json"

const GRID = { cell: 40, cols: 5, rows: 5, sheets: 152, lastCols: 4 }
const PER_SHEET = GRID.cols * GRID.rows

/** ♀ ♂ ⚕ have no cell of their own. */
const NOT_IN_SHEETS = new Set(["2640", "2642", "2695"])
const SARK_FLAG = "1F1E8-1F1F6"

type Emoji = { hexcode: string; emoji: string; version: number }
type EmojibaseEntry = Emoji & {
  skins?: (Omit<Emoji, "version"> & { version?: number })[]
}

async function loadEmoji(): Promise<Emoji[]> {
  const response = await fetch(DATA)
  if (!response.ok) throw new Error(`${DATA}: ${response.status}`)
  const entries = (await response.json()) as EmojibaseEntry[]
  return entries
    .filter((e) => e.version !== 0)
    .flatMap((e) => [
      e,
      ...(e.skins ?? []).map((s) => ({
        ...s,
        version: s.version ?? e.version,
      })),
    ])
}

/** Sorts by the UTF-16 string, ignoring the FE0F of emoji that are already drawn in colour. */
function bySequence(a: Emoji, b: Emoji) {
  const key = (e: Emoji) => e.emoji.replace(/(\p{Emoji_Presentation})️/gu, "$1")
  const [x, y] = [key(a), key(b)]
  return x < y ? -1 : x > y ? 1 : 0
}

/** Every cell of the sheets in order. `null` is a drawing that is not a Unicode emoji. */
function cells(all: Emoji[]): (Emoji | null)[] {
  const sark = all.find((e) => e.hexcode === SARK_FLAG)
  if (!sark) throw new Error("The Sark flag is missing from the emoji data")

  const pick = (matches: (version: number) => boolean) =>
    all
      .filter(
        (e) => matches(e.version) && e !== sark && !NOT_IN_SHEETS.has(e.hexcode)
      )
      .sort(bySequence)

  const unicode151 = pick((v) => v === 15.1)
  const afterRunners = unicode151.findIndex((e) =>
    e.hexcode.startsWith("1F426")
  )

  return [
    ...pick((v) => v < 15),
    null,
    null,
    ...pick((v) => v === 15),
    ...unicode151.toSpliced(afterRunners, 0, sark),
    ...pick((v) => v === 16),
    null,
    null,
    null,
  ]
}

/** "1F44D-1F3FB" and "2764-FE0F" become "1f44d-1f3fb" and "2764". */
const mapKey = (hexcode: string) =>
  hexcode
    .split("-")
    .filter((c) => c !== "FE0F")
    .join("-")
    .toLowerCase()

const map: Record<string, [sheet: number, col: number, row: number]> = {}
cells(await loadEmoji()).forEach((emoji, i) => {
  if (!emoji) return
  const sheet = Math.floor(i / PER_SHEET)
  const cell = i % PER_SHEET
  const cols = sheet === GRID.sheets - 1 ? GRID.lastCols : GRID.cols
  map[mapKey(emoji.hexcode)] = [sheet, cell % cols, Math.floor(cell / cols)]
})

fs.writeFileSync(OUTPUT, JSON.stringify({ ...GRID, map }))
console.log(`✔ ${Object.keys(map).length} emoji in ${OUTPUT}`)
