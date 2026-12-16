"use client"

import * as React from "react"

import { GifPicker, type Gif } from "@/registry/fastwa/ui/gif-picker"
import { Toaster, toast } from "@/registry/fastwa/ui/toast"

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

export default function GifPickerDemo() {
  const [query, setQuery] = React.useState("")
  const gifs = all.filter((g) =>
    (g.label ?? "").toLowerCase().includes(query.toLowerCase())
  )
  return (
    <div className="h-[380px] w-full max-w-md overflow-hidden rounded-2xl border">
      <GifPicker
        gifs={gifs}
        query={query}
        onQueryChange={setQuery}
        onSelect={(g) => toast(`GIF ${g.label}`)}
        attribution="Bring your own provider"
      />
      <Toaster />
    </div>
  )
}
