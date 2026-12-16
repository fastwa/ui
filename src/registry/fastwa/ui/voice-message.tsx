"use client"

import * as React from "react"
import { IcDownload } from "@/registry/fastwa/icons/ic-download"
import { IcHeadphonesFilled } from "@/registry/fastwa/icons/ic-headphones-filled"
import { IcKeyboardVoiceFilled } from "@/registry/fastwa/icons/ic-keyboard-voice-filled"
import { IcPauseFilled } from "@/registry/fastwa/icons/ic-pause-filled"
import { IcPlayArrowFilled } from "@/registry/fastwa/icons/ic-play-arrow-filled"
import { IcUpload } from "@/registry/fastwa/icons/ic-upload"

import { cn } from "@/lib/utils"

const SPEEDS = [1, 1.5, 2] as const

function formatTime(s: number) {
  if (!Number.isFinite(s) || s < 0) s = 0
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${m}:${sec.toString().padStart(2, "0")}`
}

/** Stable speech-like samples (words and pauses) for when none are given. */
function fakeWaveform(seed: string, count: number) {
  let h = 7
  for (const c of seed) h = (h * 33 + c.charCodeAt(0)) >>> 0
  const random = () => {
    h = (Math.imul(h, 1103515245) + 12345) >>> 0
    return (h >>> 16) / 65536
  }
  const out: number[] = []
  while (out.length < count) {
    const word = 3 + Math.floor(random() * 7)
    const loud = 0.45 + random() * 0.55
    for (let i = 0; i < word; i++)
      out.push(
        loud *
          Math.sin((Math.PI * (i + 0.8)) / (word + 0.6)) *
          (0.6 + random() * 0.4)
      )
    for (let i = Math.floor(random() * 3); i > 0; i--) out.push(random() * 0.06)
  }
  return out.slice(0, count)
}

/** Averages samples down, or interpolates them up, to `size` bars. */
function scaleWaveform(samples: number[], size: number): number[] {
  if (size <= 0 || !samples.length) return new Array(Math.max(0, size)).fill(0)
  if (size > samples.length)
    return Array.from({ length: size }, (_, i) => {
      const at = size === 1 ? 0 : (i * (samples.length - 1)) / (size - 1)
      const from = samples[Math.floor(at)]
      return from + (samples[Math.ceil(at)] - from) * (at % 1)
    })
  return Array.from({ length: size }, (_, i) => {
    const from = Math.floor((i * samples.length) / size)
    const to = Math.max(from + 1, Math.floor(((i + 1) * samples.length) / size))
    let sum = 0
    for (let n = from; n < to; n++) sum += samples[n]
    return sum / (to - from)
  })
}

const BAR = 2.5
const PITCH = BAR + 1.8
const THUMB = 6
const easeInOut = (x: number) =>
  x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2

/**
 * Waveform with 2.5px round bars every
 * 4.3px, as many as fit, a dot for silence, and a 12px thumb. Colours come from
 * three variables: `--wave` (ahead), `--wave-played` and `--wave-thumb`. `live`
 * follows a recording: newest sample on the right, bars growing in at the edges.
 */
function Waveform({
  className,
  samples,
  progress = 0,
  live = false,
  width: initialWidth = 190,
  height = 24,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** 0 to 1 each. */
  samples: number[]
  /** 0 to 1. */
  progress?: number
  live?: boolean
  /** Used until the element is measured. */
  width?: number
  height?: number
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  // eslint-disable-next-line no-restricted-syntax -- measured width, it decides how many bars are drawn
  const [width, setWidth] = React.useState(initialWidth)
  const clip = React.useId()
  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width) setWidth(entry.contentRect.width)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const fit = Math.max(0, Math.floor((width - 2 * THUMB) / PITCH))
  const bars = React.useMemo(
    () =>
      live
        ? samples.slice(-Math.ceil(width / PITCH))
        : scaleWaveform(samples, fit),
    [live, samples, fit, width]
  )
  const inset = (width - PITCH * (fit - 1)) / 2
  const start = live ? width - bars.length * PITCH : inset - BAR / 2
  const at = Math.min(1, Math.max(0, progress))
  const thumb = inset + at * (width - 2 * inset)

  const shapes = bars.map((v, i) => {
    const x = start + i * PITCH
    const grow = live
      ? easeInOut(
          Math.min(
            1,
            Math.max(0, x < width - x - BAR ? x / 7 : (width - x - BAR) / 14)
          )
        )
      : 1
    const h = grow * (BAR + Math.min(1, Math.max(0, v)) * (height - BAR))
    return (
      h > 0 && (
        <rect
          key={i}
          x={x}
          y={(height - h) / 2}
          width={BAR}
          height={h}
          rx={Math.min(BAR, h) / 2}
        />
      )
    )
  })
  return (
    <div
      ref={ref}
      data-slot="waveform"
      dir="ltr"
      className={cn("relative min-w-0 flex-1", className)}
      style={{ height }}
      {...props}
    >
      <svg
        aria-hidden
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="absolute inset-0 overflow-visible"
      >
        <g fill={live ? "var(--wave-played)" : "var(--wave)"}>{shapes}</g>
        {!live && (
          <>
            {/* The bar under the thumb is filled up to its middle. */}
            <clipPath id={clip}>
              <rect width={at > 0 ? thumb : 0} height={height} />
            </clipPath>
            <g fill="var(--wave-played)" clipPath={`url(#${clip})`}>
              {shapes}
            </g>
            <circle
              cx={thumb}
              cy={height / 2}
              r={THUMB}
              fill="var(--wave-thumb)"
            />
          </>
        )}
      </svg>
    </div>
  )
}

