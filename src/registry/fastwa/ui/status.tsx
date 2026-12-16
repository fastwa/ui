"use client"

import * as React from "react"
import { Slot } from "radix-ui"
import {
  IcChevronLeft,
  IcChevronRight,
  IcClose,
  IcPauseFilled,
  IcPlayArrowFilled,
  IcSendFilled,
  IcVolumeOff,
  IcVolumeUp,
} from "@/registry/fastwa/lib/icons"

import { cn } from "@/lib/utils"

/* Ring geometry: a circle of r=50 in a
 * (100 + stroke) viewBox, 10-unit gaps, segments starting at 12 o'clock.
 * Unread segments come first (clockwise from the top), read ones last. */
const RING_R = 50
const RING_GAP = 10

function ringDasharray(
  dash: number,
  gap: number,
  count: number,
  total: number
) {
  return Array.from(
    { length: count },
    (_, i) =>
      `${dash} ${i === count - 1 ? total - count * (gap + dash) + gap : gap}`
  ).join(" ")
}

function RingSegments({
  totalDashes,
  dashesToDraw,
  dashesToOffsetBy,
  stroke,
  className,
}: {
  totalDashes: number
  dashesToDraw: number
  dashesToOffsetBy: number
  stroke: number
  className?: string
}) {
  const circumference = Math.PI * RING_R * 2
  let gap = RING_GAP
  if (circumference - RING_GAP * totalDashes < 1)
    gap = circumference / totalDashes / 1.2
  const dash = (circumference - gap * totalDashes) / totalDashes
  const start = circumference / 4 - gap / 2
  const c = (2 * RING_R + stroke) / 2
  return (
    <circle
      cx={c}
      cy={c}
      r={RING_R}
      fill="none"
      strokeLinecap="round"
      strokeWidth={stroke}
      strokeDashoffset={start + dashesToOffsetBy * (gap + dash)}
      strokeDasharray={
        totalDashes !== 1
          ? ringDasharray(dash, gap, dashesToDraw, circumference)
          : undefined
      }
      className={className}
    />
  )
}

/**
 * Segmented status ring around an avatar.
 *
 * `size` is the avatar size; the ring sits `inset` px outside it (4 in the
 * status panel, 2 in the chat list), with the stroke inside that gap. The
 * avatar is centred and forced to fill its slot, so any Avatar size works.
 */
function StatusImageRing({
  className,
  total,
  seen = 0,
  size = 40,
  inset = 4,
  stroke = 4,
  closeFriends = false,
  children,
  style,
  ...props
}: React.ComponentProps<"div"> & {
  /** Number of status updates (segments). */
  total: number
  /** How many of them were already viewed. */
  seen?: number
  /** Avatar diameter in px. */
  size?: number
  /** Distance from the avatar edge to the outer edge of the ring. */
  inset?: number
  /** Stroke width in viewBox units (the viewBox is 100 + stroke wide). */
  stroke?: number
  closeFriends?: boolean
}) {
  const outer = size + inset * 2
  const unread = Math.max(0, total - seen)
  const read = total - unread
  const box = 2 * RING_R + stroke
  const unreadCls = closeFriends
    ? "stroke-[var(--status-ring-unread-close-friends,#c15add)]"
    : "stroke-wa-activity"
  return (
    <div
      data-slot="status-image-ring"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        className
      )}
      style={{ width: outer, height: outer, ...style }}
      {...props}
    >
      <svg
        width={outer}
        height={outer}
        viewBox={`0 0 ${box} ${box}`}
        className="pointer-events-none absolute inset-0"
        aria-hidden
      >
        {total <= 1 ? (
          <RingSegments
            totalDashes={1}
            dashesToDraw={1}
            dashesToOffsetBy={1}
            stroke={stroke}
            className={unread > 0 ? unreadCls : "stroke-wa-status-seen"}
          />
        ) : (
          <g data-testid="status-ring-broken">
            {unread > 0 && (
              <RingSegments
                totalDashes={total}
                dashesToDraw={unread}
                dashesToOffsetBy={total}
                stroke={stroke}
                className={unreadCls}
              />
            )}
            {read > 0 && (
              <RingSegments
                totalDashes={total}
                dashesToDraw={read}
                dashesToOffsetBy={read}
                stroke={stroke}
                className="stroke-wa-status-seen"
              />
            )}
          </g>
        )}
      </svg>
      <div
        data-slot="status-ring-avatar"
        className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-full [&>*]:!size-full"
        style={{ width: size, height: size }}
      >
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
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> & {
  ring: React.ReactNode
  name: React.ReactNode
  time: React.ReactNode
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      type={asChild ? undefined : "button"}
      data-slot="status-list-item"
      className={cn(
        "mx-3 flex h-[72px] w-[calc(100%-1.5rem)] cursor-pointer items-center gap-3 rounded-xl px-3 text-left transition-colors hover:bg-wa-highlight",
        className
      )}
      {...props}
    >
      <Slot.Slottable>{children}</Slot.Slottable>
      {ring}
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-base leading-[21px]">{name}</span>
        <span className="truncate text-sm text-muted-foreground">{time}</span>
      </span>
    </Comp>
  )
}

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

