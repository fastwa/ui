"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

function formatTime(s: number) {
  const m = Math.floor(s / 60)
  return `${m}:${Math.floor(s % 60).toString().padStart(2, "0")}`
}

/**
 * Recording bar that replaces the composer while a voice note is recorded
 * (WAWebPttRecorder). The controls sit at the end of the pill, at most
 * 417px wide:
 *
 * - recording: discard, red dot + timer, live level dots, pause, view once, send;
 * - paused: discard, play preview, draft waveform + timer, resume (mic),
 *   view once, send.
 *
 * It is purely presentational: wire `levels`/`seconds` to MediaRecorder and
 * the preview to an <audio> of the draft.
 */
function AudioRecorder({
  className,
  seconds,
  levels = [],
  paused = false,
  previewing = false,
  progress = 0,
  viewOnce = false,
  onDiscard,
  onPauseToggle,
  onPreviewToggle,
  onViewOnceChange,
  onSend,
  ...props
}: React.ComponentProps<"div"> & {
  seconds: number
  /** Recent input levels 0..1 (newest last). */
  levels?: number[]
  paused?: boolean
  /** Paused only: the draft is playing. */
  previewing?: boolean
  /** Paused only: preview position, 0..1. */
  progress?: number
  /** Send as view once (wds-ic-view-once). */
  viewOnce?: boolean
  onDiscard?: () => void
  onPauseToggle?: () => void
  onPreviewToggle?: () => void
  onViewOnceChange?: (viewOnce: boolean) => void
  onSend?: () => void
}) {
  return (
    <div
      data-slot="audio-recorder"
      className={cn("flex shrink-0 px-4 pt-1 pb-3", className)}
      {...props}
    >
      <div className="flex h-[52px] min-w-0 flex-1 items-center justify-end rounded-[26px] bg-wa-composer px-1.5 shadow-wa-bubble">
        <div className="flex w-full max-w-[417px] min-w-0 items-center">
          <RecorderButton label="Cancel" onClick={onDiscard}>
            <DeleteGlyph />
          </RecorderButton>

          {paused ? (
            <div className="ms-[9px] me-2 flex min-w-0 flex-1 basis-0 items-center rounded-full ps-[19px] pe-[11px]">
              <RecorderButton label={previewing ? "Pause" : "Play"} onClick={onPreviewToggle}>
                {previewing ? <PauseGlyph /> : <PlayGlyph />}
              </RecorderButton>
              <DraftWaveform levels={levels} progress={progress} />
              <span role="timer" className="min-w-[2.25em] text-lg text-foreground tabular-nums">
                {formatTime(seconds)}
              </span>
            </div>
          ) : (
            <>
              <span role="timer" className="ms-2 flex shrink-0 items-center gap-3 text-lg text-foreground tabular-nums">
                <span className="size-2.5 animate-pulse rounded-full bg-wa-negative-emphasized" aria-hidden />
                {formatTime(seconds)}
              </span>
              <LiveLevels levels={levels} />
            </>
          )}

          <RecorderButton
            label={paused ? "Resume recording" : "Pause recording"}
            onClick={onPauseToggle}
            className="text-wa-negative-emphasized"
          >
            {paused ? <MicGlyph /> : <PauseGlyph />}
          </RecorderButton>
          <RecorderButton
            label={viewOnce ? "Turn off view once" : "Turn on view once"}
            aria-pressed={viewOnce}
            onClick={() => onViewOnceChange?.(!viewOnce)}
            className="ms-2"
          >
            {viewOnce ? <ViewOnceFilledGlyph /> : <ViewOnceGlyph />}
          </RecorderButton>
          <RecorderButton
            label="Send"
            onClick={onSend}
            className="ms-2 bg-primary text-primary-foreground transition-transform hover:bg-primary active:scale-95"
          >
            <SendGlyph />
          </RecorderButton>
        </div>
      </div>
    </div>
  )
}

function RecorderButton({
  className,
  label,
  ...props
}: React.ComponentProps<"button"> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-wa-action transition-colors hover:bg-wa-highlight [&_svg]:size-6",
        className
      )}
      {...props}
    />
  )
}

/** Recording: input levels as dots that grow into bars, newest on the right. */
function LiveLevels({ levels }: { levels: number[] }) {
  const bars = levels.slice(-30)
  return (
    <div aria-hidden className="mx-3 flex h-7 min-w-0 flex-1 items-center justify-end gap-[2px] overflow-hidden">
      {bars.map((v, i) => (
        <span
          key={i}
          className="w-[2px] shrink-0 rounded-full bg-wa-bubble-meta"
          style={{ height: `${Math.max(2, Math.round(v * 24))}px` }}
        />
      ))}
    </div>
  )
}

/** Paused: the draft's waveform (90×28) with a green thumb. */
function DraftWaveform({ levels, progress }: { levels: number[]; progress: number }) {
  const n = 22
  const step = levels.length / n
  const bars = Array.from({ length: n }, (_, i) => levels[Math.floor(i * step)] ?? 0)
  return (
    <div
      role="slider"
      aria-label="Voice note progress slider"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      tabIndex={0}
      className="relative ms-2.5 me-[5px] flex h-7 w-[90px] shrink-0 items-center justify-between rounded-[2px]"
    >
      {bars.map((v, i) => (
        <span
          key={i}
          className={cn("w-[2px] rounded-full", i / n < progress ? "bg-primary" : "bg-wa-bubble-meta")}
          style={{ height: `${Math.max(2, Math.round(v * 20))}px` }}
        />
      ))}
      <span
        className="pointer-events-none absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
        style={{ left: `max(6px, ${progress * 100}%)` }}
      />
    </div>
  )
}

