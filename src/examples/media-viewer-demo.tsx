"use client"

import * as React from "react"

import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import { MediaViewer, type MediaItem } from "@/registry/fastwa/ui/media-viewer"

const photo = (color: string, w = 320, h = 240) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="${color}"/><circle cx="${w * 0.3}" cy="${h * 0.35}" r="${h * 0.1}" fill="#fff" opacity=".5"/><path d="M0 ${h} L${w * 0.35} ${h * 0.55} L${w * 0.6} ${h * 0.8} L${w * 0.75} ${h * 0.65} L${w} ${h}Z" fill="#fff" opacity=".35"/></svg>`
  )}`

const items: MediaItem[] = ["#1daa61", "#5e47de", "#d42a66", "#027eb5"].map(
  (c, i) => ({
    id: String(i),
    type: "image",
    src: photo(c, 1200, 800),
    thumbnail: photo(c, 120, 120),
    caption: i === 0 ? "Sprint review 🎉" : undefined,
  })
)

export default function MediaViewerDemo() {
  const [open, setOpen] = React.useState(false)
  const [index, setIndex] = React.useState(0)
  const [zoom, setZoom] = React.useState(1)
  return (
    <>
      <div className="grid grid-cols-4 gap-1">
        {items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-label={`Open photo ${i + 1}`}
            className="size-20 cursor-pointer overflow-hidden rounded-md"
            onClick={() => {
              setIndex(i)
              setOpen(true)
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.thumbnail}
              alt=""
              className="size-full object-cover"
            />
          </button>
        ))}
      </div>
      <MediaViewer
        open={open}
        onOpenChange={setOpen}
        items={items}
        index={index}
        onIndexChange={setIndex}
        zoom={zoom}
        onZoomChange={setZoom}
        sender={
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback color="pink">AN</AvatarFallback>
            </Avatar>
            <div className="text-sm">
              <div className="font-medium">Ana</div>
              <div className="text-xs opacity-70">today at 10:40</div>
            </div>
          </div>
        }
      />
    </>
  )
}
