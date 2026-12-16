"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { IcDelete } from "@/registry/fastwa/icons/ic-delete"
import { IcMicFilled } from "@/registry/fastwa/icons/ic-mic-filled"
import { IcPauseFilled } from "@/registry/fastwa/icons/ic-pause-filled"
import { IcPlayArrowFilled } from "@/registry/fastwa/icons/ic-play-arrow-filled"
import { IcSendFilled } from "@/registry/fastwa/icons/ic-send-filled"
import { IcViewOnce } from "@/registry/fastwa/icons/ic-view-once"
import { IcViewOnceFilled } from "@/registry/fastwa/icons/ic-view-once-filled"
import { Waveform } from "@/registry/fastwa/ui/voice-message"

function formatTime(s: number) {
  const m = Math.floor(s / 60)
  return `${m}:${Math.floor(s % 60)
    .toString()
    .padStart(2, "0")}`
}

/**
 * Recording bar that replaces the composer while a voice note is recorded.
 * The controls sit at the end of the pill, at most
 * 417px wide:
 *
 * - recording: discard, red dot + timer, live level dots, pause, view once, send;
 * - paused: discard, play preview, draft waveform + timer, resume (mic),
 *   view once, send.
 *
 * It is purely presentational: wire `levels`/`seconds` to MediaRecorder and
 * the preview to an <audio> of the draft.
 */
function AudioComposer({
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
  /** Send as view once. */
  viewOnce?: boolean
  onDiscard?: () => void
  onPauseToggle?: () => void
  onPreviewToggle?: () => void
  onViewOnceChange?: (viewOnce: boolean) => void
  onSend?: () => void
}) {
  return (
    <div
      data-slot="audio-composer"
      className={cn("flex shrink-0 px-4 pt-1 pb-3", className)}
      {...props}
    >
      <div className="flex h-[52px] min-w-0 flex-1 items-center justify-end rounded-[26px] bg-wa-composer px-1.5 shadow-wa-bubble">
        <div className="flex w-full max-w-[417px] min-w-0 items-center">
          <RecorderButton label="Cancel" onClick={onDiscard}>
            <IcDelete />
          </RecorderButton>

          {paused ? (
            <div className="ms-[9px] me-2 flex min-w-0 flex-1 basis-0 items-center rounded-full ps-[19px] pe-[11px]">
              <RecorderButton
                label={previewing ? "Pause" : "Play"}
                onClick={onPreviewToggle}
              >
                {previewing ? <IcPauseFilled /> : <IcPlayArrowFilled />}
              </RecorderButton>
              <DraftWaveform levels={levels} progress={progress} />
              <span
                role="timer"
                className="min-w-[2.25em] text-lg text-foreground tabular-nums"
              >
                {formatTime(seconds)}
              </span>
            </div>
          ) : (
            <>
              <span
                role="timer"
                className="ms-2 flex shrink-0 items-center gap-3 text-lg text-foreground tabular-nums"
              >
                <span
                  className="size-2.5 animate-pulse rounded-full bg-wa-negative-emphasized"
                  aria-hidden
                />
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
            {paused ? <IcMicFilled /> : <IcPauseFilled />}
          </RecorderButton>
          <RecorderButton
            label={viewOnce ? "Turn off view once" : "Turn on view once"}
            aria-pressed={viewOnce}
            onClick={() => onViewOnceChange?.(!viewOnce)}
            className="ms-2"
          >
            {viewOnce ? <IcViewOnceFilled /> : <IcViewOnce />}
          </RecorderButton>
          <RecorderButton
            label="Send"
            onClick={onSend}
            className="ms-2 bg-primary text-primary-foreground transition-transform hover:bg-primary active:scale-95"
          >
            <IcSendFilled />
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

const draftColors =
  "[--wave:var(--wa-disabled)] [--wave-played:var(--muted-foreground)] [--wave-thumb:var(--primary)]"

/** Recording: one bar per input level, newest on the right. */
function LiveLevels({ levels }: { levels: number[] }) {
  return (
    <Waveform
      aria-hidden
      live
      samples={levels}
      height={28}
      className={cn("mx-3", draftColors)}
    />
  )
}

/** Paused: the draft's waveform (90×28) with a green thumb. */
function DraftWaveform({
  levels,
  progress,
}: {
  levels: number[]
  progress: number
}) {
  return (
    <Waveform
      role="slider"
      aria-label="Voice note progress slider"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      tabIndex={0}
      samples={levels}
      progress={progress}
      width={90}
      height={28}
      className={cn("ms-2.5 me-[5px] w-[90px] flex-none", draftColors)}
    />
  )
}

export { AudioComposer }