/** ic-delete */
function DeleteGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M7 21c-.55 0-1.02-.2-1.41-.59-.4-.39-.59-.86-.59-1.41V6a.97.97 0 0 1-.71-.29A.97.97 0 0 1 4 5c0-.28.1-.52.29-.71.19-.2.43-.29.71-.29h4c0-.28.1-.52.29-.71.19-.2.43-.29.71-.29h4c.28 0 .52.1.71.29.2.19.29.43.29.71h4c.28 0 .52.1.71.29.2.19.29.43.29.71 0 .28-.1.52-.29.71A.94.94 0 0 1 19 6v13c0 .55-.2 1.02-.59 1.41-.39.4-.86.59-1.41.59H7ZM17 6H7v13h10V6Zm-7 11c.28 0 .52-.1.71-.29.2-.19.29-.43.29-.71V9c0-.28-.1-.52-.29-.71A.97.97 0 0 0 10 8c-.28 0-.52.1-.71.29A.94.94 0 0 0 9 9v7c0 .28.1.52.29.71.19.2.43.29.71.29Zm4 0c.28 0 .52-.1.71-.29.2-.19.29-.43.29-.71V9c0-.28-.1-.52-.29-.71A.97.97 0 0 0 14 8c-.28 0-.52.1-.71.29A.94.94 0 0 0 13 9v7c0 .28.1.52.29.71.19.2.43.29.71.29Z" />
    </svg>
  )
}

/** ic-play-arrow-filled */
function PlayGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M9.53 18.02a.91.91 0 0 1-1.02.04.95.95 0 0 1-.51-.88V6.82c0-.4.17-.7.51-.88a.91.91 0 0 1 1.02.03l8.15 5.18c.3.2.45.48.45.85s-.15.65-.45.85l-8.15 5.17Z" />
    </svg>
  )
}

/** Pause, drawn to match the filled set (two rounded bars). */
function PauseGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <rect x="7" y="5.5" width="3" height="13" rx="1.5" />
      <rect x="14" y="5.5" width="3" height="13" rx="1.5" />
    </svg>
  )
}

/** ic-keyboard-voice-filled */
function MicGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 14a2.9 2.9 0 0 1-2.13-.88A2.9 2.9 0 0 1 9 11V5c0-.83.3-1.54.88-2.13A2.9 2.9 0 0 1 12 2c.83 0 1.54.3 2.13.88.58.58.87 1.29.87 2.12v6c0 .83-.3 1.54-.88 2.13A2.9 2.9 0 0 1 12 14Zm0 7a.97.97 0 0 1-.71-.29A.97.97 0 0 1 11 20v-2.1a6.86 6.86 0 0 1-5.92-5.82.84.84 0 0 1 .22-.76c.2-.21.47-.32.8-.32.23 0 .44.09.63.26.18.18.3.39.34.64a4.93 4.93 0 0 0 1.7 2.92c.92.79 2 1.18 3.23 1.18s2.3-.4 3.22-1.18a4.93 4.93 0 0 0 1.7-2.92c.05-.25.18-.46.37-.64a1 1 0 0 1 1.41.06c.2.22.28.47.23.75A6.86 6.86 0 0 1 13 17.9V20c0 .28-.1.52-.29.71A.94.94 0 0 1 12 21Z" />
    </svg>
  )
}

/** wds-ic-view-once-filled (view once on). */
function ViewOnceFilledGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm-.94 6.25a.91.91 0 0 0-.94.94.91.91 0 0 0 .94.94H12v4.68a.91.91 0 0 0 .94.94.91.91 0 0 0 .94-.94V9.2a.91.91 0 0 0-.94-.94h-1.88Z"
      />
    </svg>
  )
}

/**
 * View once off: the same "1" inside a ring broken into dashes over its
 * first quarter, as in the captures (wds-ic-view-once was not in them).
 */
function ViewOnceGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 3a9 9 0 1 1-9 9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M3.3 9.6a9 9 0 0 1 1-2.2M5.6 5.6a9 9 0 0 1 2-1.4M9.6 3.3a9 9 0 0 1 .6-.15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        fill="currentColor"
        d="M11.06 8.25a.91.91 0 0 0-.94.94.91.91 0 0 0 .94.94H12v4.68a.91.91 0 0 0 .94.94.91.91 0 0 0 .94-.94V9.2a.91.91 0 0 0-.94-.94h-1.88Z"
      />
    </svg>
  )
}

/** ic-send-filled */
function SendGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.4 19.43a.99.99 0 0 1-.95-.1.93.93 0 0 1-.45-.83V14l8-2-8-2V5.5c0-.37.15-.65.45-.84a1 1 0 0 1 .95-.09l15.4 6.5c.42.19.63.5.63.93 0 .43-.21.74-.63.93l-15.4 6.5Z" />
    </svg>
  )
}

export { AudioRecorder }