/** Wave colours by direction; outgoing bubbles are read from the parent. */
const waveColors = cn(
  "[--wave:#ced0d1] [--wave-played:#858a8d] dark:[--wave:#636b70] dark:[--wave-played:#a6abad]",
  "in-data-[direction=outgoing]:[--wave:#b0ceae] in-data-[direction=outgoing]:[--wave-played:#728977] dark:in-data-[direction=outgoing]:[--wave:#4d8d81] dark:in-data-[direction=outgoing]:[--wave-played:#99beb7]"
)
const thumbColors = {
  listened: "[--wave-thumb:#4fc3f7] dark:[--wave-thumb:#53bdeb]",
  fresh:
    "[--wave-thumb:#09d261] in-data-[direction=outgoing]:[--wave-thumb:#6f8171] dark:in-data-[direction=outgoing]:[--wave-thumb:#d1d7db]",
}

/** Plain 3px track with a 13px thumb, for audio files without samples. */
function AudioTrack({
  progress,
  listened,
}: {
  progress: number
  listened: boolean
}) {
  const at = `${Math.min(1, Math.max(0, progress)) * 100}%`
  return (
    <div
      dir="ltr"
      className={cn(
        "relative flex-1 [--track:#e7e8e9] dark:[--track:#343f46] in-data-[direction=outgoing]:[--track:#c5e6c1] dark:in-data-[direction=outgoing]:[--track:#176b5b]",
        listened
          ? "[--fill:#30b0e8] dark:[--fill:#49a1c8]"
          : "[--fill:#4ada80] dark:[--fill:#63cb77] in-data-[direction=outgoing]:[--fill:#8da78f] dark:in-data-[direction=outgoing]:[--fill:#599389]"
      )}
    >
      <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-(--track)" />
      <span
        className="absolute top-1/2 left-0 h-[3px] -translate-y-1/2 bg-(--fill)"
        style={{ width: at }}
      />
      <span className="absolute inset-x-[6.5px] top-1/2">
        <span
          className="absolute size-[13px] -translate-1/2 rounded-full bg-(--fill)"
          style={{ left: at }}
        />
      </span>
    </div>
  )
}

/**
 * Playback of one voice note: position, speed and the clock. Call it once per
 * VoiceMessage, in the component that renders it. `duration`, in seconds, is
 * shown until the file's own is known.
 */
