"use client"

import * as React from "react"
import { CalendarDays, Download, Play, Video } from "lucide-react"

import { cn } from "@/lib/utils"

/* --------------------------------- Album --------------------------------- */

/**
 * 2×2 album grid; the 4th tile shows "+N" over the
 * components-message-bubble-album-more-scrim colour.
 */
function AlbumMessage({
  className,
  images,
  onOpen,
  footer,
  ...props
}: React.ComponentProps<"div"> & {
  images: { id: string; src: string; video?: boolean }[]
  onOpen?: (index: number) => void
  footer?: React.ReactNode
}) {
  const shown = images.slice(0, 4)
  const more = images.length - 4
  return (
    <div data-slot="album-message" className={cn("w-[min(330px,100%)] p-[3px]", className)} {...props}>
      <div className="grid grid-cols-2 gap-[3px] overflow-hidden rounded-md">
        {shown.map((img, i) => (
          <button
            key={img.id}
            type="button"
            onClick={() => onOpen?.(i)}
            className="relative aspect-square cursor-pointer overflow-hidden bg-wa-badge-muted"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.src} alt="" className="size-full object-cover" />
            {img.video && (
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex size-10 items-center justify-center rounded-full bg-black/50 text-white">
                  <Play className="size-5 fill-current" />
                </span>
              </span>
            )}
            {i === 3 && more > 0 && (
              <span className="absolute inset-0 flex items-center justify-center bg-[rgba(11,20,26,0.6)] text-3xl text-white">
                +{more}
              </span>
            )}
          </button>
        ))}
      </div>
      {footer}
    </div>
  )
}

/* ------------------------------- View once ------------------------------- */

function ViewOnceMessage({
  className,
  kind = "photo",
  opened = false,
  expired = false,
  onRetry,
  time,
  meta,
  ...props
}: Omit<React.ComponentProps<"button">, "type"> & {
  kind?: "photo" | "video" | "voice"
  opened?: boolean
  /** Media no longer available on the server (WAWebMessageViewOnce). */
  expired?: boolean
  /** Download failed: shows Retry. */
  onRetry?: () => void
  time?: React.ReactNode
  meta?: React.ReactNode
}) {
  return (
    <button
      type="button"
      data-slot="view-once-message"
      aria-label={kind === "photo" ? "View once photo" : kind === "video" ? "View once video" : "View once voice message"}
      disabled={opened || expired}
      className={cn("flex w-[min(240px,100%)] cursor-pointer items-center gap-2.5 px-3 pt-2.5 pb-2 text-left disabled:cursor-default", className)}
      {...props}
    >
      <span
        className={cn(
          "flex size-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
          opened ? "border-2 border-dashed border-current text-wa-bubble-meta" : "bg-wa-action-emphasized text-primary-foreground"
        )}
      >
        1
      </span>
      <span className={cn("flex-1 text-sm", (opened || expired) && "text-wa-bubble-meta italic")}>
        {expired
          ? kind === "photo"
            ? "Photo expired"
            : kind === "video"
              ? "Video expired"
              : "Expired"
          : opened
            ? "Opened"
            : kind === "photo"
              ? "Photo"
              : kind === "video"
                ? "Video"
                : "Voice message"}
      </span>
      {onRetry && !opened && !expired && (
        <span
          role="button"
          tabIndex={0}
          onClick={(e) => {
            e.stopPropagation()
            onRetry()
          }}
          className="text-sm font-medium text-wa-action-emphasized hover:underline"
        >
          Retry
        </span>
      )}
      <span className="flex items-center gap-[3px] self-end text-[11px] text-wa-bubble-meta">
        {time}
        {meta}
      </span>
    </button>
  )
}

/* ------------------------------ Video note ------------------------------- */

/** Round video message (PTV), no bubble. */
function VideoNoteMessage({
  className,
  src,
  poster,
  duration,
  ...props
}: React.ComponentProps<"div"> & { src: string; poster?: string; duration?: string }) {
  const ref = React.useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = React.useState(false)
  return (
    <div
      data-slot="video-note-message"
      className={cn("relative size-[240px] overflow-hidden rounded-full bg-wa-badge-muted shadow-wa-bubble in-data-[direction=outgoing]:self-end", className)}
      {...props}
    >
      <video
        ref={ref}
        src={src}
        poster={poster}
        playsInline
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="size-full object-cover"
        onClick={() => (ref.current?.paused ? ref.current.play() : ref.current?.pause())}
      />
      {!playing && (
        <button
          type="button"
          aria-label="Play"
          onClick={() => void ref.current?.play()}
          className="absolute inset-0 flex cursor-pointer items-center justify-center"
        >
          <span className="flex size-14 items-center justify-center rounded-full bg-black/50 text-white">
            <Play className="size-7 fill-current" />
          </span>
        </button>
      )}
      {duration && (
        <span className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-black/50 px-2 py-0.5 text-xs text-white">
          <Video className="size-3" /> {duration}
        </span>
      )}
    </div>
  )
}

/* --------------------------------- Event --------------------------------- */

