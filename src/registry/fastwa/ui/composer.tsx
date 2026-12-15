"use client"

import * as React from "react"
import { Clock, Mic, Plus, SendHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Message composer: a floating pill (systems-chat-surface-composer) with
 * attach / emoji on the left, an auto-growing textarea and, inside the
 * pill, a mic that turns into schedule + a round green send button once
 * there is text.
 */
function Composer({
  className,
  value,
  defaultValue,
  onValueChange,
  onSend,
  onAttach,
  onEmoji,
  onVoice,
  placeholder = "Type a message",
  disabled,
  emojiOpen = false,
  renderAttach,
  textareaRef,
  above,
  mode = "compose",
  maxLength,
  onSchedule,
  ...props
}: Omit<React.ComponentProps<"form">, "onSubmit"> & {
  /** Clock next to send while typing (WAWebScheduleMessageButton). Receives the draft. */
  onSchedule?: (value: string) => void
  /** "edit" while editing a sent message (WAWebMessageEditComposer). */
  mode?: "compose" | "edit"
  /** Shows "Characters remaining:" when near the limit (WAWebRichTextField). */
  maxLength?: number
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onSend?: (value: string) => void
  onAttach?: () => void
  onEmoji?: () => void
  onVoice?: () => void
  placeholder?: string
  disabled?: boolean
  /** Swaps the smiley for a keyboard icon while the emoji tray is open. */
  emojiOpen?: boolean
  /** Wrap the attach button, e.g. in an AttachMenu: (btn) => <AttachMenu>{btn}</AttachMenu>. */
  renderAttach?: (button: React.ReactElement) => React.ReactNode
  textareaRef?: React.Ref<HTMLTextAreaElement>
  /** Content rendered right above the input pill (reply preview, mentions). */
  above?: React.ReactNode
}) {
  const [inner, setInner] = React.useState(defaultValue ?? "")
  const text = value ?? inner
  const ref = React.useRef<HTMLTextAreaElement>(null)
  React.useImperativeHandle(textareaRef, () => ref.current!, [])

  const setText = (v: string) => {
    if (value === undefined) setInner(v)
    onValueChange?.(v)
  }

  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = "0px"
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`
  }, [text])

  const send = () => {
    const v = text.trim()
    if (!v) return
    onSend?.(v)
    setText("")
  }

  return (
    <form
      data-slot="composer"
      onSubmit={(e) => {
        e.preventDefault()
        send()
      }}
      className={cn("flex shrink-0 flex-col pt-1 pb-3", className)}
      {...props}
    >
      {above}
      {maxLength != null && text.length > maxLength - 100 && (
        <p aria-live="polite" className="px-8 pb-1 text-right text-xs text-muted-foreground">
          Characters remaining: {maxLength - text.length}
        </p>
      )}
      <div className="flex items-end gap-2 px-4">
      <div className="flex min-h-[52px] flex-1 items-end gap-1 rounded-[26px] bg-wa-composer px-1.5 py-1.5 shadow-wa-bubble">
        {(() => {
          const attach = (
            <ComposerIconButton label="Attach" onClick={onAttach} disabled={disabled}>
              <Plus className="size-6" />
            </ComposerIconButton>
          )
          return renderAttach ? renderAttach(attach) : attach
        })()}
        <ComposerIconButton
          // WAWebComposeBoxPanelsMenu labels.
          label={emojiOpen ? "Close panel" : mode === "edit" ? "Open emojis panel, message edit" : "Open emojis panel, message compose"}
          aria-pressed={emojiOpen}
          // ExpressionPanel centers itself over this button (see its `anchor`).
          data-expressions-toggle=""
          onClick={() => {
            onEmoji?.()
            if (emojiOpen) ref.current?.focus()
          }}
          disabled={disabled}
        >
          {/* The web client keeps the sticker glyph while the panel is open. */}
          <StickerGlyph className="size-6" />
        </ComposerIconButton>
        <textarea
          ref={ref}
          rows={1}
          value={text}
          disabled={disabled}
          placeholder={placeholder}
          maxLength={maxLength}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault()
              send()
            }
          }}
          className="max-h-[140px] min-h-10 flex-1 resize-none bg-transparent px-2 py-[9px] text-[15px] leading-5 text-foreground outline-none placeholder:text-muted-foreground disabled:opacity-40"
        />
        {text.trim() ? (
          <>
            {onSchedule && (
              <ComposerIconButton label="Schedule message" onClick={() => onSchedule(text)} disabled={disabled}>
                <Clock className="size-6" />
              </ComposerIconButton>
            )}
            <button
              type="submit"
              aria-label="Send"
              disabled={disabled}
              className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-150 animate-in zoom-in-75 active:scale-95 disabled:opacity-40"
            >
              <SendHorizontal className="size-5 fill-current" />
            </button>
          </>
        ) : (
          <ComposerIconButton label="Voice message" onClick={onVoice} disabled={disabled}>
            <Mic className="size-6" />
          </ComposerIconButton>
        )}
      </div>
      </div>
    </form>
  )
}

function ComposerIconButton({
  className,
  label,
  ...props
}: React.ComponentProps<"button"> & { label: string }) {
  return (
    <button data-slot="composer-icon-button"
      type="button"
      aria-label={label}
      className={cn(
        "flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-wa-action transition-colors hover:bg-wa-highlight disabled:opacity-40",
        className
      )}
      {...props}
    />
  )
}

/**
 * Bar that replaces the composer when you can't send
 * (WAWebAnnouncementsOnlyMsgBar, WAWebNonMemberGroupMsgBar,
 * WAWebSuspendedOrTerminatedGroupMsgBarV2).
 */
function ComposerNotice({ className, action, children, ...props }: React.ComponentProps<"div"> & { action?: React.ReactNode }) {
  return (
    <div
      data-slot="composer-notice"
      role="status"
      className={cn("flex shrink-0 flex-col items-center gap-2 bg-background px-4 py-3 text-center text-sm text-muted-foreground", className)}
      {...props}
    >
      <span>{children}</span>
      {action}
    </div>
  )
}

/** wds-ic-sticker-smiley, the web client's sticker glyph. */
function StickerGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M8.5 10.25a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm8.5-1.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.82 19.98A6.97 6.97 0 0 1 12 22H9.27A7.27 7.27 0 0 1 2 14.73V9.27A7.27 7.27 0 0 1 9.27 2h5.46A7.27 7.27 0 0 1 22 9.27v2.54c0 1.94-.77 3.8-2.15 5.17l-3.03 3ZM14.72 4H9.28A5.27 5.27 0 0 0 4 9.27v5.46A5.27 5.27 0 0 0 9.27 20h2.06a.9.9 0 0 0 .68-.88l-.02-2.26v-.11a5.5 5.5 0 0 1-4.65-2.6.6.6 0 0 1 .03-.6c.12-.2.3-.3.53-.3h5.7a4.8 4.8 0 0 1 3.22-1.23l2.26.01c.5 0 .9-.4.9-.9V9.07H20A5.27 5.27 0 0 0 14.73 4Zm-.71 15.11c0 .15-.01.3-.04.44a4.96 4.96 0 0 0 1.44-.99l3.03-3c.46-.46.83-.99 1.09-1.56-.15.02-.3.03-.46.03h-2.26A2.8 2.8 0 0 0 14 16.84l.02 2.26Z"
      />
    </svg>
  )
}

export { Composer, ComposerIconButton, ComposerNotice }
