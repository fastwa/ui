"use client"

import * as React from "react"
import { MicOff, MonitorUp, VideoOff } from "lucide-react"
import { IcCall } from "@/registry/fastwa/icons/ic-call"
import { IcCallEndFilled } from "@/registry/fastwa/icons/ic-call-end-filled"
import { IcLink } from "@/registry/fastwa/icons/ic-link"
import { IcLock } from "@/registry/fastwa/icons/ic-lock"
import { IcMic } from "@/registry/fastwa/icons/ic-mic"
import { IcMoreVert } from "@/registry/fastwa/icons/ic-more-vert"
import { IcPersonAdd } from "@/registry/fastwa/icons/ic-person-add"
import { IcPhoneCallMadeFilled } from "@/registry/fastwa/icons/ic-phone-call-made-filled"
import { IcPhoneCallbackFilled } from "@/registry/fastwa/icons/ic-phone-callback-filled"
import { IcVideocam } from "@/registry/fastwa/icons/ic-videocam"
import { IcVolumeUp } from "@/registry/fastwa/icons/ic-volume-up"

import { cn } from "@/lib/utils"
import { FacePile } from "@/registry/fastwa/ui/avatar"

export type CallDirection = "incoming" | "outgoing" | "missed"
export type CallType = "voice" | "video"

/** Phone glyph with direction arrow: muted for incoming/outgoing, red for missed. */
function CallLogIcon({
  direction,
  className,
  ...props
}: React.ComponentProps<"svg"> & {
  direction: CallDirection
}) {
  const Icon =
    direction === "outgoing"
      ? IcPhoneCallMadeFilled
      : direction === "missed"
        ? IcPhoneCallbackFilled
        : IcPhoneCallbackFilled
  return (
    <Icon
      aria-label={direction}
      className={cn(
        "size-3.5 shrink-0 stroke-[2.25]",
        direction === "missed" ? "text-destructive" : "text-muted-foreground",
        className
      )}
      data-slot="call-log-icon"
      {...props}
    />
  )
}

/**
 * Calls tab row (76px): avatar,
 * name, direction icon + "Incoming" / "Outgoing (4)" / "Missed (2)" (red),
 * timestamp on the right. The call button shows on
 * hover when `onCall` is given.
 */