function EventMessage({
  className,
  title,
  date,
  location,
  description,
  going,
  onRespond,
  call,
  canceled = false,
  response,
  onResponse,
  onEdit,
  ...props
}: React.ComponentProps<"div"> & {
  title: string
  date: React.ReactNode
  location?: React.ReactNode
  description?: React.ReactNode
  /** "N going". */
  going?: number
  onRespond?: () => void
  /** Event happens on a WhatsApp call instead of a place. */
  call?: "voice" | "video"
  /** "Event canceled" (WAWebEventsMessageComponent). */
  canceled?: boolean
  /** Your RSVP; with `onResponse` the Going / Maybe / Not going row is shown. */
  response?: "going" | "maybe" | "not-going"
  onResponse?: (r: "going" | "maybe" | "not-going") => void
  /** Creator only: "Edit event". */
  onEdit?: () => void
}) {
  return (
    <div data-slot="event-message" className={cn("w-[min(320px,100%)]", className)} {...props}>
      <div className="flex gap-3 px-3 pt-3 pb-2">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-wa-avatar-red text-wa-avatar-red-foreground">
          <CalendarDays className="size-6" />
        </span>
        <div className="min-w-0 flex-1">
          <div className={cn("text-base leading-[21px] font-medium", canceled && "line-through")}>{title}</div>
          {canceled && <div className="text-sm text-wa-negative-emphasized">Event canceled</div>}
          <div className="text-sm text-wa-bubble-meta">{date}</div>
          {call ? (
            <div className="text-sm text-wa-link">{call === "video" ? "WhatsApp video call" : "WhatsApp voice call"}</div>
          ) : (
            location && <div className="text-sm text-wa-link">{location}</div>
          )}
          {description && <div className="mt-1 line-clamp-3 text-sm">{description}</div>}
          {going != null && <div className="mt-1 text-xs text-wa-bubble-meta">{going} going</div>}
        </div>
      </div>
      {onResponse && !canceled && (
        <div role="radiogroup" aria-label="Respond" className="flex border-t border-black/10 dark:border-white/10 [&>*+*]:border-l [&>*+*]:border-black/10 dark:[&>*+*]:border-white/10">
          {(
            [
              ["going", "Going"],
              ["maybe", "Maybe"],
              ["not-going", "Not going"],
            ] as const
          ).map(([v, label]) => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={response === v}
              onClick={() => onResponse(v)}
              className={cn(
                "h-10 flex-1 cursor-pointer text-sm transition-colors hover:bg-wa-bubble-overlay",
                response === v ? "font-medium text-wa-action-emphasized" : "text-foreground"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {onEdit && !canceled && (
        <button
          type="button"
          onClick={onEdit}
          className="h-10 w-full cursor-pointer border-t border-black/10 text-sm font-medium text-wa-action-emphasized hover:bg-wa-bubble-overlay dark:border-white/10"
        >
          Edit event
        </button>
      )}
      {onRespond && !onResponse && (
        <button
          type="button"
          onClick={onRespond}
          className="h-10 w-full cursor-pointer border-t border-black/10 text-sm font-medium text-wa-action-emphasized hover:bg-wa-bubble-overlay dark:border-white/10"
        >
          Respond
        </button>
      )}
    </div>
  )
}

/* ---------------------------- Pending download --------------------------- */

/** Blurred thumbnail with a download / progress button (auto-download off). */
function MediaDownloadOverlay({
  className,
  size,
  progress,
  onDownload,
  ...props
}: React.ComponentProps<"div"> & { size?: string; progress?: number; onDownload?: () => void }) {
  return (
    <div className={cn("absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-md", className)} {...props}>
      <button
        type="button"
        onClick={onDownload}
        className="flex h-11 cursor-pointer items-center gap-2 rounded-full bg-black/50 px-4 text-sm text-white"
      >
        {progress != null ? (
          <svg viewBox="0 0 50 50" className="size-6">
            <circle cx="25" cy="25" r="20" fill="none" stroke="white" strokeOpacity={0.3} strokeWidth="4" />
            <circle
              cx="25" cy="25" r="20" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round"
              className="origin-center -rotate-90"
              strokeDasharray={`${(progress / 100) * 126} 126`}
            />
          </svg>
        ) : (
          <Download className="size-5" />
        )}
        {size}
      </button>
    </div>
  )
}

/** WAWebMediaMissingModal: media whose file is gone from the phone. */
export type MissingMediaKind = "photo" | "video" | "voice" | "document" | "sticker" | "gif" | "contact" | "media"

export const MISSING_MEDIA: Record<MissingMediaKind, { title: string; body: string }> = {
  photo: { title: "Photo unavailable", body: "Can't view this photo because it's no longer on your phone." },
  video: { title: "Video unavailable", body: "Can't play this video because it's no longer on your phone." },
  voice: { title: "Voice message unavailable", body: "Can't play this voice message because it's no longer on your phone." },
  document: { title: "Document unavailable", body: "Can't download this document because it's no longer on your phone." },
  sticker: { title: "Sticker unavailable", body: "Can't download this sticker because it's no longer on your phone." },
  gif: { title: "GIF unavailable", body: "Can't view this GIF because it's no longer on your phone." },
  contact: { title: "Contact unavailable", body: "Can't view this contact because it's no longer on your phone." },
  media: { title: "Media message unavailable", body: "This video is unavailable. Please try again." },
}

const SPEEDS = [1, 1.5, 2] as const

/** WAWebVideoPlaybackSpeedButton: cycles 1.0× → 1.5× → 2.0×. */
function PlaybackSpeedButton({
  className,
  value,
  onValueChange,
  ...props
}: Omit<React.ComponentProps<"button">, "value"> & { value: number; onValueChange: (v: number) => void }) {
  return (
    <button
      type="button"
      data-slot="playback-speed"
      aria-label={`Playback speed ${value.toFixed(1)}×`}
      onClick={() => onValueChange(SPEEDS[(SPEEDS.indexOf(value as (typeof SPEEDS)[number]) + 1) % SPEEDS.length])}
      className={cn("h-6 min-w-11 cursor-pointer rounded-full bg-black/50 px-2 text-xs font-semibold text-white tabular-nums", className)}
      {...props}
    >
      {value.toFixed(1)}×
    </button>
  )
}

export { AlbumMessage, ViewOnceMessage, VideoNoteMessage, EventMessage, MediaDownloadOverlay, PlaybackSpeedButton }