function useVoicePlayer({
  duration: initialDuration = 0,
}: { duration?: number } = {}) {
  const audioRef = React.useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = React.useState(false)
  const [current, setCurrent] = React.useState(0)
  const [duration, setDuration] = React.useState(initialDuration)
  const [speed, setSpeed] = React.useState<(typeof SPEEDS)[number]>(1)

  // Every frame, since `timeupdate` only fires about four times a second.
  React.useEffect(() => {
    if (!playing) return
    let frame = 0
    let last = performance.now()
    const tick = (now: number) => {
      const a = audioRef.current
      const passed = ((now - last) / 1000) * speed
      last = now
      if (a) setCurrent(a.currentTime)
      else
        setCurrent((c) => {
          if (c + passed < duration) return c + passed
          setPlaying(false)
          return 0
        })
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing, speed, duration])

  return {
    audioRef,
    playing,
    setPlaying,
    current,
    setCurrent,
    duration,
    setDuration,
    speed,
    cycleSpeed: () => {
      const next = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]
      setSpeed(next)
      if (audioRef.current) audioRef.current.playbackRate = next
    },
    toggle: () => {
      const a = audioRef.current
      if (!a) setPlaying((p) => !p)
      else if (a.paused) void a.play()
      else a.pause()
    },
    seekTo: (seconds: number) => {
      const to = Math.min(duration, Math.max(0, seconds))
      if (audioRef.current) audioRef.current.currentTime = to
      setCurrent(to)
    },
  }
}

/**
 * Voice note (PTT) content for a MessageBubble, laid out like
 * A 336px row with the play button, a 24px waveform
 * you can click or drag to seek (duration under it), and the sender's 55px
 * photo with a mic badge, on the right of incoming notes and on the left of
 * outgoing ones. While playing, a "1.0×" speed pill takes the photo's place.
 * Without `src` the clock still runs, which is enough for a preview.
 */
