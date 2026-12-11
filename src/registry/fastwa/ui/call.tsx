"use client"

import * as React from "react"
import {
  ArrowDownLeft,
  ArrowUpRight,
  Delete,
  Link2,
  Lock,
  Mic,
  MicOff,
  MonitorUp,
  MoreVertical,
  Phone,
  PhoneOff,
  UserPlus,
  Video,
  VideoOff,
  Volume2,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { FacePile } from "@/registry/fastwa/ui/avatar"

/* -------------------------------------------------------------------------- */
/*                                  Call log                                  */
/* -------------------------------------------------------------------------- */

export type CallDirection = "incoming" | "outgoing" | "missed"
export type CallType = "voice" | "video"

/** Arrow glyph: green for incoming/outgoing, red for missed. */
function CallDirectionIcon({
  direction,
  className,
}: {
  direction: CallDirection
  className?: string
}) {
  const Icon = direction === "outgoing" ? ArrowUpRight : ArrowDownLeft
  return (
    <Icon
      aria-label={direction}
      className={cn(
        "size-4 shrink-0 stroke-[2.5]",
        // WAWebCallLogIcon: --WDS-secondary-negative / --WDS-accent
        direction === "missed" ? "text-destructive" : "text-primary",
        className
      )}
    />
  )
}

/**
 * Calls tab row (WAWebCallLogEntryCell → WAWebChatCell, 72px): avatar,
 * name (red when missed), direction icon + "Voice call" / "Video call" /
 * "Missed (silenced)", timestamp on the right. The call button shows on
 * hover when `onCall` is given.
 */
function CallLogItem({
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
  const label = silenced && direction === "missed" ? "Missed (silenced)" : type === "video" ? "Video call" : "Voice call"
  return (
    <div
      role="listitem"
      data-slot="call-log-item"
      className={cn(
        "group/call mx-3 flex min-h-[72px] items-center gap-3 rounded-xl px-3 py-2 transition-colors hover:bg-wa-highlight active:opacity-60",
        className
      )}
      {...props}
    >
      <div className="shrink-0">{avatar}</div>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="flex items-baseline gap-2">
          <span
            className={cn(
              "min-w-0 flex-1 truncate text-base leading-[21px]",
              direction === "missed" && "text-destructive"
            )}
          >
            {name}
            {count != null && count > 1 && <span className="ml-1">({count})</span>}
          </span>
          <span className="shrink-0 text-xs text-muted-foreground">{time}</span>
        </div>
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          {description == null && <CallDirectionIcon direction={direction} />}
          <span className="min-w-0 flex-1 truncate">{description ?? label}</span>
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
              {type === "video" ? <Video className="size-5" /> : <Phone className="size-5" />}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

/**
 * New-call drawer action (WAWebVoipCallsTabNewCallActions → CellV2 with a
 * medium ShapeIcon): green circle icon, Body1 title, Body2 description.
 */
function CallActionItem({
  className,
  icon,
  title,
  description,
  ...props
}: React.ComponentProps<"button"> & { icon: React.ReactNode; title: React.ReactNode; description?: React.ReactNode }) {
  return (
    <button
      type="button"
      data-slot="call-action-item"
      className={cn(
        "mx-3 flex w-[calc(100%-1.5rem)] cursor-pointer items-center gap-3 rounded-xl p-3 text-left transition-colors hover:bg-wa-highlight",
        className
      )}
      {...props}
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground [&_svg]:size-6">
        {icon}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="text-base">{title}</span>
        {description && <span className="text-sm whitespace-normal text-muted-foreground">{description}</span>}
      </span>
    </button>
  )
}

/**
 * Calls tab right-hand empty state (WAWebVoipCallsTabRefreshedEmptyState):
 * illustration, action tiles and the end-to-end encryption footer.
 */
function CallsEmptyState({
  className,
  illustration,
  title = "Voice and video calling",
  children,
  /** WAWebPrivacyNarrativeE2EMessage copy. */
  footer = "Your personal calls are end-to-end encrypted",
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  illustration?: React.ReactNode
  title?: React.ReactNode
  footer?: React.ReactNode
}) {
  return (
    <div
      data-slot="calls-empty-state"
      className={cn("relative flex min-h-0 flex-1 flex-col items-center justify-center gap-8 bg-wa-wash p-8 text-center", className)}
      {...props}
    >
      {illustration}
      {title && <h2 className="text-[32px] leading-10 font-light">{title}</h2>}
      <div className="flex flex-wrap justify-center gap-4">{children}</div>
      {footer && (
        <p className="absolute inset-x-0 bottom-8 flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
          <Lock className="size-3.5" />
          {footer}
        </p>
      )}
    </div>
  )
}

/** Square tile used in CallsEmptyState ("Start call", "New call link"…). */
function CallsEmptyTile({
  className,
  icon,
  children,
  ...props
}: React.ComponentProps<"button"> & { icon: React.ReactNode }) {
  return (
    <button
      type="button"
      data-slot="calls-empty-tile"
      className={cn(
        "flex w-[120px] cursor-pointer flex-col items-center gap-3 rounded-2xl bg-background px-3 py-5 text-sm shadow-wa-bubble transition-colors hover:bg-wa-highlight disabled:cursor-default disabled:opacity-40",
        className
      )}
      {...props}
    >
      <span className="flex size-12 items-center justify-center rounded-full bg-wa-accent-deemphasized text-wa-accent-emphasized [&_svg]:size-6">
        {icon}
      </span>
      {children}
    </button>
  )
}

/**
 * Compact ongoing-call bar (WAWebVoipCompactCallingPanel): dark theme,
 * spinner while connecting, Body1 title and a small destructive button
 * (32px tall, 64px min width).
 */
function CompactCallBar({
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
      data-slot="compact-call-bar"
      className={cn("dark flex w-full items-center gap-3 overflow-hidden bg-background px-4 py-2.5 text-foreground select-none", className)}
      {...props}
    >
      {connecting && (
        <svg viewBox="0 0 50 50" className="size-5 animate-[wa-spinner-rotate_2s_linear_infinite] text-primary" aria-hidden>
          <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" className="animate-[wa-spinner-dash_1.5s_ease-in-out_infinite]" />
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
 * Call-link preview from WAWebVoipCreateCallLinksPopup: video/voice link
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
    <div data-slot="call-link-card" className={cn("flex flex-col gap-4", className)} {...props}>
      <div className="flex items-center gap-3">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-wa-accent-deemphasized text-wa-accent-emphasized">
          {type === "video" ? <Video className="size-6" /> : <Phone className="size-6" />}
        </span>
        <span className="min-w-0 flex-1 truncate text-sm text-wa-link">{url}</span>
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

const DIAL_KEYS: [string, string][] = [
  ["1", ""], ["2", "ABC"], ["3", "DEF"],
  ["4", "GHI"], ["5", "JKL"], ["6", "MNO"],
  ["7", "PQRS"], ["8", "TUV"], ["9", "WXYZ"],
  ["*", ""], ["0", "+"], ["#", ""],
]

/**
 * Phone keypad for "Call a number". The capture only ships the dialer's
 * entry points (WDSIconIcDialpad, WAWebCallsTabDialerContext); the pad itself
 * loads on demand, so this is rebuilt from WDS tokens: 64px round keys on
 * surface-highlight, digit + letters, long-press 0 for "+", backspace.
 */
function Dialpad({
  className,
  value,
  onValueChange,
  ...props
}: Omit<React.ComponentProps<"div">, "onChange"> & {
  value: string
  onValueChange: (value: string) => void
}) {
  const hold = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const held = React.useRef(false)
  const press = (k: string) => onValueChange(value + k)
  return (
    <div data-slot="dialpad" className={cn("flex flex-col items-center gap-4", className)} {...props}>
      <div className="flex h-12 w-full items-center justify-center gap-2">
        <input
          aria-label="Phone number"
          inputMode="tel"
          value={value}
          onChange={(e) => onValueChange(e.target.value.replace(/[^0-9+*#\s()-]/g, ""))}
          className="w-0 min-w-0 flex-1 bg-transparent text-center text-[28px] font-light tracking-wide outline-none"
        />
        {value && (
          <button
            type="button"
            aria-label="Delete digit"
            onClick={() => onValueChange(value.slice(0, -1))}
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-wa-highlight"
          >
            <Delete className="size-6" />
          </button>
        )}
      </div>
      <div className="grid grid-cols-3 gap-x-6 gap-y-3">
        {DIAL_KEYS.map(([digit, letters]) => (
          <button
            key={digit}
            type="button"
            aria-label={digit}
            onPointerDown={() => {
              held.current = false
              if (digit === "0")
                hold.current = setTimeout(() => {
                  held.current = true
                  press("+")
                }, 500)
            }}
            onPointerUp={() => hold.current && clearTimeout(hold.current)}
            onPointerLeave={() => hold.current && clearTimeout(hold.current)}
            onClick={() => !held.current && press(digit)}
            className="flex size-16 cursor-pointer flex-col items-center justify-center rounded-full bg-wa-highlight transition-[background-color,transform] select-none hover:bg-wa-pressed active:scale-95"
          >
            <span className="text-[26px] leading-7">{digit}</span>
            <span className="h-3 text-[10px] leading-3 tracking-widest text-muted-foreground">{letters}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

/**
 * Call info panel body (WAWebCallLogEntryDetails + WAWebCallLogParticipantsList):
 * an 18px-radius card bordered with lines-divider that summarises the call
 * ("Outgoing video call at 10:12"), then the participants with their state
 * ("Didn't join", "Called you") and per-person call buttons.
 */
function CallInfo({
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
  /** WAWebCallLogDataUsageText: e.g. "1.2 MB". */
  dataUsage?: string
  /** Avatar + name block shown above the card. */
  header?: React.ReactNode
  direction: CallDirection
  type?: CallType
  time?: React.ReactNode
  participants?: { id: string; avatar: React.ReactNode; name: React.ReactNode; state?: "joined" | "missed" | "caller"; onCall?: (type: CallType) => void }[]
}) {
  const verb = direction === "missed" ? "Missed" : direction === "outgoing" ? "Outgoing" : "Incoming"
  return (
    <div data-slot="call-info" className={cn("flex flex-col gap-4", className)} {...props}>
      {header}
      <div className="box-border w-full rounded-[18px] border border-border p-4">
        <div className="flex items-center gap-3">
          <CallDirectionIcon direction={direction} className="size-5" />
          <span className={cn("text-base", direction === "missed" && "text-destructive")}>
            {verb} {type === "video" ? "video" : "voice"} call
            {time != null && <span className="text-muted-foreground"> at {time}</span>}
          </span>
        </div>
        {dataUsage && <p className="mt-2 pl-8 text-sm text-muted-foreground">{dataUsage} of data used during this call</p>}
        {children}
      </div>
      {participants && participants.length > 0 && (
        <div className="flex w-full flex-col overflow-hidden">
          <span className="px-1 pt-2 pb-1 text-sm text-muted-foreground">{participants.length} participants</span>
          {participants.map((p) => (
            <div key={p.id} className="flex items-center gap-3 px-1 py-2">
              <span className="size-10 shrink-0 [&>*]:!size-full">{p.avatar}</span>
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
                  <button type="button" aria-label="Voice call" onClick={() => p.onCall!("voice")} className="flex size-9 cursor-pointer items-center justify-center rounded-full text-wa-action hover:bg-wa-highlight">
                    <Phone className="size-5" />
                  </button>
                  <button type="button" aria-label="Video call" onClick={() => p.onCall!("video")} className="flex size-9 cursor-pointer items-center justify-center rounded-full text-wa-action hover:bg-wa-highlight">
                    <Video className="size-5" />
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
        <Link2 className="size-6 -rotate-45" />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-base leading-[21px]">{title}</span>
        <span className="truncate text-sm text-muted-foreground">{description}</span>
      </span>
    </button>
  )
}

/* -------------------------------------------------------------------------- */
/*                               Active call UI                               */
/* -------------------------------------------------------------------------- */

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
        {status && <span className="text-sm text-white/60 tabular-nums">{status}</span>}
        {encrypted && (
          <span className="mt-0.5 flex items-center gap-1 text-xs text-white/50">
            <svg viewBox="0 0 12 12" className="size-3" fill="currentColor" aria-hidden>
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

/* -------------------------------------------------------------------------- */
/*                                  Controls                                  */
/* -------------------------------------------------------------------------- */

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
        variant === "end" && "w-16 bg-[#ea0038] text-white hover:bg-[#ea0038]/90",
        variant === "accept" && "bg-primary text-primary-foreground hover:bg-primary/90",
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
  className,
}: {
  muted: boolean
  cameraOff: boolean
  sharing?: boolean
  onToggleMute: () => void
  onToggleCamera: () => void
  onToggleShare?: () => void
  onAddParticipant?: () => void
  onMore?: () => void
  onEnd: () => void
  className?: string
}) {
  return (
    <CallControls className={className}>
      {onMore && (
        <CallControlButton label="More" onClick={onMore}>
          <MoreVertical />
        </CallControlButton>
      )}
      <CallControlButton label={cameraOff ? "Turn camera on" : "Turn camera off"} active={cameraOff} onClick={onToggleCamera}>
        {cameraOff ? <VideoOff /> : <Video />}
      </CallControlButton>
      <CallControlButton label={muted ? "Unmute" : "Mute"} active={muted} onClick={onToggleMute}>
        {muted ? <MicOff /> : <Mic />}
      </CallControlButton>
      {onToggleShare && (
        <CallControlButton label="Share screen" active={sharing} onClick={onToggleShare}>
          <MonitorUp />
        </CallControlButton>
      )}
      {onAddParticipant && (
        <CallControlButton label="Add participant" onClick={onAddParticipant}>
          <UserPlus />
        </CallControlButton>
      )}
      <CallControlButton label="End call" variant="end" onClick={onEnd}>
        <PhoneOff />
      </CallControlButton>
    </CallControls>
  )
}

/* -------------------------------------------------------------------------- */
/*                                Incoming call                               */
/* -------------------------------------------------------------------------- */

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
          {type === "video" ? <Video className="size-4" /> : <Volume2 className="size-4" />}
          {subtitle ?? (type === "video" ? "Video call" : "Voice call")}
        </div>
      </div>
      <button
        type="button"
        aria-label="Decline"
        onClick={onDecline}
        className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-destructive text-white transition-transform active:scale-95"
      >
        <PhoneOff className="size-5" />
      </button>
      <button
        type="button"
        aria-label="Accept"
        onClick={onAccept}
        className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform active:scale-95"
      >
        {type === "video" ? <Video className="size-5" /> : <Phone className="size-5" />}
      </button>
    </div>
  )
}

/** Call event bubble inside a chat ("Missed voice call", "Video call 12 min"). */
function CallMessage({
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
  /** Group call log (WAWebMessageNotificationCallLog): "Missed group call". */
  group?: boolean
  /** Outgoing call nobody picked up: "No answer". */
  unanswered?: boolean
  direction: CallDirection
  type?: CallType
  title?: React.ReactNode
  detail?: React.ReactNode
  time?: React.ReactNode
  /** Group call bubble (WAWebCallLogIcceBubble): "{time} • {n} joined". */
  joined?: number
  onCallBack?: () => void
  /** Button label; one-on-one bubbles use "Call {name}" (WAWebOneOnOneIcceCallBubble). */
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
      data-slot="call-message"
      className={cn("flex w-[min(280px,100%)] flex-col", className)}
      {...props}
    >
      <div className="flex items-center gap-3 px-3 pt-2.5 pb-2">
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-full",
            direction === "missed"
              ? "bg-wa-negative-deemphasized text-destructive"
              : "bg-wa-bubble-overlay text-wa-bubble-meta"
          )}
        >
          {type === "video" ? <Video className="size-5" /> : <Phone className="size-5" />}
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-medium">{title ?? defaultTitle}</div>
          <div className="flex items-center gap-1 text-xs text-wa-bubble-meta">
            {detail ?? (joined != null ? `${time ?? ""} \u2022 ${joined} joined` : direction === "missed" ? "Click to call back" : unanswered ? "No answer" : null)}
          </div>
        </div>
        {time && joined == null && <span className="self-end text-[11px] text-wa-bubble-meta">{time}</span>}
      </div>
      {onCallBack && (
        <button
          type="button"
          onClick={onCallBack}
          className="h-10 cursor-pointer border-t border-black/10 text-sm font-medium text-wa-action-emphasized hover:bg-wa-bubble-overlay dark:border-white/10"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}

/**
 * Round call-link thumbnail (WAWebCallLinkPreviewThumbnail): phone or
 * camera glyph centred on surface-default.
 */
function CallLinkThumbnail({ className, type = "voice", ...props }: React.ComponentProps<"span"> & { type?: CallType }) {
  return (
    <span
      data-slot="call-link-thumbnail"
      className={cn("flex size-full items-center justify-center rounded-full bg-background text-foreground", className)}
      {...props}
    >
      {type === "video" ? <Video className="size-1/2 fill-current" /> : <Phone className="size-1/2 fill-current" />}
    </span>
  )
}

/**
 * Ongoing call row at the top of the calls list (WAWebCallLogJoinOngoingCell):
 * "Ongoing voice call" with Join, Join here when the call is on another of
 * your devices (WAWebVoipCallTransferJoinHereButton), or Return while you
 * are in it.
 */
function OngoingCallItem({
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
    <div data-slot="ongoing-call-item" className={cn("mx-3 flex h-[72px] items-center gap-3 rounded-xl px-3", className)} {...props}>
      <span className="size-[49px] shrink-0 [&>*]:!size-full">{avatar}</span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-base leading-[21px]">{name}</span>
        <span className="flex items-center gap-1 truncate text-sm text-primary">
          {type === "video" ? <Video className="size-4" /> : <Phone className="size-4" />}
          {type === "video" ? "Ongoing video call" : "Ongoing voice call"}
        </span>
      </span>
      {participants && participants.length > 0 && <FacePile size={24}>{participants}</FacePile>}
      <button
        type="button"
        onClick={onAction}
        className={cn(
          "inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 text-sm font-medium",
          state === "return" ? "bg-wa-accent-deemphasized text-wa-accent-emphasized" : "bg-primary text-primary-foreground hover:bg-primary/90"
        )}
      >
        {state !== "return" && (type === "video" ? <Video className="size-4" /> : <Phone className="size-4" />)}
        {state === "return" ? "Return" : state === "join-here" ? "Join here" : "Join"}
      </button>
    </div>
  )
}

export {
  CallActionItem,
  CallLinkThumbnail,
  OngoingCallItem,
  CallInfo,
  Dialpad,
  CallLinkCard,
  CallsEmptyState,
  CallsEmptyTile,
  CompactCallBar,
  CallDirectionIcon,
  CallLogItem,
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
  CallMessage,
}
