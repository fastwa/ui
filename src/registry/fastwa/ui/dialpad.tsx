"use client"

import * as React from "react"
import { Delete } from "lucide-react"
import { IcCall, IcVideocam } from "@/registry/fastwa/lib/icons"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import { Button } from "@/registry/fastwa/ui/button"
import {
  SidePanel,
  SidePanelBody,
  SidePanelHeader,
} from "@/registry/fastwa/ui/side-panel"

const DIAL_KEYS: [string, string][] = [
  ["1", ""],
  ["2", "ABC"],
  ["3", "DEF"],
  ["4", "GHI"],
  ["5", "JKL"],
  ["6", "MNO"],
  ["7", "PQRS"],
  ["8", "TUV"],
  ["9", "WXYZ"],
]

const dialKey =
  "flex cursor-pointer flex-col items-center justify-center rounded-xl outline-none transition-colors select-none hover:bg-wa-highlight focus-visible:outline-2 focus-visible:outline-ring active:bg-wa-pressed disabled:cursor-default disabled:opacity-40"

/**
 * "Call a number" side panel: back header,
 * outlined number field, a hint that `children` replace once there is
 * something to call (usually a `DialpadMatch`), and the keypad.
 *
 * To arrange it yourself, use `DialpadInput` and `DialpadKeypad` with the same value.
 */
function Dialpad({
  className,
  title = "Phone number",
  onBack,
  value,
  onValueChange,
  placeholder = "Phone number",
  hint = "Enter a phone number to start a call",
  children,
  ...props
}: Omit<React.ComponentProps<typeof SidePanel>, "title" | "onChange"> & {
  title?: React.ReactNode
  onBack?: () => void
  value: string
  onValueChange: (value: string) => void
  placeholder?: string
  hint?: React.ReactNode
}) {
  return (
    <SidePanel data-slot="dialpad" className={className} {...props}>
      <SidePanelHeader title={title} variant="back" onClose={onBack} />
      <SidePanelBody className="flex flex-col gap-4 px-5 pb-4">
        <DialpadInput
          placeholder={placeholder}
          value={value}
          onValueChange={onValueChange}
        />
        <div
          data-slot="dialpad-hint"
          className="flex min-h-12 items-center justify-center text-sm text-muted-foreground"
        >
          {children ?? hint}
        </div>
        <DialpadKeypad
          onPress={(k) => onValueChange(value + k)}
          onDelete={value ? () => onValueChange(value.slice(0, -1)) : undefined}
        />
      </SidePanelBody>
    </SidePanel>
  )
}

/** Number field. Keeps digits, +, *, # and the marks used to group them. */
function DialpadInput({
  className,
  placeholder = "Phone number",
  value,
  onValueChange,
  onChange,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue"> & {
  value: string
  onValueChange: (value: string) => void
}) {
  return (
    <input
      data-slot="dialpad-input"
      aria-label={placeholder}
      placeholder={placeholder}
      inputMode="tel"
      className={cn(
        "h-11 w-full rounded-xl border border-input bg-transparent px-3 text-sm tabular-nums outline-none placeholder:text-muted-foreground focus:border-primary",
        className
      )}
      {...props}
      value={value}
      onChange={(e) => {
        onChange?.(e)
        onValueChange(e.target.value.replace(/[^0-9+*#\s()-]/g, ""))
      }}
    />
  )
}

/** Flat 3×4 keypad: digits with letters, then +, 0 and backspace (disabled without `onDelete`). */
function DialpadKeypad({
  className,
  onPress,
  onDelete,
  ...props
}: React.ComponentProps<"div"> & {
  onPress: (key: string) => void
  onDelete?: () => void
}) {
  return (
    <div
      data-slot="dialpad-keypad"
      className={cn("grid grid-cols-3", className)}
      {...props}
    >
      {DIAL_KEYS.map(([digit, letters]) => (
        <button
          key={digit}
          type="button"
          aria-label={digit}
          onClick={() => onPress(digit)}
          className={cn(dialKey, "h-[84px] gap-1")}
        >
          <span className="text-[22px] leading-7">{digit}</span>
          <span className="h-4 text-xs text-muted-foreground">{letters}</span>
        </button>
      ))}
      <button
        type="button"
        aria-label="+"
        onClick={() => onPress("+")}
        className={cn(dialKey, "h-16 text-[22px]")}
      >
        +
      </button>
      <button
        type="button"
        aria-label="0"
        onClick={() => onPress("0")}
        className={cn(dialKey, "h-16 text-[22px]")}
      >
        0
      </button>
      <button
        type="button"
        aria-label="Delete digit"
        disabled={!onDelete}
        onClick={onDelete}
        className={cn(dialKey, "h-16")}
      >
        <Delete className="size-5" />
      </button>
    </div>
  )
}

/** The number being dialed with voice / video call buttons. */
function DialpadMatch({
  className,
  number,
  avatar,
  onVoiceCall,
  onVideoCall,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  number: React.ReactNode
  avatar?: React.ReactNode
  onVoiceCall?: () => void
  onVideoCall?: () => void
}) {
  return (
    <div
      data-slot="dialpad-match"
      className={cn("flex w-full items-center gap-3", className)}
      {...props}
    >
      {avatar ?? (
        <Avatar>
          <AvatarFallback />
        </Avatar>
      )}
      <span className="min-w-0 flex-1 truncate text-base text-foreground tabular-nums">
        {number}
      </span>
      {onVoiceCall && (
        <Button
          size="icon"
          variant="tonal"
          aria-label="Voice call"
          onClick={onVoiceCall}
        >
          <IcCall />
        </Button>
      )}
      {onVideoCall && (
        <Button
          size="icon"
          variant="tonal"
          aria-label="Video call"
          onClick={onVideoCall}
        >
          <IcVideocam />
        </Button>
      )}
    </div>
  )
}

export { Dialpad, DialpadInput, DialpadKeypad, DialpadMatch }
