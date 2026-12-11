"use client"

import * as React from "react"
import { Pause, Play, SendHorizontal, Trash2 } from "lucide-react"

import { cn } from "@/lib/utils"

function formatTime(s: number) {
  const m = Math.floor(s / 60)
  return `${m}:${Math.floor(s % 60).toString().padStart(2, "0")}`
}

/**
 * Recording bar that replaces the composer while a voice note is recorded:
 * discard, blinking red dot + timer, live level bars, pause and send.
 * It is purely presentational: wire `levels`/`seconds` to MediaRecorder.
 */
function AudioRecorder({
  className,
  seconds,
  levels = [],
  paused = false,
  onDiscard,
  onPauseToggle,
  onSend,
  ...props
}: React.ComponentProps<"div"> & {
  seconds: number
  /** Recent input levels 0..1 (newest last). */
  levels?: number[]
  paused?: boolean
  onDiscard?: () => void
  onPauseToggle?: () => void
  onSend?: () => void
}) {
  const bars = levels.slice(-48)

  return (
    <div
      data-slot="audio-recorder"
      className={cn("flex shrink-0 items-center justify-end gap-3 px-4 pt-1 pb-3", className)}
      {...props}
    >
      <div className="flex h-[52px] min-w-0 flex-1 items-center gap-3 rounded-[26px] bg-wa-composer px-2 shadow-wa-bubble">
        <button
          type="button"
          aria-label="Discard"
          onClick={onDiscard}
          className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-wa-highlight hover:text-wa-negative-emphasized"
        >
          <Trash2 className="size-5" />
        </button>
        <span className="flex shrink-0 items-center gap-2 text-sm text-foreground tabular-nums">
          <span
            className={cn(
              "size-2.5 rounded-full bg-destructive",
              !paused && "animate-pulse"
            )}
          />
          {formatTime(seconds)}
        </span>
        <div className="flex h-6 min-w-0 flex-1 items-center justify-end gap-[2px] overflow-hidden">
          {bars.map((v, i) => (
            <span
              key={i}
              className="w-[3px] shrink-0 rounded-full bg-wa-bubble-meta/60"
              style={{ height: `${Math.max(12, Math.round(v * 100))}%` }}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label={paused ? "Resume recording" : "Pause recording"}
          onClick={onPauseToggle}
          className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-destructive hover:bg-wa-highlight"
        >
          {paused ? <Play className="size-5 fill-current" /> : <Pause className="size-5 fill-current" />}
        </button>
      </div>
      <button
        type="button"
        aria-label="Send voice message"
        onClick={onSend}
        className="flex size-[52px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-wa-bubble transition-transform active:scale-95"
      >
        <SendHorizontal className="size-6" />
      </button>
    </div>
  )
}

export { AudioRecorder }