function VoiceMessage({
  className,
  state: player,
  src,
  waveform,
  avatar,
  played = false,
  time,
  meta,
  variant = "voice",
  mediaState,
  onMediaAction,
  ...props
}: React.ComponentProps<"div"> & {
  /** From `useVoicePlayer({ duration })`. */
  state: ReturnType<typeof useVoicePlayer>
  /** "audio" for forwarded audio files. */
  variant?: "voice" | "audio"
  /** File not on this device yet / not uploaded yet. */
  mediaState?: "download" | "upload"
  onMediaAction?: () => void
  src?: string
  /** Normalised 0..1 samples. */
  waveform?: number[]
  /** Sender photo (an Avatar); it is drawn at 55px. */
  avatar?: React.ReactNode
  /** Turns the progress and mic badge blue once the note was listened to. */
  played?: boolean
  time?: React.ReactNode
  meta?: React.ReactNode
}) {
  const {
    audioRef,
    playing,
    setPlaying,
    current,
    setCurrent,
    duration,
    setDuration,
    speed,
    cycleSpeed,
    toggle,
    seekTo,
  } = player
  const samples = React.useMemo(
    () => waveform ?? fakeWaveform(src ?? String(Math.round(duration)), 64),
    [waveform, src, duration]
  )
  const progress = duration ? current / duration : 0
  const listened = played
  const Badge = variant === "voice" ? IcKeyboardVoiceFilled : IcHeadphonesFilled

  const seek = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    seekTo(
      ((e.clientX - rect.left - THUMB) / (rect.width - 2 * THUMB)) * duration
    )
  }

  return (
    <div
      data-slot="voice-message"
      className={cn(
        "relative flex w-[336px] max-w-full items-center p-1.5 in-data-[direction=outgoing]:flex-row-reverse",
        className
      )}
      {...props}
    >
      {src && (
        <audio
          ref={audioRef}
          src={src}
          preload="metadata"
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setPlaying(false)
            setCurrent(0)
          }}
        />
      )}

      <div
        className={cn(
          "ms-2 flex min-w-0 flex-1 items-center pb-[5px]",
          avatar
            ? "me-[19px] in-data-[direction=outgoing]:ms-[11px] in-data-[direction=outgoing]:me-2"
            : "me-2"
        )}
      >
        {mediaState ? (
          <button
            type="button"
            aria-label={
              mediaState === "download"
                ? "Download voice message"
                : "Upload voice message"
            }
            onClick={onMediaAction}
            className="me-3 flex size-[34px] shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-wa-bubble-meta text-wa-bubble-meta"
          >
            {mediaState === "download" ? (
              <IcDownload className="size-5" />
            ) : (
              <IcUpload className="size-5" />
            )}
          </button>
        ) : (
          <button
            type="button"
            aria-label={
              variant === "audio"
                ? playing
                  ? "Pause audio"
                  : "Play audio"
                : playing
                  ? "Pause voice message"
                  : "Play voice message"
            }
            onClick={toggle}
            className="-mt-px me-3 flex size-[34px] shrink-0 cursor-pointer items-center justify-center text-wa-action transition-transform active:scale-90"
          >
            {playing ? (
              <IcPauseFilled className="size-6" />
            ) : (
              <IcPlayArrowFilled className="size-6" />
            )}
          </button>
        )}

        <div className="relative min-w-0 flex-1">
          <div
            role="slider"
            aria-label={
              variant === "audio" ? "Audio file" : "Voice note progress slider"
            }
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(current)}
            aria-valuetext={`${formatTime(current)}/${formatTime(duration)}`}
            tabIndex={0}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId)
              seek(e)
            }}
            onPointerMove={(e) =>
              e.currentTarget.hasPointerCapture(e.pointerId) && seek(e)
            }
            onKeyDown={(e) => {
              const step = {
                ArrowRight: 1,
                ArrowUp: 1,
                ArrowLeft: -1,
                ArrowDown: -1,
                PageUp: 10,
                PageDown: -10,
              }[e.key]
              if (!step) return
              e.preventDefault()
              seekTo(current + step)
            }}
            className="flex h-6 cursor-pointer touch-none rounded-[2px] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {variant === "audio" && !waveform ? (
              <AudioTrack progress={progress} listened={listened} />
            ) : (
              <Waveform
                samples={samples}
                progress={progress}
                className={cn(
                  waveColors,
                  listened ? thumbColors.listened : thumbColors.fresh
                )}
              />
            )}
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
        <div className="relative me-1 size-[55px] shrink-0 in-data-[direction=outgoing]:ms-1 in-data-[direction=outgoing]:me-0">
          {/* Playback speed takes the photo's place while playing. */}
          <button
            type="button"
            tabIndex={playing ? 0 : -1}
            aria-hidden={!playing}
            aria-label={`Change playback speed, currently ${speed}×`}
            onClick={cycleSpeed}
            className={cn(
              "absolute inset-0 z-10 flex cursor-pointer items-center justify-center transition-opacity duration-200 ease-in-out",
              playing ? "opacity-100" : "pointer-events-none opacity-0"
            )}
          >
            <span className="min-w-12 -translate-y-0.5 rounded-full bg-black/50 px-[5px] py-0.5 text-center text-[13px] font-medium text-white tabular-nums">
              {speed.toFixed(1)}×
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
          <span
            className={cn(
              "absolute start-px -bottom-0.5 z-10 flex size-5 items-center justify-center rounded-full bg-wa-bubble-incoming in-data-[direction=outgoing]:start-auto in-data-[direction=outgoing]:end-px in-data-[direction=outgoing]:bg-wa-bubble-outgoing",
              playing && "opacity-0"
            )}
          >
            <Badge
              aria-hidden
              className={cn(
                "size-4",
                listened
                  ? "text-[#29afdf] dark:text-[#43abcd]"
                  : "text-[#09d261] in-data-[direction=outgoing]:text-wa-bubble-meta"
              )}
            />
          </span>
        </div>
      )}

      <span
        className={cn(
          "absolute bottom-1 flex items-center gap-[3px] text-[11px] leading-[15px] text-wa-bubble-meta",
          avatar
            ? "end-[85px] in-data-[direction=outgoing]:end-[7px]"
            : "end-[7px]"
        )}
      >
        {time}
        {meta}
      </span>
    </div>
  )
}

export { VoiceMessage, useVoicePlayer, Waveform, formatTime }
