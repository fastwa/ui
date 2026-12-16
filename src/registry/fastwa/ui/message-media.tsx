"use client"

import * as React from "react"
import { IcCalendarMonth } from "@/registry/fastwa/icons/ic-calendar-month"
import { IcDownload } from "@/registry/fastwa/icons/ic-download"
import { IcEphemeral } from "@/registry/fastwa/icons/ic-ephemeral"
import { IcPlayArrowFilled } from "@/registry/fastwa/icons/ic-play-arrow-filled"
import { IcUpload } from "@/registry/fastwa/icons/ic-upload"
import { IcVideocam } from "@/registry/fastwa/icons/ic-videocam"
import { IcViewOnce } from "@/registry/fastwa/icons/ic-view-once"

import { cn } from "@/lib/utils"
import { MessageContent } from "@/registry/fastwa/ui/message-bubble"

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
    <div
      data-slot="album-message"
      className={cn("w-[330px] max-w-full p-[3px]", className)}
      {...props}
    >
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
                  <IcPlayArrowFilled className="size-5" />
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

const VIEW_ONCE_COPY = {
  photo: {
    label: "Photo",
    name: "View once photo",
    received:
      "You received a view once photo. For added privacy, you can only open it on your phone.",
  },
  video: {
    label: "Video",
    name: "View once video",
    received:
      "You received a view once video. For added privacy, you can only open it on your phone.",
  },
  voice: {
    label: "Voice message",
    name: "View once voice message",
    received:
      "You received a view once voice message. For added privacy, you can only open it on your phone.",
  },
}

/**
 * View once media: a 24px icon and the label. The web
 * client never opens one it received, it points to the phone instead: pass
 * `received` for that notice.
 */
function ViewOnceMessage({
  className,
  kind = "photo",
  received = false,
  opened = false,
  expired = false,
  onRetry,
  onLearnMore,
  time,
  status,
  ...props
}: Omit<React.ComponentProps<typeof MessageContent>, "children"> & {
  kind?: "photo" | "video" | "voice"
  received?: boolean
  opened?: boolean
  /** Media no longer available on the server. */
  expired?: boolean
  /** Upload failed: the icon becomes a Retry button. */
  onRetry?: () => void
  onLearnMore?: () => void
}) {
  const copy = VIEW_ONCE_COPY[kind]
  const content = { "data-slot": "view-once-message", time, status, ...props }
  if (received && !opened)
    return (
      <div className="p-1">
        <MessageContent
          className={cn(
            "flex items-center text-[13.6px] leading-[18px] text-wa-bubble-meta italic",
            className
          )}
          {...content}
        >
          <IcViewOnce className="me-2 shrink-0" />
          <span className="mt-[3px] mb-0.5">
            {copy.received}{" "}
            <button
              type="button"
              onClick={onLearnMore}
              className="cursor-pointer text-wa-link hover:underline"
            >
              Learn more
            </button>
          </span>
        </MessageContent>
      </div>
    )
  const ended = opened || expired
  const label = opened
    ? "Opened"
    : expired
      ? "Expired"
      : onRetry
        ? "Retry"
        : copy.label
  const Icon = ended ? IcEphemeral : IcViewOnce
  return (
    <MessageContent
      aria-label={ended ? `${label} - ${copy.name}` : copy.name}
      className={cn(
        "flex min-w-[180px] items-center text-muted-foreground",
        className
      )}
      {...content}
    >
      {onRetry && !ended ? (
        <button
          type="button"
          aria-label="Retry"
          onClick={onRetry}
          className="-ms-0.5 me-1 cursor-pointer text-wa-action-emphasized"
        >
          <IcUpload />
        </button>
      ) : (
        <Icon
          className={cn(
            "-ms-0.5 me-1 shrink-0",
            opened && "text-wa-disabled dark:text-muted-foreground"
          )}
        />
      )}
      <span
        className={cn(
          "flex-1",
          ended && "italic",
          onRetry && !ended && "font-medium"
        )}
      >
        {label}
      </span>
    </MessageContent>
  )
}

