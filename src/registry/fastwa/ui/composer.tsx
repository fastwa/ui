"use client"

import * as React from "react"
import { IcAdd } from "@/registry/fastwa/icons/ic-add"
import { IcMic } from "@/registry/fastwa/icons/ic-mic"
import { IcSchedule } from "@/registry/fastwa/icons/ic-schedule"
import { IcSendFilled } from "@/registry/fastwa/icons/ic-send-filled"
import { IcStickerSmiley } from "@/registry/fastwa/icons/ic-sticker-smiley"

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
  /** Clock next to send while typing. Receives the draft. */
  onSchedule?: (value: string) => void
  /** "edit" while editing a sent message. */
  mode?: "compose" | "edit"
  /** Shows "Characters remaining:" when near the limit. */
  maxLength?: number
  value: string
  onValueChange: (value: string) => void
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
  const ref = React.useRef<HTMLTextAreaElement>(null)
  React.useImperativeHandle(textareaRef, () => ref.current!, [])

  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = "0px"
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`
  }, [value])

  const send = () => {
    const v = value.trim()
    if (!v) return
    onSend?.(v)
    onValueChange("")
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
      {maxLength != null && value.length > maxLength - 100 && (
        <p
          aria-live="polite"
          className="px-8 pb-1 text-right text-xs text-muted-foreground"
        >
          Characters remaining: {maxLength - value.length}
        </p>
      )}
      <div className="flex items-end gap-2 px-4">
        <div className="flex min-h-[52px] min-w-0 flex-1 items-end gap-1 rounded-[26px] bg-wa-composer px-1.5 py-1.5 shadow-wa-bubble">
          {(() => {
            const attach = (
              <ComposerIconButton
                label="Attach"
                onClick={onAttach}
                disabled={disabled}
              >
                <IcAdd className="size-6" />
              </ComposerIconButton>
            )
            return renderAttach ? renderAttach(attach) : attach
          })()}
          <ComposerIconButton
            // Labels of the web client's panel buttons.
            label={
              emojiOpen
                ? "Close panel"
                : mode === "edit"
                  ? "Open emojis panel, message edit"
                  : "Open emojis panel, message compose"
            }
            aria-pressed={emojiOpen}
            // ExpressionPicker centers itself over this button (see its `anchor`).
            data-expressions-toggle=""
            onClick={() => {
              onEmoji?.()
              if (emojiOpen) ref.current?.focus()
            }}
            disabled={disabled}
          >
            {/* The web client keeps the sticker glyph while the panel is open. */}
            <IcStickerSmiley className="size-6" />
          </ComposerIconButton>
          <textarea
            ref={ref}
            rows={1}
            value={value}
            disabled={disabled}
            placeholder={placeholder}
            maxLength={maxLength}
            onChange={(e) => onValueChange(e.target.value)}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                !e.shiftKey &&
                !e.nativeEvent.isComposing
              ) {
                e.preventDefault()
                send()
              }
            }}
            className="max-h-[140px] min-h-10 min-w-0 flex-1 resize-none bg-transparent px-2 py-[9px] text-[15px] leading-[22px] text-foreground caret-primary outline-none placeholder:text-muted-foreground disabled:opacity-40"
          />
          {value.trim() ? (
            <>
              {onSchedule && (
                <ComposerIconButton
                  label="Schedule message"
                  onClick={() => onSchedule(value)}
                  disabled={disabled}
                >
                  <IcSchedule className="size-6" />
                </ComposerIconButton>
              )}
              <button
                type="submit"
                aria-label="Send"
                disabled={disabled}
                className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-150 animate-in zoom-in-75 active:scale-95 disabled:opacity-40"
              >
                <IcSendFilled className="size-5" />
              </button>
            </>
          ) : (
            <ComposerIconButton
              label="Voice message"
              onClick={onVoice}
              disabled={disabled}
            >
              <IcMic className="size-6" />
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
    <button
      data-slot="composer-icon-button"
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
 * Bar that replaces the composer when you can't send.
 */
function ComposerNotice({
  className,
  action,
  children,
  ...props
}: React.ComponentProps<"div"> & { action?: React.ReactNode }) {
  return (
    <div
      data-slot="composer-notice"
      role="status"
      className={cn(
        "flex shrink-0 flex-col items-center gap-2 bg-background px-4 py-3 text-center text-sm text-muted-foreground",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {action}
    </div>
  )
}

export { Composer, ComposerIconButton, ComposerNotice }
