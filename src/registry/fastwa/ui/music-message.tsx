"use client"

import * as React from "react"
import { IcMusicNote } from "@/registry/fastwa/icons/ic-music-note"
import { IcPauseFilled } from "@/registry/fastwa/icons/ic-pause-filled"
import { IcPlayArrowFilled } from "@/registry/fastwa/icons/ic-play-arrow-filled"

import { cn } from "@/lib/utils"
import { Spinner } from "@/registry/fastwa/ui/spinner"

type MusicStatus = "idle" | "loading" | "playing"

/**
 * Shared song: a 160px sleeve whose record slides out
 * 40px and spins while the clip plays.
 */
function MusicMessage({
  className,
  title,
  artist,
  cover,
  explicit = false,
  unavailable = false,
  status = "idle",
  onToggle,
  onDetails,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title" | "onToggle"> & {
  title: string
  artist?: string
  cover?: string
  explicit?: boolean
  /** Not licensed in the viewer's country. */
  unavailable?: boolean
  status?: MusicStatus
  onToggle: () => void
  /** Opens the song info. */
  onDetails?: () => void
}) {
  const out = status === "playing" && !unavailable
  const name = artist ? `${title} by ${artist}` : title
  return (
    <div
      data-slot="music-message"
      data-state={status}
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    >
      <div className="relative h-40 w-[200px]">
        <div
          aria-hidden
          className={cn(
            "absolute start-0 top-0 size-40 transition-transform duration-300 ease-out motion-reduce:transition-none",
            out && "translate-x-10 rtl:-translate-x-10"
          )}
        >
          <div
            className={cn(
              "flex size-full items-center justify-center rounded-full bg-[repeating-radial-gradient(circle,#0a0a0a_0_2px,#242626_3px_4px)]",
              out &&
                "animate-spin [animation-duration:4s] motion-reduce:animate-none"
            )}
          >
            <span
              className="size-14 rounded-full bg-cover bg-center ring-4 ring-[#0a0a0a]"
              style={
                cover
                  ? { backgroundImage: `url("${cover}")` }
                  : { background: "#5b6368" }
              }
            />
          </div>
        </div>
        <button
          type="button"
          disabled={unavailable}
          onClick={onToggle}
          aria-label={
            unavailable
              ? "Music unavailable"
              : `${status === "playing" ? "Pause" : "Play"} ${name}`
          }
          className={cn(
            "absolute start-0 top-0 flex size-40 cursor-pointer items-center justify-center overflow-hidden rounded-[4px] bg-cover bg-center text-white outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-default",
            (unavailable || !cover) && "bg-[#5b6368]"
          )}
          style={
            cover && !unavailable
              ? {
                  backgroundImage: `linear-gradient(rgba(10,10,10,.3),rgba(10,10,10,.3)), url("${cover}")`,
                }
              : undefined
          }
        >
          {unavailable ? (
            <IcMusicNote className="size-10" />
          ) : status === "loading" ? (
            <Spinner size={36} className="text-white" />
          ) : status === "playing" ? (
            <IcPauseFilled className="size-10" />
          ) : (
            <IcPlayArrowFilled className="size-10" />
          )}
        </button>
      </div>
      <div className="flex min-w-0 max-w-[200px] flex-col gap-0.5">
        <div className="flex items-center gap-1">
          {onDetails ? (
            <button
              type="button"
              onClick={onDetails}
              aria-label={`Song info: ${name}${explicit ? ", explicit" : ""}`}
              className="min-w-0 cursor-pointer truncate text-sm font-medium outline-none hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              {title}
            </button>
          ) : (
            <span className="min-w-0 truncate text-sm font-medium">
              {title}
            </span>
          )}
          {explicit && (
            <span
              role="img"
              aria-label="Explicit"
              className="flex size-3.5 shrink-0 items-center justify-center rounded-[2px] bg-foreground text-[9px] leading-none font-bold text-wa-bubble-incoming"
            >
              E
            </span>
          )}
        </div>
        {(artist || unavailable) && (
          <div className="truncate text-xs text-muted-foreground">
            {unavailable
              ? "This song isn't available in your country."
              : artist}
          </div>
        )}
      </div>
      {children}
    </div>
  )
}

type LyricLine = { time: number; text: string }

/** Three visible lines; the one being sung stays in the middle. Click to seek. */
function MusicLyricsPanel({
  className,
  lines,
  position,
  onSeek,
  state = "ready",
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  lines: LyricLine[]
  /** Seconds into the clip. */
  position: number
  onSeek?: (time: number) => void
  state?: "ready" | "loading" | "error"
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const active = lines.findLastIndex((l) => l.time <= position)
  React.useEffect(() => {
    const root = ref.current
    const el = root?.querySelector<HTMLElement>("[data-active]")
    if (root && el)
      root.scrollTop = el.offsetTop - (root.clientHeight - el.offsetHeight) / 2
  }, [active])
  if (state !== "ready" || lines.length === 0)
    return (
      <div
        role="status"
        className={cn(
          "flex h-[108px] items-center justify-center text-sm text-muted-foreground",
          className
        )}
        {...props}
      >
        {state === "loading" ? (
          <Spinner aria-label="Loading lyrics" />
        ) : state === "error" ? (
          "Couldn't load lyrics"
        ) : (
          "Lyrics unavailable"
        )}
      </div>
    )
  return (
    <div
      ref={ref}
      role="group"
      aria-label="Lyrics"
      data-slot="music-lyrics-panel"
      className={cn(
        "relative h-[108px] overflow-y-auto scroll-smooth py-10 [scrollbar-width:none] motion-reduce:scroll-auto",
        className
      )}
      {...props}
    >
      {lines.map((l, i) => (
        <button
          key={l.time}
          type="button"
          data-active={i === active ? "" : undefined}
          aria-current={i === active || undefined}
          onClick={() => onSeek?.(l.time)}
          className="block min-h-7 w-full cursor-pointer truncate text-start text-sm leading-7 text-muted-foreground outline-none transition-colors focus-visible:text-foreground focus-visible:underline data-[active]:font-semibold data-[active]:text-foreground"
        >
          {l.text}
        </button>
      ))}
    </div>
  )
}

export { MusicMessage, MusicLyricsPanel, type LyricLine, type MusicStatus }
