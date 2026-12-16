"use client"

import {
  StickerPicker,
  useStickerPicker,
  type StickerPack,
} from "@/registry/fastwa/ui/sticker-picker"
import { Toaster, toast } from "@/registry/fastwa/ui/toast"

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

export default function StickerPickerDemo() {
  const picker = useStickerPicker({ packs })
  return (
    <div className="h-[380px] w-full max-w-md overflow-hidden rounded-2xl border">
      <StickerPicker
        state={picker}
        packs={packs}
        onSelect={(s) => toast(`Sticker ${s.label}`)}
      />
      <Toaster />
    </div>
  )
}