/** Pause, sound and reply text of a StatusViewer. */
function useStatusViewer() {
  const [paused, setPaused] = React.useState(false)
  const [muted, setMuted] = React.useState(true)
  const [reply, setReply] = React.useState("")
  return { paused, setPaused, muted, setMuted, reply, setReply }
}

/** What the parts of a StatusViewer share. */
function useStatusViewerParts({
  updates,
  index,
  onIndexChange,
  state,
  onClose,
  onEnd,
  onReply,
}: Pick<
  React.ComponentProps<typeof StatusViewer>,
  | "updates"
  | "index"
  | "onIndexChange"
  | "state"
  | "onClose"
  | "onEnd"
  | "onReply"
>) {
  const { paused, setPaused, reply } = state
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
      onIndexChange(next)
    },
    [index, updates.length, onEnd, onIndexChange]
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
  }, [go, onClose, setPaused])

  return {
    ...state,
    updates,
    index,
    update,
    duration,
    /** A reply being typed holds the update on screen. */
    held: reply.length > 0 || paused,
    go,
    onClose,
    onReply,
  }
}

const StatusViewerContext = React.createContext<ReturnType<
  typeof useStatusViewerParts
> | null>(null)

function useStatusViewerContext() {
  const context = React.useContext(StatusViewerContext)
  if (!context)
    throw new Error("StatusViewer parts must be used in a <StatusViewer>")
  return context
}

/**
 * Full-screen status viewer with segmented progress bars, auto-advance,
 * pause on hold, prev/next and a reply field.
 *
 * Pass the parts as children to arrange it yourself.
 */
