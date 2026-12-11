"use client"

import * as React from "react"
import { ArrowDown, ArrowUp, Mic, Pause, Play } from "lucide-react"

import { cn } from "@/lib/utils"

const SPEEDS = [1, 1.5, 2] as const

function formatTime(s: number) {
  if (!Number.isFinite(s) || s < 0) s = 0
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${m}:${sec.toString().padStart(2, "0")}`
}

/** Stable pseudo-waveform when no samples are given. */
function fakeWaveform(seed: string, bars: number) {
  let h = 0
  for (const c of seed) h = (h * 33 + c.charCodeAt(0)) >>> 0
  return Array.from({ length: bars }, (_, i) => {
    h = (h * 1103515245 + 12345) >>> 0
    const base = 0.25 + ((h >>> 16) % 1000) / 1000 * 0.75
    return Math.max(0.12, base * (0.6 + 0.4 * Math.sin(i / 3)))
  })
}

/**
 * Voice note (PTT) content for a MessageBubble: play/pause, a waveform you
 * can click to seek, duration/progress, playback speed and the sender
 * avatar with a mic badge.
 */
function VoiceMessage({
  className,
  src,
  duration: durationProp,
  waveform,
  avatar,
  played = false,
  time,
  meta,
  bars = 40,
  variant = "voice",
  mediaState,
  onMediaAction,
  ...props
}: React.ComponentProps<"div"> & {
  /** "audio" for forwarded audio files (WAWebPttAudioPlayer). */
  variant?: "voice" | "audio"
  /** File not on this device yet / not uploaded yet (WAWebPttAudioMediaState). */
  mediaState?: "download" | "upload"
  onMediaAction?: () => void
  src?: string
  /** Seconds, shown before metadata loads. */
  duration?: number
  /** Normalised 0..1 samples. */
  waveform?: number[]
  avatar?: React.ReactNode
  /** Turns the mic badge blue once the receiver listened. */
  played?: boolean
  time?: React.ReactNode
  meta?: React.ReactNode
  bars?: number
}) {
  const audio = React.useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = React.useState(false)
  const [current, setCurrent] = React.useState(0)
  const [duration, setDuration] = React.useState(durationProp ?? 0)
  const [speed, setSpeed] = React.useState<(typeof SPEEDS)[number]>(1)
  const samples = React.useMemo(
    () => waveform ?? fakeWaveform(src ?? String(durationProp), bars),
    [waveform, src, durationProp, bars]
  )
  const progress = duration ? current / duration : 0

  const toggle = () => {
    const a = audio.current
    if (!a) {
      setPlaying((p) => !p)
      return
    }
    if (a.paused) void a.play()
    else a.pause()
  }

  const seek = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
    if (audio.current && duration) audio.current.currentTime = ratio * duration
    setCurrent(ratio * duration)
  }

  return (
    <div
      data-slot="voice-message"
      className={cn("flex w-[min(336px,100%)] items-center gap-2 px-2 pt-2 pb-1", className)}
      {...props}
    >
      {src && (
        <audio
          ref={audio}
          src={src}
          preload="metadata"
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setPlaying(false)
            setCurrent(0)
          }}
        />
      )}

      {playing ? (
        <button
          type="button"
          onClick={() => {
            const next = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]
            setSpeed(next)
            if (audio.current) audio.current.playbackRate = next
          }}
          className="order-first flex h-7 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-wa-bubble-meta/40 text-xs font-semibold text-white tabular-nums"
        >
          {speed}×
        </button>
      ) : avatar ? (
        <div className="relative order-first shrink-0 in-data-[direction=outgoing]:order-last">
          {avatar}
          <Mic
            className={cn(
              "absolute -right-1 -bottom-0.5 size-[18px] rounded-full stroke-[2.5]",
              played ? "text-wa-read" : "text-wa-action-emphasized"
            )}
          />
        </div>
      ) : null}

      {mediaState ? (
        <button
          type="button"
          aria-label={mediaState === "download" ? "Download voice message" : "Upload voice message"}
          onClick={onMediaAction}
          className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-wa-bubble-meta text-wa-bubble-meta"
        >
          {mediaState === "download" ? <ArrowDown className="size-5" /> : <ArrowUp className="size-5" />}
        </button>
      ) : (
      <button
        type="button"
        aria-label={variant === "audio" ? (playing ? "Pause audio" : "Play audio") : playing ? "Pause voice message" : "Play voice message"}
        onClick={toggle}
        className="flex size-9 shrink-0 cursor-pointer items-center justify-center text-wa-bubble-meta transition-transform active:scale-90"
      >
        {playing ? (
          <Pause className="size-7 fill-current stroke-0" />
        ) : (
          <Play className="size-7 fill-current stroke-0" />
        )}
      </button>
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div
          role="slider"
          aria-label={variant === "audio" ? "Audio file" : "Voice note progress slider"}
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(current)}
          tabIndex={0}
          onPointerDown={seek}
          onKeyDown={(e) => {
            if (!audio.current) return
            if (e.key === "ArrowRight") audio.current.currentTime += 5
            if (e.key === "ArrowLeft") audio.current.currentTime -= 5
          }}
          className="relative flex h-7 cursor-pointer items-center gap-[2px] outline-none"
        >
          {samples.map((v, i) => {
            const filled = i / samples.length < progress
            return (
              <span
                key={i}
                className={cn(
                  "w-[3px] flex-1 rounded-full transition-colors",
                  filled
                    ? played || playing
                      ? "bg-wa-read"
                      : "bg-wa-action-emphasized"
                    : "bg-wa-bubble-meta/40"
                )}
                style={{ height: `${Math.round(v * 100)}%` }}
              />
            )
          })}
          <span
            className={cn(
              "pointer-events-none absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full",
              played || playing ? "bg-wa-read" : "bg-wa-action-emphasized"
            )}
            style={{ left: `${progress * 100}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[11px] leading-[15px] text-wa-bubble-meta tabular-nums">
          <span>{formatTime(current > 0 ? current : duration)}</span>
          <span className="flex items-center gap-[3px]">
            {time}
            {meta}
          </span>
        </div>
      </div>
    </div>
  )
}

export { VoiceMessage, formatTime }
