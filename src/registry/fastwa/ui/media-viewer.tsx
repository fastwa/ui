"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Forward,
  Smile,
  Star,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react"

import { cn } from "@/lib/utils"

export type MediaItem = {
  id: string
  type: "image" | "video"
  src: string
  thumbnail?: string
  caption?: React.ReactNode
}

/**
 * Full-screen media viewer: header with sender + actions, zoom
 * (WDSIconIcZoomIn/Out), prev/next arrows, caption and a thumbnail strip.
 */
function MediaViewer({
  open,
  onOpenChange,
  items,
  index,
  onIndexChange,
  sender,
  actions,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  items: MediaItem[]
  index: number
  onIndexChange: (index: number) => void
  /** Avatar + name + date block for the top-left corner. */
  sender?: React.ReactNode
  /** Extra header actions; defaults to star/react/forward/download. */
  actions?: React.ReactNode
}) {
  const [zoom, setZoom] = React.useState(1)
  const item = items[index]
  const go = React.useCallback(
    (d: number) => {
      const next = index + d
      if (next >= 0 && next < items.length) {
        setZoom(1)
        onIndexChange(next)
      }
    },
    [index, items.length, onIndexChange]
  )

  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1)
      if (e.key === "ArrowLeft") go(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, go])

  const btn =
    "flex size-10 cursor-pointer items-center justify-center rounded-full text-wa-action transition-colors hover:bg-wa-highlight disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-6"

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Content
          data-slot="media-viewer"
          className="fixed inset-0 z-50 flex flex-col bg-background/[0.97] outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0"
        >
          <DialogPrimitive.Title className="sr-only">Media viewer</DialogPrimitive.Title>
          <header className="flex h-16 shrink-0 items-center gap-2 px-4">
            <div className="min-w-0 flex-1">{sender}</div>
            <button type="button" aria-label="Zoom out" className={btn} disabled={zoom <= 1} onClick={() => setZoom((z) => Math.max(1, z - 0.5))}>
              <ZoomOut />
            </button>
            <button type="button" aria-label="Zoom in" className={btn} disabled={zoom >= 3 || item?.type !== "image"} onClick={() => setZoom((z) => Math.min(3, z + 0.5))}>
              <ZoomIn />
            </button>
            {actions ?? (
              <>
                <button type="button" aria-label="Star" className={btn}><Star /></button>
                <button type="button" aria-label="React" className={btn}><Smile /></button>
                <button type="button" aria-label="Forward" className={btn}><Forward /></button>
                {item && (
                  <a aria-label="Download" className={btn} href={item.src} download>
                    <Download />
                  </a>
                )}
              </>
            )}
            <DialogPrimitive.Close aria-label="Close" className={btn}>
              <X />
            </DialogPrimitive.Close>
          </header>

          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-20">
            <button type="button" aria-label="Previous" onClick={() => go(-1)} disabled={index === 0} className={cn(btn, "absolute left-6 bg-wa-highlight")}>
              <ChevronLeft />
            </button>
            {item?.type === "video" ? (
              <video key={item.id} src={item.src} controls autoPlay className="max-h-full max-w-full rounded-md" />
            ) : item ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={item.id}
                src={item.src}
                alt=""
                onDoubleClick={() => setZoom((z) => (z > 1 ? 1 : 2))}
                className={cn(
                  "max-h-full max-w-full object-contain transition-transform duration-200 ease-wa-standard animate-in zoom-in-95 fade-in-0",
                  zoom > 1 ? "cursor-zoom-out" : "cursor-zoom-in"
                )}
                style={{ transform: `scale(${zoom})` }}
              />
            ) : null}
            <button type="button" aria-label="Next" onClick={() => go(1)} disabled={index >= items.length - 1} className={cn(btn, "absolute right-6 bg-wa-highlight")}>
              <ChevronRight />
            </button>
          </div>

          {item?.caption && (
            <p className="mx-auto max-w-2xl shrink-0 px-6 py-3 text-center text-sm">{item.caption}</p>
          )}

          {items.length > 1 && (
            <div className="flex h-[88px] shrink-0 items-center justify-center gap-2 overflow-x-auto border-t px-4">
              {items.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  aria-label={`Media ${i + 1}`}
                  onClick={() => {
                    setZoom(1)
                    onIndexChange(i)
                  }}
                  className={cn(
                    "size-14 shrink-0 cursor-pointer overflow-hidden rounded-md opacity-60 transition-[opacity,transform] hover:opacity-100",
                    i === index && "scale-90 opacity-100 ring-4 ring-wa-pressed"
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.thumbnail ?? m.src} alt="" className="size-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export { MediaViewer }
