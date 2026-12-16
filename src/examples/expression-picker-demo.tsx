"use client"

import * as React from "react"

import { EmojiSpriteProvider } from "@/registry/fastwa/ui/emoji"
import { EmojiPicker, useEmojiPicker } from "@/registry/fastwa/ui/emoji-picker"
import {
  ExpressionPicker,
  type ExpressionTab,
} from "@/registry/fastwa/ui/expression-picker"
import { GifPicker, type Gif } from "@/registry/fastwa/ui/gif-picker"
import {
  StickerPicker,
  useStickerPicker,
  type StickerPack,
} from "@/registry/fastwa/ui/sticker-picker"

const sticker = (emoji: string, bg: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><circle cx="80" cy="80" r="72" fill="${bg}"/><text x="80" y="104" font-size="72" text-anchor="middle">${emoji}</text></svg>`
  )}`

const packs: StickerPack[] = [
  {
    id: "faces",
    name: "Faces",
    stickers: [
      ["😀", "#ffd279"],
      ["😎", "#53bdeb"],
      ["🥳", "#ff9ea8"],
      ["😴", "#a791ff"],
      ["🤔", "#c1e6b9"],
      ["😂", "#ffd279"],
      ["😍", "#ff9ea8"],
      ["🤯", "#ffb38a"],
    ].map(([e, c], i) => ({
      id: `f${i}`,
      src: sticker(e, c),
      label: e,
      emojis: [e],
    })),
  },
  {
    id: "animals",
    name: "Animals",
    stickers: [
      ["🐶", "#ffe5b4"],
      ["🐱", "#ffd6e0"],
      ["🦊", "#ffc9a3"],
      ["🐼", "#e6e6e6"],
    ].map(([e, c], i) => ({
      id: `a${i}`,
      src: sticker(e, c),
      label: e,
      emojis: [e],
    })),
  },
]

const gif = (label: string, color: string): Gif => ({
  id: label,
  label,
  width: 220,
  height: 160,
  src: `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="160"><rect width="100%" height="100%" fill="${color}"/><text x="110" y="92" font-family="sans-serif" font-size="28" font-weight="700" fill="#fff" text-anchor="middle">${label}</text></svg>`
  )}`,
})

const all: Gif[] = [
  gif("HAHA", "#1daa61"),
  gif("WOW", "#5e47de"),
  gif("OK", "#027eb5"),
  gif("YES", "#d42a66"),
  gif("LOL", "#c4532d"),
  gif("NO", "#4a5258"),
  gif("HI", "#a791ff"),
  gif("GG", "#06cf9c"),
]

export default function ExpressionPickerDemo() {
  const [tab, setTab] = React.useState<ExpressionTab>("emoji")
  const [query, setQuery] = React.useState("")
  const emoji = useEmojiPicker()
  const stickers = useStickerPicker({ packs })
  return (
    <EmojiSpriteProvider>
      <div className="h-[420px] w-full max-w-xl overflow-hidden rounded-2xl border">
        <ExpressionPicker
          tab={tab}
          onTabChange={setTab}
          emoji={<EmojiPicker state={emoji} />}
          gif={<GifPicker gifs={all} query={query} onQueryChange={setQuery} />}
          sticker={<StickerPicker state={stickers} packs={packs} />}
        />
      </div>
    </EmojiSpriteProvider>
  )
}
