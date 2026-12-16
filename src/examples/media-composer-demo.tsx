"use client"

import * as React from "react"

import {
  MediaComposer,
  useMediaComposer,
  type ComposerMedia,
} from "@/registry/fastwa/ui/media-composer"

const photo = (color: string, w = 320, h = 240) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="${color}"/><circle cx="${w * 0.3}" cy="${h * 0.35}" r="${h * 0.1}" fill="#fff" opacity=".5"/><path d="M0 ${h} L${w * 0.35} ${h * 0.55} L${w * 0.6} ${h * 0.8} L${w * 0.75} ${h * 0.65} L${w} ${h}Z" fill="#fff" opacity=".35"/></svg>`
  )}`

export default function MediaComposerDemo() {
  const [items, setItems] = React.useState<ComposerMedia[]>([
    { id: "1", type: "image", src: photo("#1daa61", 1920, 1280) },
    { id: "2", type: "image", src: photo("#5e47de", 900, 1200) },
    {
      id: "3",
      type: "document",
      src: "",
      name: "Proposal.pdf",
      detail: "3 pages",
    },
  ])
  const composer = useMediaComposer({ items })
  if (!items.length)
    return <p className="text-sm text-muted-foreground">Selection discarded.</p>
  return (
    <div className="h-[680px] w-full overflow-hidden rounded-2xl border">
      <MediaComposer
        state={composer}
        items={items}
        onItemsChange={setItems}
        onClose={() => setItems([])}
        onSend={(sent) => setItems(sent)}
        accept="*"
      />
    </div>
  )
}