function CallLogEntryCell({
  className,
  avatar,
  name,
  direction,
  type = "voice",
  time,
  count,
  silenced = false,
  description,
  onCall,
  ...props
}: React.ComponentProps<"div"> & {
  avatar: React.ReactNode
  name: React.ReactNode
  direction: CallDirection
  type?: CallType
  time: React.ReactNode
  /** "(3)" grouped call count. */
  count?: number
  /** Missed because "Silence unknown callers" is on. */
  silenced?: boolean
  /** Replaces the direction icon + call label (e.g. a contact's About in the new-call list). */
  description?: React.ReactNode
  onCall?: () => void
}) {
  const verb =
    direction === "missed"
      ? "Missed"
      : direction === "outgoing"
        ? "Outgoing"
        : "Incoming"
  const label =
    silenced && direction === "missed"
      ? "Missed (silenced)"
      : count != null && count > 1
        ? `${verb} (${count})`
        : verb
  return (
    <div
      role="listitem"
      data-slot="call-log-entry-cell"
      className={cn(
        "group/call mx-3 flex min-h-[76px] items-center gap-3 rounded-xl px-3 py-2 transition-colors hover:bg-wa-highlight active:opacity-60",
        className
      )}
      {...props}
    >
      <div className="shrink-0">{avatar}</div>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="flex items-baseline gap-2">
          <span className="min-w-0 flex-1 truncate text-base leading-[21px]">
            {name}
          </span>
          <span className="shrink-0 text-xs text-muted-foreground">{time}</span>
        </div>
        <div
          className={cn(
            "flex items-center gap-1 text-sm text-muted-foreground",
            description == null && direction === "missed" && "text-destructive"
          )}
        >
          {description == null && <CallLogIcon direction={direction} />}
          <span className="min-w-0 flex-1 truncate">
            {description ?? label}
          </span>
          {onCall && (
            <button
              type="button"
              aria-label={type === "video" ? "Video call" : "Voice call"}
              onClick={(e) => {
                e.stopPropagation()
                onCall()
              }}
              className="-my-1 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-wa-action opacity-0 transition-opacity group-hover/call:opacity-100 hover:bg-wa-badge-muted-dot focus-visible:opacity-100"
            >
              {type === "video" ? (
                <IcVideocam className="size-5" />
              ) : (
                <IcCall className="size-5" />
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

/**
 * Calls tab right-hand empty state: a card with illustration, title and description, `ActionTile variant="circle"`
 * children below it and the end-to-end encryption footer.
 */
function VoipCallsTabEmptyState({
  className,
  illustration,
  title = "Voice and video calling",
  description = "Share your screen, react with emoji and more, with up to 32 people.",
  children,
  /** End-to-end encryption notice. */
  footer = "Your personal calls are end-to-end encrypted",
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  illustration?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  footer?: React.ReactNode
}) {
  return (
    <div
      data-slot="voip-calls-tab-empty-state"
      className={cn(
        "relative flex min-h-0 flex-1 flex-col items-center justify-center gap-8 bg-wa-surface-emphasized p-8 pb-20 text-center",
        className
      )}
      {...props}
    >
      <div
        data-slot="calls-empty-state-card"
        className="flex w-full max-w-[352px] flex-col items-center rounded-3xl bg-background p-6 dark:bg-secondary"
      >
        {illustration === undefined ? <CallsIllustration /> : illustration}
        {title && <h2 className="mt-4 text-[22px] leading-7">{title}</h2>}
        {description && (
          <p className="mt-1.5 text-sm text-balance text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      <div
        data-slot="calls-empty-state-actions"
        className="flex flex-wrap justify-center gap-2"
      >
        {children}
      </div>
      {footer && (
        <p className="absolute inset-x-0 bottom-8 flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
          <IcLock className="size-3.5" />
          {footer}
        </p>
      )}
    </div>
  )
}

/**
 * Laptop with a call card (wds-ill-laptop-calling): the Calls tab
 * empty-state illustration, 132x88 with the web client's fixed colours.
 */
function CallsIllustration({
  className,
  ...props
}: React.ComponentProps<"svg">) {
  const clip = React.useId()
  return (
    <svg
      viewBox="0 0 132 88"
      fill="none"
      aria-hidden="true"
      data-slot="calls-illustration"
      className={cn("h-[88px] w-[132px]", className)}
      {...props}
    >
      <g
        stroke="#111b21"
        strokeLinejoin="round"
        strokeWidth="1.5"
        clipPath={`url(#${clip})`}
      >
        <path
          fill="#e6ffda"
          d="M109.06 82.84h-91.2c-3.6 0-6.5-2.76-6.5-6.16v-58.9c0-3.4 2.9-6.17 6.5-6.17h91.2c3.6 0 6.5 2.76 6.5 6.16v58.86c0 3.4-2.9 6.21-6.5 6.21Z"
        />
        <path
          fill="#e6ffda"
          d="M1.5 77.52c0 4.44 3.6 8.04 8.04 8.04h107.95c4.44 0 8.04-3.6 8.04-8.04z"
        />
        <path d="M77.51 77.52c0 2.05-1.88 4.42-3.8 4.42H54.34c-2.9 0-4.78-1.94-4.78-4.42" />
        <path
          fill="#fcf5eb"
          strokeLinecap="round"
          d="M55.2 2.45h70.19a6.1 6.1 0 0 1 6.11 6.1v54.34a5.76 5.76 0 0 1-5.74 5.74H55.2z"
        />
        <path
          fill="#25d366"
          strokeLinecap="round"
          d="M59.67 38.78v29.84H31.73a5.75 5.75 0 0 1-5.74-5.74V8.18a5.75 5.75 0 0 1 5.74-5.73h27.94z"
        />
        <path
          strokeLinecap="round"
          d="M33.88 33.02H53.6m-19.72-7.79H53.6M33.88 40.72H53.6M31.9 7.05l3.4 3.39m-3.4-.14 3.25-3.25"
        />
        <path
          fill="#25d366"
          strokeLinecap="round"
          d="M88.52 32.6c-.94-1.89 3.34-4.13 3.6-5.16l-.02-.02c.06-.22 0-.45-.07-.67a15 15 0 0 0-3.22-5.79c-.37-.4-.79-.81-1.32-.97-.35-.1-.73-.07-1.08-.02-3.05.48-5.16 3.35-5.54 6.29s.64 5.9 1.86 8.65c2.64 5.9 6.59 11.65 12.52 14.68 2.11 1.09 4.55 1.8 6.86 1.34 1.56-.31 3.13-1.43 3.05-2.95a4.5 4.5 0 0 0-.83-2l-2.64-4.2c-.45-.7-.98-1.46-1.82-1.63-1.74-.34-2.92 2.19-4.68 1.96-.7-.1-6.1-8.22-6.67-9.5"
        />
      </g>
      <defs>
        <clipPath id={clip}>
          <path fill="#fff" d="M0 0h132v88H0z" />
        </clipPath>
      </defs>
    </svg>
  )
}

/**
 * Compact ongoing-call bar: dark theme,
 * spinner while connecting, Body1 title and a small destructive button
 * (32px tall, 64px min width).
 */
function VoipCompactCallingPanel({
  className,
  title,
  connecting = false,
  onEnd,
  endLabel = "End",
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  connecting?: boolean
  onEnd?: () => void
  endLabel?: string
}) {
  return (
    <div
      data-slot="voip-compact-calling-panel"
      className={cn(
        "dark flex w-full items-center gap-3 overflow-hidden bg-background px-4 py-2.5 text-foreground select-none",
        className
      )}
      {...props}
    >
      {connecting && (
        <svg
          viewBox="0 0 50 50"
          className="size-5 animate-[wa-spinner-rotate_2s_linear_infinite] text-primary"
          aria-hidden
        >
          <circle
            cx="25"
            cy="25"
            r="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            className="animate-[wa-spinner-dash_1.5s_ease-in-out_infinite]"
          />
        </svg>
      )}
      <span className="min-w-0 flex-1 truncate text-base">{title}</span>
      <button
        type="button"
        onClick={onEnd}
        className="h-8 min-w-16 cursor-pointer rounded-full bg-destructive px-4 text-sm font-medium text-white transition-[filter] hover:brightness-110"
      >
        {endLabel}
      </button>
    </div>
  )
}

/**
 * Call-link preview: video/voice link
 * icon, the link URL, and the "Hosted by" row with the host's avatar.
 * The note under it is the popup's privacy copy.
 */
function CallLinkCard({
  className,
  url,
  type = "video",
  host,
  hostAvatar,
  note = "Anyone who follows the link can see this name and picture.",
  ...props
}: React.ComponentProps<"div"> & {
  url: string
  type?: CallType
  host: React.ReactNode
  hostAvatar?: React.ReactNode
  note?: React.ReactNode
}) {
  return (
    <div
      data-slot="call-link-card"
      className={cn("flex flex-col gap-4", className)}
      {...props}
    >
      <div className="flex items-center gap-3">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-wa-accent-deemphasized text-wa-accent-emphasized">
          {type === "video" ? (
            <IcVideocam className="size-6" />
          ) : (
            <IcCall className="size-6" />
          )}
        </span>
        <span className="min-w-0 flex-1 truncate text-sm text-wa-link">
          {url}
        </span>
      </div>
      <div className="flex items-center gap-3">
        {hostAvatar}
        <span className="flex min-w-0 flex-col">
          <span className="text-xs text-muted-foreground">Hosted by</span>
          <span className="truncate text-base">{host}</span>
        </span>
      </div>
      {note && <p className="text-xs text-muted-foreground">{note}</p>}
    </div>
  )
}

/**
 * Call info panel body: an 18px-radius card bordered with lines-divider that summarises the call
 * ("Outgoing video call at 10:12"), then the participants with their state
 * ("Didn't join", "Called you") and per-person call buttons.
 */
function CallLogEntryDetails({
  className,
  header,
  direction,
  type = "voice",
  time,
  participants,
  dataUsage,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** E.g. "1.2 MB". */
  dataUsage?: string
  /** Avatar + name block shown above the card. */
  header?: React.ReactNode
  direction: CallDirection
  type?: CallType
  time?: React.ReactNode
  participants?: {
    id: string
    avatar: React.ReactNode
    name: React.ReactNode
    state?: "joined" | "missed" | "caller"
    onCall?: (type: CallType) => void
  }[]
}) {
  const verb =
    direction === "missed"
      ? "Missed"
      : direction === "outgoing"
        ? "Outgoing"
        : "Incoming"
  return (
    <div
      data-slot="call-log-entry-details"
      className={cn("flex flex-col gap-4", className)}
      {...props}
    >
      {header}
      <div className="box-border w-full rounded-[18px] border border-border p-4">
        <div className="flex items-center gap-3">
          <CallLogIcon direction={direction} className="size-5" />
          <span
            className={cn(
              "text-base",
              direction === "missed" && "text-destructive"
            )}
          >
            {verb} {type === "video" ? "video" : "voice"} call
            {time != null && (
              <span className="text-muted-foreground"> at {time}</span>
            )}
          </span>
        </div>
        {dataUsage && (
          <p className="mt-2 pl-8 text-sm text-muted-foreground">
            {dataUsage} of data used during this call
          </p>
        )}
        {children}
      </div>
      {participants && participants.length > 0 && (
        <div className="flex w-full flex-col overflow-hidden">
          <span className="px-1 pt-2 pb-1 text-sm text-muted-foreground">
            {participants.length} participants
          </span>
          {participants.map((p) => (
            <div key={p.id} className="flex items-center gap-3 px-1 py-2">
              <span className="size-10 shrink-0 [&>*]:!size-full">
                {p.avatar}
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-base leading-5">{p.name}</span>
                {p.state && p.state !== "joined" && (
                  <span className="truncate text-[13px] leading-[18px] text-muted-foreground">
                    {p.state === "missed" ? "Didn't join" : "Called you"}
                  </span>
                )}
              </span>
              {p.onCall && (
                <span className="flex gap-1">
                  <button
                    type="button"
                    aria-label="Voice call"
                    onClick={() => p.onCall!("voice")}
                    className="flex size-9 cursor-pointer items-center justify-center rounded-full text-wa-action hover:bg-wa-highlight"
                  >
                    <IcCall className="size-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Video call"
                    onClick={() => p.onCall!("video")}
                    className="flex size-9 cursor-pointer items-center justify-center rounded-full text-wa-action hover:bg-wa-highlight"
                  >
                    <IcVideocam className="size-5" />
                  </button>
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/** Call-link entry ("Create call link" / shared links). */
function CallLinkItem({
  className,
  title = "Create call link",
  description = "Share a link for your call",
  ...props
}: React.ComponentProps<"button"> & {
  title?: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <button
      type="button"
      data-slot="call-link-item"
      className={cn(
        "mx-3 flex h-[72px] w-[calc(100%-1.5rem)] cursor-pointer items-center gap-3 rounded-xl px-3 text-left transition-colors hover:bg-wa-highlight",
        className
      )}
      {...props}
    >
      <span className="flex size-[49px] shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <IcLink className="size-6 -rotate-45" />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-base leading-[21px]">{title}</span>
        <span className="truncate text-sm text-muted-foreground">
          {description}
        </span>
      </span>
    </button>
  )
}

/**
 * Dark call surface (always dark regardless of theme), used for the call
 * window / popout.
 */
function CallScreen({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="call-screen"
      className={cn(
        "dark relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-background text-foreground",
        className
      )}
      {...props}
    />
  )
}

function CallHeader({
  className,
  title,
  status,
  encrypted = true,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  status?: React.ReactNode
  encrypted?: boolean
}) {
  return (
    <div
      data-slot="call-header"
      className={cn("z-10 flex shrink-0 items-start gap-3 p-4", className)}
      {...props}
    >
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-base font-medium">{title}</span>
        {status && (
          <span className="text-sm text-white/60 tabular-nums">{status}</span>
        )}
        {encrypted && (
          <span className="mt-0.5 flex items-center gap-1 text-xs text-white/50">
            <svg
              viewBox="0 0 12 12"
              className="size-3"
              fill="currentColor"
              aria-hidden
            >
              <path d="M6 1a2.75 2.75 0 0 0-2.75 2.75V5H3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-.25V3.75A2.75 2.75 0 0 0 6 1Zm1.5 4h-3V3.75a1.5 1.5 0 0 1 3 0V5Z" />
            </svg>
            End-to-end encrypted
          </span>
        )}
      </div>
      {children}
    </div>
  )
}

/** Responsive grid of participants. */
function CallGrid({ className, ...props }: React.ComponentProps<"div">) {
  const count = React.Children.count(props.children)
  const cols = count <= 1 ? 1 : count <= 4 ? 2 : count <= 9 ? 3 : 4
  return (
    <div
      data-slot="call-grid"
      className={cn("grid min-h-0 flex-1 gap-2 px-4", className)}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      {...props}
    />
  )
}

/**
 * Participant tile: video when available, otherwise avatar on a tinted
 * surface. Speaking adds an accent ring; muted shows a mic-off badge.
 */
function ParticipantTile({
  className,
  name,
  avatar,
  video,
  muted = false,
  speaking = false,
  status,
  self = false,
  ...props
}: React.ComponentProps<"div"> & {
  name: React.ReactNode
  avatar?: React.ReactNode
  /** <video> element or any media node. */
  video?: React.ReactNode
  muted?: boolean
  speaking?: boolean
  /** "Ringing…", "Connecting…" */
  status?: React.ReactNode
  self?: boolean
}) {
  return (
    <div
      data-slot="participant-tile"
      data-speaking={speaking || undefined}
      className={cn(
        "relative flex min-h-[140px] items-center justify-center overflow-hidden rounded-2xl bg-wa-nav-bar ring-0 ring-primary transition-shadow duration-200 data-[speaking]:ring-[3px]",
        "[&_video]:absolute [&_video]:inset-0 [&_video]:size-full [&_video]:object-cover",
        self && "[&_video]:-scale-x-100",
        className
      )}
      {...props}
    >
      {video ?? (
        <div className="relative flex flex-col items-center gap-3">
          <div className="relative">
            {speaking && (
              <span className="absolute inset-0 animate-[wa-pulse-ring_1.6s_ease-out_infinite] rounded-full bg-primary/40" />
            )}
            <div className="relative">{avatar}</div>
          </div>
          {status && <span className="text-sm text-white/60">{status}</span>}
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 bg-linear-to-t from-black/50 to-transparent px-3 pt-6 pb-2 text-sm">
        {muted && <MicOff className="size-4 shrink-0" />}
        <span className="truncate">{name}</span>
      </div>
    </div>
  )
}

/** Small draggable-looking self view in a 1:1 video call. */
function SelfView({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="self-view"
      className={cn(
        "absolute right-4 bottom-24 z-10 aspect-[3/4] w-[18%] min-w-[120px] overflow-hidden rounded-xl bg-secondary shadow-wa-floating [&_video]:size-full [&_video]:-scale-x-100 [&_video]:object-cover",
        className
      )}
      {...props}
    />
  )
}

function CallControls({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="toolbar"
      aria-label="Call controls"
      data-slot="call-controls"
      className={cn(
        "z-10 mx-auto my-4 flex w-fit shrink-0 items-center gap-3 rounded-full bg-secondary p-2.5",
        className
      )}
      {...props}
    />
  )
}

/** Round toggle. `active` = feature off state shown as white chip (WA style). */
function CallControlButton({
  className,
  label,
  active = false,
  variant = "default",
  ...props
}: React.ComponentProps<"button"> & {
  label: string
  active?: boolean
  variant?: "default" | "end" | "accept"
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={variant === "default" ? active : undefined}
      title={label}
      data-slot="call-control-button"
      className={cn(
        "flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full transition-[background-color,transform] duration-150 outline-none active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white [&_svg]:size-6",
        variant === "default" &&
          (active
            ? "bg-white text-[#0a0a0a] hover:bg-white/90"
            : "bg-white/10 text-white hover:bg-white/20"),
        variant === "end" &&
          "w-16 bg-[#ea0038] text-white hover:bg-[#ea0038]/90",
        variant === "accept" &&
          "bg-primary text-primary-foreground hover:bg-primary/90",
        className
      )}
      {...props}
    />
  )
}

/** Ready-made control set wired to booleans. */
function DefaultCallControls({
  muted,
  cameraOff,
  sharing,
  onToggleMute,
  onToggleCamera,
  onToggleShare,
  onAddParticipant,
  onMore,
  onEnd,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  muted: boolean
  cameraOff: boolean
  sharing?: boolean
  onToggleMute: () => void
  onToggleCamera: () => void
  onToggleShare?: () => void
  onAddParticipant?: () => void
  onMore?: () => void
  onEnd: () => void
}) {
  return (
    <CallControls data-slot="default-call-controls" {...props}>
      {onMore && (
        <CallControlButton label="More" onClick={onMore}>
          <IcMoreVert />
        </CallControlButton>
      )}
      <CallControlButton
        label={cameraOff ? "Turn camera on" : "Turn camera off"}
        active={cameraOff}
        onClick={onToggleCamera}
      >
        {cameraOff ? <VideoOff /> : <IcVideocam />}
      </CallControlButton>
      <CallControlButton
        label={muted ? "Unmute" : "Mute"}
        active={muted}
        onClick={onToggleMute}
      >
        {muted ? <MicOff /> : <IcMic />}
      </CallControlButton>
      {onToggleShare && (
        <CallControlButton
          label="Share screen"
          active={sharing}
          onClick={onToggleShare}
        >
          <MonitorUp />
        </CallControlButton>
      )}
      {onAddParticipant && (
        <CallControlButton label="Add participant" onClick={onAddParticipant}>
          <IcPersonAdd />
        </CallControlButton>
      )}
      <CallControlButton label="End call" variant="end" onClick={onEnd}>
        <IcCallEndFilled />
      </CallControlButton>
    </CallControls>
  )
}

/**
 * Incoming call card (top-right toast style): pulsing avatar, caller,
 * "Voice call", decline / accept.
 */
function IncomingCall({
  className,
  avatar,
  name,
  type = "voice",
  subtitle,
  onAccept,
  onDecline,
  ...props
}: React.ComponentProps<"div"> & {
  avatar: React.ReactNode
  name: React.ReactNode
  type?: CallType
  subtitle?: React.ReactNode
  onAccept?: () => void
  onDecline?: () => void
}) {
  return (
    <div
      role="alertdialog"
      aria-label="Incoming call"
      data-slot="incoming-call"
      className={cn(
        "flex w-[360px] max-w-full items-center gap-3 rounded-2xl bg-popover p-3 text-popover-foreground shadow-wa-dialog",
        "duration-300 ease-wa-emphasized animate-in fade-in-0 slide-in-from-top-4",
        className
      )}
      {...props}
    >
      <div className="relative shrink-0">
        <span className="absolute inset-0 animate-[wa-pulse-ring_1.6s_ease-out_infinite] rounded-full bg-primary/40" />
        <div className="relative">{avatar}</div>
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-base font-medium">{name}</div>
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          {type === "video" ? (
            <IcVideocam className="size-4" />
          ) : (
            <IcVolumeUp className="size-4" />
          )}
          {subtitle ?? (type === "video" ? "Video call" : "Voice call")}
        </div>
      </div>
      <button
        type="button"
        aria-label="Decline"
        onClick={onDecline}
        className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-destructive text-white transition-transform active:scale-95"
      >
        <IcCallEndFilled className="size-5" />
      </button>
      <button
        type="button"
        aria-label="Accept"
        onClick={onAccept}
        className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform active:scale-95"
      >
        {type === "video" ? (
          <IcVideocam className="size-5" />
        ) : (
          <IcCall className="size-5" />
        )}
      </button>
    </div>
  )
}

/** Call event bubble inside a chat ("Missed voice call", "Video call 12 min"). */
function MessageNotificationCallLog({
  className,
  direction,
  type = "voice",
  title,
  detail,
  time,
  joined,
  onCallBack,
  actionLabel = "Call back",
  group,
  unanswered,
  ...props
}: React.ComponentProps<"div"> & {
  /** Group call log: "Missed group call". */
  group?: boolean
  /** Outgoing call nobody picked up: "No answer". */
  unanswered?: boolean
  direction: CallDirection
  type?: CallType
  title?: React.ReactNode
  detail?: React.ReactNode
  time?: React.ReactNode
  /** Group call bubble: "{time} • {n} joined". */
  joined?: number
  onCallBack?: () => void
  /** Button label; one-on-one bubbles use "Call {name}". */
  actionLabel?: React.ReactNode
}) {
  const defaultTitle =
    direction === "missed"
      ? group
        ? "Missed group call"
        : `Missed ${type} call`
      : `${type === "video" ? "Video" : "Voice"} call`
  return (
    <div
      data-slot="message-notification-call-log"
      className={cn("flex w-[280px] max-w-full flex-col", className)}
      {...props}
    >
      <div className="relative flex items-center gap-3 px-3 pt-2.5 pb-3">
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-full",
            direction === "missed"
              ? "bg-wa-negative-deemphasized text-destructive"
              : "bg-wa-bubble-overlay text-wa-bubble-meta"
          )}
        >
          {type === "video" ? (
            <IcVideocam className="size-5" />
          ) : (
            <IcCall className="size-5" />
          )}
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-medium">
            {title ?? defaultTitle}
          </div>
          <div className="flex items-center gap-1 text-xs text-wa-bubble-meta">
            {detail ??
              (joined != null
                ? `${time ?? ""} \u2022 ${joined} joined`
                : direction === "missed"
                  ? "Click to call back"
                  : unanswered
                    ? "No answer"
                    : null)}
          </div>
        </div>
        {time && joined == null && (
          <span className="absolute end-[7px] bottom-[3px] text-[11px] leading-[15px] text-wa-bubble-meta">
            {time}
          </span>
        )}
      </div>
      {onCallBack && (
        <button
          type="button"
          onClick={onCallBack}
          className="h-10 cursor-pointer border-t border-black/10 text-sm font-medium text-wa-action-emphasized dark:border-white/10"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}

/**
 * Round call-link thumbnail: phone or
 * camera glyph centred on surface-default.
 */
function CallLinkPreviewThumbnail({
  className,
  type = "voice",
  ...props
}: React.ComponentProps<"span"> & { type?: CallType }) {
  return (
    <span
      data-slot="call-link-preview-thumbnail"
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-background text-foreground",
        className
      )}
      {...props}
    >
      {type === "video" ? (
        <IcVideocam className="size-1/2" />
      ) : (
        <IcCall className="size-1/2" />
      )}
    </span>
  )
}

/**
 * Ongoing call row at the top of the calls list:
 * "Ongoing voice call" with Join, Join here when the call is on another of
 * your devices, or Return while you
 * are in it.
 */
function CallLogJoinOngoingCell({
  className,
  avatar,
  name,
  type = "voice",
  state = "join",
  onAction,
  participants,
  ...props
}: React.ComponentProps<"div"> & {
  avatar: React.ReactNode
  name: React.ReactNode
  /** Avatars of people in the call, shown as a FacePile before the button. */
  participants?: React.ReactNode[]
  type?: CallType
  state?: "join" | "join-here" | "return"
  onAction?: () => void
}) {
  return (
    <div
      data-slot="call-log-join-ongoing-cell"
      className={cn(
        "mx-3 flex h-[72px] items-center gap-3 rounded-xl px-3",
        className
      )}
      {...props}
    >
      <span className="size-[49px] shrink-0 [&>*]:!size-full">{avatar}</span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-base leading-[21px]">{name}</span>
        <span className="flex items-center gap-1 truncate text-sm text-primary">
          {type === "video" ? (
            <IcVideocam className="size-4" />
          ) : (
            <IcCall className="size-4" />
          )}
          {type === "video" ? "Ongoing video call" : "Ongoing voice call"}
        </span>
      </span>
      {participants && participants.length > 0 && (
        <FacePile size={24}>{participants}</FacePile>
      )}
      <button
        type="button"
        onClick={onAction}
        className={cn(
          "inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 text-sm font-medium",
          state === "return"
            ? "bg-wa-accent-deemphasized text-wa-accent-emphasized"
            : "bg-primary text-primary-foreground hover:bg-primary/90"
        )}
      >
        {state !== "return" &&
          (type === "video" ? (
            <IcVideocam className="size-4" />
          ) : (
            <IcCall className="size-4" />
          ))}
        {state === "return"
          ? "Return"
          : state === "join-here"
            ? "Join here"
            : "Join"}
      </button>
    </div>
  )
}

export {
  CallLinkPreviewThumbnail,
  CallLogJoinOngoingCell,
  CallLogEntryDetails,
  CallLinkCard,
  VoipCallsTabEmptyState,
  CallsIllustration,
  VoipCompactCallingPanel,
  CallLogIcon,
  CallLogEntryCell,
  CallLinkItem,
  CallScreen,
  CallHeader,
  CallGrid,
  ParticipantTile,
  SelfView,
  CallControls,
  CallControlButton,
  DefaultCallControls,
  IncomingCall,
  MessageNotificationCallLog,
}