/** Round video message (PTV), no bubble. */
function VideoNoteMessage({
  className,
  src,
  poster,
  duration,
  playing,
  onPlayingChange,
  ...props
}: React.ComponentProps<"div"> & {
  src: string
  poster?: string
  duration?: string
  playing: boolean
  onPlayingChange: (playing: boolean) => void
}) {
  const ref = React.useRef<HTMLVideoElement>(null)
  React.useEffect(() => {
    const el = ref.current
    if (!el || el.paused !== playing) return
    // The browser can refuse to play before the person interacts with the page.
    if (playing) el.play().catch(() => onPlayingChange(false))
    else el.pause()
  }, [playing, onPlayingChange])
  return (
    <div
      data-slot="video-note-message"
      className={cn(
        "relative size-[240px] overflow-hidden rounded-full bg-wa-badge-muted shadow-wa-bubble in-data-[direction=outgoing]:self-end",
        className
      )}
      {...props}
    >
      <video
        ref={ref}
        src={src}
        poster={poster}
        playsInline
        loop
        onPlay={() => onPlayingChange(true)}
        onPause={() => onPlayingChange(false)}
        className="size-full object-cover"
        onClick={() => onPlayingChange(!playing)}
      />
      {!playing && (
        <button
          type="button"
          aria-label="Play"
          onClick={() => onPlayingChange(true)}
          className="absolute inset-0 flex cursor-pointer items-center justify-center"
        >
          <span className="flex size-14 items-center justify-center rounded-full bg-black/50 text-white">
            <IcPlayArrowFilled className="size-7" />
          </span>
        </button>
      )}
      {duration && (
        <span className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-black/50 px-2 py-0.5 text-xs text-white">
          <IcVideocam className="size-3" /> {duration}
        </span>
      )}
    </div>
  )
}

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
  /** "Event canceled". */
  canceled?: boolean
  /** Your RSVP; with `onResponse` the Going / Maybe / Not going row is shown. */
  response?: "going" | "maybe" | "not-going"
  onResponse?: (r: "going" | "maybe" | "not-going") => void
  /** Creator only: "Edit event". */
  onEdit?: () => void
}) {
  return (
    <div
      data-slot="event-message"
      className={cn("w-[320px] max-w-full", className)}
      {...props}
    >
      <div className="flex gap-3 px-3 pt-3 pb-2">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-wa-avatar-red text-wa-avatar-red-foreground">
          <IcCalendarMonth className="size-6" />
        </span>
        <div className="min-w-0 flex-1">
          <div
            className={cn(
              "text-base leading-[21px] font-medium",
              canceled && "line-through"
            )}
          >
            {title}
          </div>
          {canceled && (
            <div className="text-sm text-wa-negative-emphasized">
              Event canceled
            </div>
          )}
          <div className="text-sm text-wa-bubble-meta">{date}</div>
          {call ? (
            <div className="text-sm text-wa-link">
              {call === "video" ? "WhatsApp video call" : "WhatsApp voice call"}
            </div>
          ) : (
            location && <div className="text-sm text-wa-link">{location}</div>
          )}
          {description && (
            <div className="mt-1 line-clamp-3 text-sm">{description}</div>
          )}
          {going != null && (
            <div className="mt-1 text-xs text-wa-bubble-meta">
              {going} going
            </div>
          )}
        </div>
      </div>
      {onResponse && !canceled && (
        <div
          role="radiogroup"
          aria-label="Respond"
          className="flex border-t border-black/10 dark:border-white/10 [&>*+*]:border-l [&>*+*]:border-black/10 dark:[&>*+*]:border-white/10"
        >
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
                "h-10 flex-1 cursor-pointer text-sm",
                response === v
                  ? "font-medium text-wa-action-emphasized"
                  : "text-foreground"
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
          className="h-10 w-full cursor-pointer border-t border-black/10 text-sm font-medium text-wa-action-emphasized dark:border-white/10"
        >
          Edit event
        </button>
      )}
      {onRespond && !onResponse && (
        <button
          type="button"
          onClick={onRespond}
          className="h-10 w-full cursor-pointer border-t border-black/10 text-sm font-medium text-wa-action-emphasized dark:border-white/10"
        >
          Respond
        </button>
      )}
    </div>
  )
}

