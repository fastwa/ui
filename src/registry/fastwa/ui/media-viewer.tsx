"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { IcChevronLeft } from "@/registry/fastwa/icons/ic-chevron-left"
import { IcChevronRight } from "@/registry/fastwa/icons/ic-chevron-right"
import { IcClose } from "@/registry/fastwa/icons/ic-close"
import { IcDownload } from "@/registry/fastwa/icons/ic-download"
import { IcFastForward } from "@/registry/fastwa/icons/ic-fast-forward"
import { IcFullscreen } from "@/registry/fastwa/icons/ic-fullscreen"
import { IcFullscreenExit } from "@/registry/fastwa/icons/ic-fullscreen-exit"
import { IcGrade } from "@/registry/fastwa/icons/ic-grade"
import { IcMood } from "@/registry/fastwa/icons/ic-mood"
import { IcRefresh } from "@/registry/fastwa/icons/ic-refresh"
import { IcVolumeOff } from "@/registry/fastwa/icons/ic-volume-off"
import { IcZoomIn } from "@/registry/fastwa/icons/ic-zoom-in"
import { IcZoomOut } from "@/registry/fastwa/icons/ic-zoom-out"

import { cn } from "@/lib/utils"
import { EmptyState } from "@/registry/fastwa/ui/empty-state"

export type MediaItem = {
  id: string
  type: "image" | "video"
  src: string
  thumbnail?: string
  caption?: React.ReactNode
}

/**
 * Full-screen media viewer: header with sender + actions, zoom,
 * prev/next arrows, caption and a thumbnail strip.
 */
