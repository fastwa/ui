"use client"

import * as React from "react"
import { ArrowDown, ArrowUp } from "lucide-react"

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
 * Voice note (PTT) content for a MessageBubble, laid out like
 * WAWebPttAudioPlayer: a 336px row with the play button, a 24px waveform
 * you can click to seek (duration under it), and the sender's 55px photo
 * on the right with a mic badge. While playing, a "1×" speed pill takes
 * the photo's place.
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
  bars = 48,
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
  /** Sender photo (an Avatar); it is drawn at 55px. */
  avatar?: React.ReactNode
  /** Turns the progress and mic badge blue once the note was listened to. */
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
  // --audio-progress-played-* (content-read) vs --audio-progress-* (accent).
  const accent = played || playing ? "bg-wa-read" : "bg-primary"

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
      className={cn("relative flex w-[336px] max-w-full items-center p-1.5", className)}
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

      <div className={cn("ms-2 flex min-w-0 flex-1 items-center pb-px", avatar ? "me-[19px]" : "me-2")}>
        {mediaState ? (
          <button
            type="button"
            aria-label={mediaState === "download" ? "Download voice message" : "Upload voice message"}
            onClick={onMediaAction}
            className="me-2 flex size-[34px] shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-wa-bubble-meta text-wa-bubble-meta"
          >
            {mediaState === "download" ? <ArrowDown className="size-5" /> : <ArrowUp className="size-5" />}
          </button>
        ) : (
          <button
            type="button"
            aria-label={variant === "audio" ? (playing ? "Pause audio" : "Play audio") : playing ? "Pause voice message" : "Play voice message"}
            onClick={toggle}
            className="-mt-px me-2 flex size-[34px] shrink-0 cursor-pointer items-center justify-center text-wa-action transition-transform active:scale-90"
          >
            {playing ? <PauseGlyph className="size-6" /> : <PlayGlyph className="size-6" />}
          </button>
        )}

        <div className="relative min-w-0 flex-1">
          <div
            role="slider"
            aria-label={variant === "audio" ? "Audio file" : "Voice note progress slider"}
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(current)}
            aria-valuetext={`${formatTime(current)}/${formatTime(duration)}`}
            tabIndex={0}
            onPointerDown={seek}
            onKeyDown={(e) => {
              if (!audio.current) return
              if (e.key === "ArrowRight") audio.current.currentTime += 5
              if (e.key === "ArrowLeft") audio.current.currentTime -= 5
            }}
            className="relative flex h-6 cursor-pointer items-center justify-between rounded-[2px] outline-none"
          >
            {samples.map((v, i) => (
              <span
                key={i}
                className={cn(
                  "w-[2px] shrink-0 rounded-full",
                  i / samples.length < progress ? accent : "bg-wa-bubble-meta/50"
                )}
                style={{ height: `${Math.max(2, Math.round(v * 24))}px` }}
              />
            ))}
            <span
              className={cn("pointer-events-none absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full", accent)}
              style={{ left: `max(6px, ${progress * 100}%)` }}
            />
          </div>
          <span
            aria-hidden
            className="absolute -bottom-[21px] left-0 text-[11px] leading-[15px] text-wa-bubble-meta tabular-nums"
          >
            {formatTime(current > 0 ? current : duration)}
          </span>
        </div>
      </div>

      {avatar && (
        <div className="relative size-[55px] shrink-0">
          {/* Playback speed takes the photo's place while playing. */}
          <button
            type="button"
            tabIndex={playing ? 0 : -1}
            aria-hidden={!playing}
            aria-label={`Change playback speed, currently ${speed}×`}
            onClick={() => {
              const next = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]
              setSpeed(next)
              if (audio.current) audio.current.playbackRate = next
            }}
            className={cn(
              "absolute inset-0 z-10 flex cursor-pointer items-center justify-center transition-opacity duration-200 ease-in-out",
              playing ? "opacity-100" : "pointer-events-none opacity-0"
            )}
          >
            <span className="min-w-12 -translate-y-0.5 rounded-full bg-black/50 px-[5px] py-0.5 text-center text-[13px] font-medium text-white tabular-nums">
              {speed}×
            </span>
          </button>
          <div
            className={cn(
              "size-full transition-opacity duration-200 ease-in-out [&>[data-slot=avatar]]:!size-full",
              playing && "opacity-0"
            )}
          >
            {avatar}
          </div>
          {variant === "voice" && (
            <span
              className={cn(
                "absolute start-px -bottom-0.5 z-10 flex size-5 items-center justify-center rounded-full bg-wa-bubble-incoming in-data-[direction=outgoing]:bg-wa-bubble-outgoing",
                playing && "opacity-0"
              )}
            >
              <MicGlyph className={cn("size-4", played ? "text-wa-read" : "text-primary")} />
            </span>
          )}
        </div>
      )}

      <span
        className={cn(
          "absolute bottom-1 flex items-center gap-[3px] text-[11px] leading-[15px] text-wa-bubble-meta",
          avatar ? "end-[85px]" : "end-2"
        )}
      >
        {time}
        {meta}
      </span>
    </div>
  )
}

/** ic-play-arrow-filled */
function PlayGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M9.53 18.02a.91.91 0 0 1-1.02.04.95.95 0 0 1-.51-.88V6.82c0-.4.17-.7.51-.88a.91.91 0 0 1 1.02.03l8.15 5.18c.3.2.45.48.45.85s-.15.65-.45.85l-8.15 5.17Z" />
    </svg>
  )
}

/** Pause in the same weight as ic-play-arrow-filled. */
function PauseGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <rect x="6.5" y="5.5" width="3.5" height="13" rx="1.2" />
      <rect x="14" y="5.5" width="3.5" height="13" rx="1.2" />
    </svg>
  )
}

/** ic-keyboard-voice-filled */
function MicGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 14a2.9 2.9 0 0 1-2.13-.88A2.9 2.9 0 0 1 9 11V5c0-.83.3-1.54.88-2.13A2.9 2.9 0 0 1 12 2c.83 0 1.54.3 2.13.88.58.58.87 1.29.87 2.12v6c0 .83-.3 1.54-.88 2.13A2.9 2.9 0 0 1 12 14Zm0 7a.97.97 0 0 1-.71-.29A.97.97 0 0 1 11 20v-2.1a6.86 6.86 0 0 1-5.92-5.82.84.84 0 0 1 .22-.76c.2-.21.47-.32.8-.32.23 0 .44.09.63.26.18.18.3.39.34.64a4.93 4.93 0 0 0 1.7 2.92c.92.79 2 1.18 3.23 1.18s2.3-.4 3.22-1.18a4.93 4.93 0 0 0 1.7-2.92c.05-.25.18-.46.37-.64a1 1 0 0 1 1.41.06c.2.22.28.47.23.75A6.86 6.86 0 0 1 13 17.9V20c0 .28-.1.52-.29.71A.94.94 0 0 1 12 21Z" />
    </svg>
  )
}

export { VoiceMessage, formatTime }
