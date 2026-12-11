"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, Pause, Play, SendHorizontal, Volume2, VolumeX, X } from "lucide-react"

import { cn } from "@/lib/utils"

/* -------------------------------------------------------------------------- */
/*                              Segmented ring                                */
/* -------------------------------------------------------------------------- */

/**
 * Avatar ring split into one segment per update: unseen segments use
 * persistent-activity-indicator, seen ones systems-status-seen.
 */
function StatusRing({
  className,
  total,
  seen = 0,
  size = 52,
  closeFriends = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  total: number
  seen?: number
  size?: number
  closeFriends?: boolean
}) {
  const stroke = 2.5
  const r = size / 2 - stroke / 2
  const c = 2 * Math.PI * r
  const gap = total > 1 ? Math.min(6, c / total / 3) : 0
  const seg = c / total - gap

  return (
    <div
      data-slot="status-ring"
      className={cn("relative flex shrink-0 items-center justify-center", className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg width={size} height={size} className="absolute inset-0 -rotate-90" aria-hidden>
        {Array.from({ length: total }, (_, i) => {
          // unseen updates are the newest ones (last segments)
          const unseen = i >= seen
          return (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={`${Math.max(seg, 0.01)} ${c}`}
              strokeDashoffset={-(i * (seg + gap))}
              className={cn(
                unseen
                  ? closeFriends
                    ? "stroke-[#c15add]"
                    : "stroke-wa-activity"
                  : "stroke-wa-status-seen"
              )}
            />
          )
        })}
      </svg>
      <div className="relative overflow-hidden rounded-full" style={{ width: size - 10, height: size - 10 }}>
        {children}
      </div>
    </div>
  )
}

/** Row in the Status tab. */
function StatusListItem({
  className,
  ring,
  name,
  time,
  ...props
}: React.ComponentProps<"button"> & {
  ring: React.ReactNode
  name: React.ReactNode
  time: React.ReactNode
}) {
  return (
    <button
      type="button"
      data-slot="status-list-item"
      className={cn(
        "mx-3 flex h-[72px] w-[calc(100%-1.5rem)] cursor-pointer items-center gap-3 rounded-xl px-3 text-left transition-colors hover:bg-wa-highlight",
        className
      )}
      {...props}
    >
      {ring}
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-base leading-[21px]">{name}</span>
        <span className="truncate text-sm text-muted-foreground">{time}</span>
      </span>
    </button>
  )
}

/* -------------------------------------------------------------------------- */
/*                                   Viewer                                   */
/* -------------------------------------------------------------------------- */

export type StatusUpdate = {
  id: string
  /** Image/video url, or omit and pass `text` for a text status. */
  src?: string
  type?: "image" | "video" | "text"
  text?: string
  background?: string
  caption?: React.ReactNode
  /** Milliseconds, default 5000 (videos use their duration). */
  duration?: number
}

/**
 * Full-screen status viewer with segmented progress bars, auto-advance,
 * pause on hold, prev/next and a reply field.
 */
function StatusViewer({
  className,
  updates,
  author,
  index: indexProp,
  defaultIndex = 0,
  onIndexChange,
  onClose,
  onEnd,
  onReply,
  ...props
}: Omit<React.ComponentProps<"div">, "onError"> & {
  updates: StatusUpdate[]
  /** Avatar + name + time. */
  author: React.ReactNode
  index?: number
  defaultIndex?: number
  onIndexChange?: (i: number) => void
  onClose?: () => void
  /** Called after the last update. */
  onEnd?: () => void
  onReply?: (text: string) => void
}) {
  const [inner, setInner] = React.useState(defaultIndex)
  const index = indexProp ?? inner
  const [paused, setPaused] = React.useState(false)
  const [mutedVideo, setMutedVideo] = React.useState(true)
  const [reply, setReply] = React.useState("")
  const update = updates[index]
  const duration = update?.duration ?? 5000

  const go = React.useCallback(
    (d: number) => {
      const next = index + d
      if (next < 0) return
      if (next >= updates.length) {
        onEnd?.()
        return
      }
      if (indexProp === undefined) setInner(next)
      onIndexChange?.(next)
    },
    [index, updates.length, onEnd, indexProp, onIndexChange]
  )

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return
      if (e.key === "ArrowRight") go(1)
      if (e.key === "ArrowLeft") go(-1)
      if (e.key === "Escape") onClose?.()
      if (e.key === " ") setPaused((p) => !p)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [go, onClose])

  const holdPause = reply.length > 0 || paused

  return (
    <div
      data-slot="status-viewer"
      className={cn("dark relative flex h-full w-full flex-col items-center bg-[#0a0a0a] text-white", className)}
      {...props}
    >
      <div className="relative flex h-full w-full max-w-[min(480px,100%)] flex-col">
        {/* progress */}
        <div className="z-10 flex gap-1 px-3 pt-3">
          {updates.map((u, i) => (
            <span key={u.id} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35">
              {i < index && <span className="block h-full w-full bg-white" />}
              {i === index && (
                <span
                  key={`${u.id}-${index}`}
                  onAnimationEnd={() => go(1)}
                  className="block h-full w-full origin-left bg-white"
                  style={{
                    animation: `wa-progress-fill ${duration}ms linear forwards`,
                    animationPlayState: holdPause ? "paused" : "running",
                  }}
                />
              )}
            </span>
          ))}
        </div>

        {/* header */}
        <div className="z-10 flex items-center gap-2 px-3 py-3">
          <div className="min-w-0 flex-1">{author}</div>
          <button type="button" aria-label={paused ? "Play" : "Pause"} onClick={() => setPaused((p) => !p)} className="flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-white/10">
            {paused ? <Play className="size-5 fill-current" /> : <Pause className="size-5 fill-current" />}
          </button>
          {update?.type === "video" && (
            <button type="button" aria-label={mutedVideo ? "Unmute" : "Mute"} onClick={() => setMutedVideo((m) => !m)} className="flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-white/10">
              {mutedVideo ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
            </button>
          )}
          {onClose && (
            <button type="button" aria-label="Close" onClick={onClose} className="flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-white/10">
              <X className="size-6" />
            </button>
          )}
        </div>

        {/* media */}
        <div
          className="relative flex min-h-0 flex-1 items-center justify-center"
          onPointerDown={() => setPaused(true)}
          onPointerUp={() => setPaused(false)}
          onPointerLeave={() => setPaused(false)}
        >
          {update?.type === "text" || (!update?.src && update?.text) ? (
            <div
              className="flex size-full items-center justify-center p-10 text-center text-3xl leading-tight font-medium"
              style={{ background: update.background ?? "#1daa61" }}
            >
              {update.text}
            </div>
          ) : update?.type === "video" ? (
            <video key={update.id} src={update.src} autoPlay muted={mutedVideo} playsInline className="max-h-full max-w-full" />
          ) : update?.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={update.id} src={update.src} alt="" className="max-h-full max-w-full object-contain" />
          ) : null}
          <button type="button" aria-label="Previous" onClick={() => go(-1)} className="absolute inset-y-0 left-0 w-1/3 cursor-pointer" />
          <button type="button" aria-label="Next" onClick={() => go(1)} className="absolute inset-y-0 right-0 w-1/3 cursor-pointer" />
        </div>

        {update?.caption && (
          <p className="z-10 px-6 py-3 text-center text-sm">{update.caption}</p>
        )}

        {onReply && (
          <form
            className="z-10 flex items-center gap-2 p-3"
            onSubmit={(e) => {
              e.preventDefault()
              if (reply.trim()) {
                onReply(reply.trim())
                setReply("")
              }
            }}
          >
            <input
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Reply…"
              className="h-11 min-w-0 flex-1 rounded-full bg-white/10 px-4 text-sm text-white outline-none placeholder:text-white/60 focus:bg-white/15"
            />
            <button type="submit" aria-label="Send reply" className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground">
              <SendHorizontal className="size-5" />
            </button>
          </form>
        )}
      </div>

      <button type="button" aria-label="Previous" onClick={() => go(-1)} disabled={index === 0} className="absolute top-1/2 left-6 hidden size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-0 md:flex">
        <ChevronLeft className="size-6" />
      </button>
      <button type="button" aria-label="Next" onClick={() => go(1)} className="absolute top-1/2 right-6 hidden size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 hover:bg-white/20 md:flex">
        <ChevronRight className="size-6" />
      </button>
    </div>
  )
}

export { StatusRing, StatusListItem, StatusViewer }