/** Blurred thumbnail with a download / progress button (auto-download off). */
function MediaDownloadOverlay({
  className,
  size,
  progress,
  onDownload,
  ...props
}: React.ComponentProps<"div"> & {
  size?: string
  progress?: number
  onDownload?: () => void
}) {
  return (
    <div
      data-slot="media-download-overlay"
      className={cn(
        "absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-md",
        className
      )}
      {...props}
    >
      <button
        type="button"
        onClick={onDownload}
        className="flex h-11 cursor-pointer items-center gap-2 rounded-full bg-black/50 px-4 text-sm text-white"
      >
        {progress != null ? (
          <svg viewBox="0 0 50 50" className="size-6">
            <circle
              cx="25"
              cy="25"
              r="20"
              fill="none"
              stroke="white"
              strokeOpacity={0.3}
              strokeWidth="4"
            />
            <circle
              cx="25"
              cy="25"
              r="20"
              fill="none"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
              className="origin-center -rotate-90"
              strokeDasharray={`${(progress / 100) * 126} 126`}
            />
          </svg>
        ) : (
          <IcDownload className="size-5" />
        )}
        {size}
      </button>
    </div>
  )
}

/** Media whose file is gone from the phone. */
export type MissingMediaKind =
  | "photo"
  | "video"
  | "voice"
  | "document"
  | "sticker"
  | "gif"
  | "contact"
  | "media"

export const MISSING_MEDIA: Record<
  MissingMediaKind,
  { title: string; body: string }
> = {
  photo: {
    title: "Photo unavailable",
    body: "Can't view this photo because it's no longer on your phone.",
  },
  video: {
    title: "Video unavailable",
    body: "Can't play this video because it's no longer on your phone.",
  },
  voice: {
    title: "Voice message unavailable",
    body: "Can't play this voice message because it's no longer on your phone.",
  },
  document: {
    title: "Document unavailable",
    body: "Can't download this document because it's no longer on your phone.",
  },
  sticker: {
    title: "Sticker unavailable",
    body: "Can't download this sticker because it's no longer on your phone.",
  },
  gif: {
    title: "GIF unavailable",
    body: "Can't view this GIF because it's no longer on your phone.",
  },
  contact: {
    title: "Contact unavailable",
    body: "Can't view this contact because it's no longer on your phone.",
  },
  media: {
    title: "Media message unavailable",
    body: "This video is unavailable. Please try again.",
  },
}

const SPEEDS = [1, 1.5, 2] as const

/** Cycles 1.0× → 1.5× → 2.0×. */
function VideoPlaybackSpeedButton({
  className,
  value,
  onValueChange,
  ...props
}: Omit<React.ComponentProps<"button">, "value"> & {
  value: number
  onValueChange: (v: number) => void
}) {
  return (
    <button
      type="button"
      data-slot="playback-speed"
      aria-label={`Playback speed ${value.toFixed(1)}×`}
      onClick={() =>
        onValueChange(
          SPEEDS[
            (SPEEDS.indexOf(value as (typeof SPEEDS)[number]) + 1) %
              SPEEDS.length
          ]
        )
      }
      className={cn(
        "h-6 min-w-11 cursor-pointer rounded-full bg-black/50 px-2 text-xs font-semibold text-white tabular-nums",
        className
      )}
      {...props}
    >
      {value.toFixed(1)}×
    </button>
  )
}

export {
  AlbumMessage,
  ViewOnceMessage,
  VideoNoteMessage,
  EventMessage,
  MediaDownloadOverlay,
  VideoPlaybackSpeedButton,
}