function StatusViewer({
  className,
  updates,
  author,
  index,
  onIndexChange,
  state,
  onClose,
  onEnd,
  onReply,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "onError"> & {
  updates: StatusUpdate[]
  /** Avatar + name + time. */
  author: React.ReactNode
  index: number
  onIndexChange: (i: number) => void
  /** From `useStatusViewer()`. */
  state: ReturnType<typeof useStatusViewer>
  onClose?: () => void
  /** Called after the last update. */
  onEnd?: () => void
  onReply?: (text: string) => void
}) {
  const parts = useStatusViewerParts({
    updates,
    index,
    onIndexChange,
    state,
    onClose,
    onEnd,
    onReply,
  })
  const { go } = parts
  return (
    <StatusViewerContext value={parts}>
      <div
        data-slot="status-viewer"
        className={cn(
          "dark relative flex h-full w-full flex-col items-center bg-[#0a0a0a] text-white",
          className
        )}
        {...props}
      >
        <div className="relative flex h-full w-full max-w-[min(480px,100%)] flex-col">
          {children ?? (
            <>
              <StatusViewerProgress />
              <StatusViewerHeader>{author}</StatusViewerHeader>
              <StatusViewerMedia />
              <StatusViewerCaption />
              {onReply && <StatusViewerReply />}
            </>
          )}
        </div>

        <button
          type="button"
          aria-label="Previous"
          onClick={() => go(-1)}
          disabled={index === 0}
          className="absolute top-1/2 left-6 hidden size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-0 md:flex"
        >
          <IcChevronLeft className="size-6" />
        </button>
        <button
          type="button"
          aria-label="Next"
          onClick={() => go(1)}
          className="absolute top-1/2 right-6 hidden size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 hover:bg-white/20 md:flex"
        >
          <IcChevronRight className="size-6" />
        </button>
      </div>
    </StatusViewerContext>
  )
}

/** One bar per update. The current one fills and moves on to the next. */
function StatusViewerProgress({
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children">) {
  const { updates, index, duration, held, go } = useStatusViewerContext()
  return (
    <div
      data-slot="status-viewer-progress"
      className={cn("z-10 flex gap-1 px-3 pt-3", className)}
      {...props}
    >
      {updates.map((u, i) => (
        <span
          key={u.id}
          className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35"
        >
          {i < index && <span className="block h-full w-full bg-white" />}
          {i === index && (
            <span
              key={`${u.id}-${index}`}
              onAnimationEnd={() => go(1)}
              className="block h-full w-full origin-left bg-white"
              style={{
                animation: `wa-progress-fill ${duration}ms linear forwards`,
                animationPlayState: held ? "paused" : "running",
              }}
            />
          )}
        </span>
      ))}
    </div>
  )
}

/** Author (`children`), pause, sound and close. */
function StatusViewerHeader({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const {
    update,
    paused,
    setPaused,
    muted: mutedVideo,
    setMuted: setMutedVideo,
    onClose,
  } = useStatusViewerContext()
  return (
    <div
      data-slot="status-viewer-header"
      className={cn("z-10 flex items-center gap-2 px-3 py-3", className)}
      {...props}
    >
      <div className="min-w-0 flex-1">{children}</div>
      <button
        type="button"
        aria-label={paused ? "Play" : "Pause"}
        onClick={() => setPaused((p) => !p)}
        className="flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-white/10"
      >
        {paused ? (
          <IcPlayArrowFilled className="size-5" />
        ) : (
          <IcPauseFilled className="size-5" />
        )}
      </button>
      {update?.type === "video" && (
        <button
          type="button"
          aria-label={mutedVideo ? "Unmute" : "Mute"}
          onClick={() => setMutedVideo((m) => !m)}
          className="flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-white/10"
        >
          {mutedVideo ? (
            <IcVolumeOff className="size-5" />
          ) : (
            <IcVolumeUp className="size-5" />
          )}
        </button>
      )}
      {onClose && (
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-white/10"
        >
          <IcClose className="size-6" />
        </button>
      )}
    </div>
  )
}

/** The update on screen. Hold to pause, tap the sides to move. */
function StatusViewerMedia({
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children">) {
  const { update, muted: mutedVideo, setPaused, go } = useStatusViewerContext()
  return (
    <div
      data-slot="status-viewer-media"
      className={cn(
        "relative flex min-h-0 flex-1 items-center justify-center",
        className
      )}
      {...props}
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
        <video
          key={update.id}
          src={update.src}
          autoPlay
          muted={mutedVideo}
          playsInline
          className="max-h-full max-w-full"
        />
      ) : update?.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={update.id}
          src={update.src}
          alt=""
          className="max-h-full max-w-full object-contain"
        />
      ) : null}
      <button
        type="button"
        aria-label="Previous"
        onClick={() => go(-1)}
        className="absolute inset-y-0 left-0 w-1/3 cursor-pointer"
      />
      <button
        type="button"
        aria-label="Next"
        onClick={() => go(1)}
        className="absolute inset-y-0 right-0 w-1/3 cursor-pointer"
      />
    </div>
  )
}

function StatusViewerCaption({
  className,
  ...props
}: Omit<React.ComponentProps<"p">, "children">) {
  const { update } = useStatusViewerContext()
  if (!update?.caption) return null
  return (
    <p
      data-slot="status-viewer-caption"
      className={cn("z-10 px-6 py-3 text-center text-sm", className)}
      {...props}
    >
      {update.caption}
    </p>
  )
}

/** Reply form. Pass `StatusViewerReplyInput` and your own buttons to change it. */
function StatusViewerReply({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"form">, "onSubmit">) {
  const { reply, setReply, onReply } = useStatusViewerContext()
  return (
    <form
      data-slot="status-viewer-reply"
      className={cn("z-10 flex items-center gap-2 p-3", className)}
      {...props}
      onSubmit={(e) => {
        e.preventDefault()
        if (reply.trim()) {
          onReply?.(reply.trim())
          setReply("")
        }
      }}
    >
      {children ?? (
        <>
          <StatusViewerReplyInput />
          <button
            type="submit"
            aria-label="Send reply"
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground"
          >
            <IcSendFilled className="size-5" />
          </button>
        </>
      )}
    </form>
  )
}

function StatusViewerReplyInput({
  className,
  onChange,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue">) {
  const { reply, setReply } = useStatusViewerContext()
  return (
    <input
      data-slot="status-viewer-reply-input"
      placeholder="Reply…"
      className={cn(
        "h-11 min-w-0 flex-1 rounded-full bg-white/10 px-4 text-sm text-white outline-none placeholder:text-white/60 focus:bg-white/15",
        className
      )}
      {...props}
      value={reply}
      onChange={(e) => {
        onChange?.(e)
        setReply(e.target.value)
      }}
    />
  )
}

export {
  StatusImageRing,
  StatusListItem,
  StatusViewer,
  StatusViewerProgress,
  StatusViewerHeader,
  StatusViewerMedia,
  StatusViewerCaption,
  StatusViewerReply,
  StatusViewerReplyInput,
  useStatusViewerContext,
  useStatusViewer,
}