function MediaViewer({
  open,
  onOpenChange,
  items,
  index,
  onIndexChange,
  zoom,
  onZoomChange,
  sender,
  actions,
  className,
  ...props
}: Omit<React.ComponentProps<typeof DialogPrimitive.Content>, "children"> & {
  open: boolean
  onOpenChange: (open: boolean) => void
  items: MediaItem[]
  index: number
  onIndexChange: (index: number) => void
  /** 1 to 3. Goes back to 1 when the item changes. */
  zoom: number
  onZoomChange: (zoom: number) => void
  /** Avatar + name + date block for the top-left corner. */
  sender?: React.ReactNode
  /** Extra header actions; defaults to star/react/forward/download. */
  actions?: React.ReactNode
}) {
  const item = items[index]
  const go = React.useCallback(
    (d: number) => {
      const next = index + d
      if (next >= 0 && next < items.length) {
        onZoomChange(1)
        onIndexChange(next)
      }
    },
    [index, items.length, onIndexChange, onZoomChange]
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
          className={cn(
            "fixed inset-0 z-50 flex flex-col bg-background/[0.97] outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
            className
          )}
          {...props}
        >
          <DialogPrimitive.Title className="sr-only">
            Media viewer
          </DialogPrimitive.Title>
          <header className="flex h-16 shrink-0 items-center gap-2 px-4">
            <div className="min-w-0 flex-1">{sender}</div>
            <button
              type="button"
              aria-label="Zoom out"
              className={btn}
              disabled={zoom <= 1}
              onClick={() => onZoomChange(Math.max(1, zoom - 0.5))}
            >
              <IcZoomOut />
            </button>
            <button
              type="button"
              aria-label="Zoom in"
              className={btn}
              disabled={zoom >= 3 || item?.type !== "image"}
              onClick={() => onZoomChange(Math.min(3, zoom + 0.5))}
            >
              <IcZoomIn />
            </button>
            {actions ?? (
              <>
                <button type="button" aria-label="Star" className={btn}>
                  <IcGrade />
                </button>
                <button type="button" aria-label="React" className={btn}>
                  <IcMood />
                </button>
                <button type="button" aria-label="Forward" className={btn}>
                  <IcFastForward />
                </button>
                {item && (
                  <a
                    aria-label="Download"
                    className={btn}
                    href={item.src}
                    download
                  >
                    <IcDownload />
                  </a>
                )}
              </>
            )}
            <DialogPrimitive.Close aria-label="Close" className={btn}>
              <IcClose />
            </DialogPrimitive.Close>
          </header>

          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-20">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => go(-1)}
              disabled={index === 0}
              className={cn(btn, "absolute left-6 bg-wa-highlight")}
            >
              <IcChevronLeft />
            </button>
            {item?.type === "video" ? (
              <video
                key={item.id}
                src={item.src}
                controls
                autoPlay
                className="max-h-full max-w-full rounded-md"
              />
            ) : item ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={item.id}
                src={item.src}
                alt=""
                onDoubleClick={() => onZoomChange(zoom > 1 ? 1 : 2)}
                className={cn(
                  "max-h-full max-w-full object-contain transition-transform duration-200 ease-wa-standard animate-in zoom-in-95 fade-in-0",
                  zoom > 1 ? "cursor-zoom-out" : "cursor-zoom-in"
                )}
                style={{ transform: `scale(${zoom})` }}
              />
            ) : null}
            <button
              type="button"
              aria-label="Next"
              onClick={() => go(1)}
              disabled={index >= items.length - 1}
              className={cn(btn, "absolute right-6 bg-wa-highlight")}
            >
              <IcChevronRight />
            </button>
          </div>

          {item?.caption && (
            <p className="mx-auto max-w-2xl shrink-0 px-6 py-3 text-center text-sm">
              {item.caption}
            </p>
          )}

          {items.length > 1 && (
            <div className="flex h-[88px] shrink-0 items-center justify-center gap-2 overflow-x-auto border-t px-4">
              {items.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  aria-label={`Media ${i + 1}`}
                  onClick={() => {
                    onZoomChange(1)
                    onIndexChange(i)
                  }}
                  className={cn(
                    "size-14 shrink-0 cursor-pointer overflow-hidden rounded-md opacity-60 transition-[opacity,transform] hover:opacity-100",
                    i === index && "scale-90 opacity-100 ring-4 ring-wa-pressed"
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={m.thumbnail ?? m.src}
                    alt=""
                    className="size-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

/**
 * Floating picture-in-picture player for shared video links.
 */
function PipSharedVideoPlayer({
  className,
  title,
  href,
  playable = false,
  fullscreen: full,
  onFullscreenChange,
  progress,
  onProgressChange,
  onClose,
  ...props
}: React.ComponentProps<"div"> & {
  title: string
  href: string
  /** Demo players can't load third-party video: shows the fallback. */
  playable?: boolean
  fullscreen: boolean
  onFullscreenChange: (fullscreen: boolean) => void
  /** 0 to 100. */
  progress: number
  onProgressChange: (progress: number) => void
  onClose: () => void
}) {
  return (
    <div
      data-slot="pip-shared-video-player"
      role="dialog"
      aria-label="Picture-in-picture mode"
      className={cn(
        "z-40 flex flex-col overflow-hidden rounded-xl bg-black text-white shadow-wa-floating",
        full ? "fixed inset-4" : "absolute right-4 bottom-24 w-[320px]",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-1 px-2 py-1">
        <span className="min-w-0 flex-1 truncate text-xs">{title}</span>
        <button
          type="button"
          aria-label={full ? "Exit full screen" : "Full screen"}
          onClick={() => onFullscreenChange(!full)}
          className="flex size-7 cursor-pointer items-center justify-center rounded-full hover:bg-white/10"
        >
          {full ? (
            <IcFullscreenExit className="size-4" />
          ) : (
            <IcFullscreen className="size-4" />
          )}
        </button>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="flex size-7 cursor-pointer items-center justify-center rounded-full hover:bg-white/10"
        >
          <IcClose className="size-4" />
        </button>
      </div>
      <div className="flex aspect-video flex-1 flex-col items-center justify-center gap-2 bg-neutral-900 text-sm">
        {playable ? (
          <span className="text-white/60">
            This video is playing in picture in picture.
          </span>
        ) : (
          <>
            <span>The video can&apos;t be played.</span>
            <a
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              className="text-wa-link hover:underline"
            >
              Open the link
            </a>
          </>
        )}
      </div>
      <div className="flex items-center gap-2 px-2 py-1.5">
        <button
          type="button"
          aria-label="Replay"
          onClick={() => onProgressChange(0)}
          className="flex size-7 cursor-pointer items-center justify-center rounded-full hover:bg-white/10"
        >
          <IcRefresh className="size-4" />
        </button>
        <input
          type="range"
          aria-label="Video seek slider"
          min={0}
          max={100}
          value={progress}
          onChange={(e) => onProgressChange(+e.target.value)}
          className="h-1 min-w-0 flex-1 cursor-pointer accent-white"
        />
        <span
          title="Audio is disabled"
          aria-label="Audio is disabled"
          className="flex size-7 items-center justify-center text-white/60"
        >
          <IcVolumeOff className="size-4" />
        </span>
      </div>
    </div>
  )
}

/** Empty states of the media, docs and links tabs. */
const GALLERY_EMPTY = {
  media: {
    title: "No media",
    body: "Media shared in this chat will appear here.",
    all: "View media from all chats",
  },
  docs: {
    title: "No documents",
    body: "Docs shared in this chat will appear here.",
    all: "View docs from all chats",
  },
  links: {
    title: "No links",
    body: "Links shared in this chat will appear here.",
    all: "View links from all chats",
  },
} as const

function MediaGalleryEmpty({
  className,
  tab,
  onViewAll,
  ...props
}: Omit<React.ComponentProps<typeof EmptyState>, "title"> & {
  tab: keyof typeof GALLERY_EMPTY
  onViewAll?: () => void
}) {
  const e = GALLERY_EMPTY[tab]
  return (
    <EmptyState
      data-slot="media-gallery-empty"
      compact
      title={e.title}
      description={e.body}
      action={
        onViewAll && (
          <button
            type="button"
            onClick={onViewAll}
            className="cursor-pointer text-sm font-medium text-wa-action-emphasized hover:underline"
          >
            {e.all}
          </button>
        )
      }
      className={cn("px-8 py-12", className)}
      {...props}
    />
  )
}

export { MediaViewer, PipSharedVideoPlayer, MediaGalleryEmpty }
