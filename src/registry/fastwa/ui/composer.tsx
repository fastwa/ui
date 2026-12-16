"use client"

import * as React from "react"
import { Slot } from "radix-ui"
import {
  IcAdd,
  IcMic,
  IcSchedule,
  IcSendFilled,
  IcStickerSmiley,
} from "@/registry/fastwa/lib/icons"

import { cn } from "@/lib/utils"

type ComposerContextValue = {
  value: string
  onValueChange: (value: string) => void
  send: () => void
  disabled?: boolean
  mode: "compose" | "edit"
  maxLength?: number
  emojiOpen: boolean
  inputRef: React.RefObject<HTMLTextAreaElement | null>
}

const ComposerContext = React.createContext<ComposerContextValue | null>(null)

function useComposer() {
  const context = React.useContext(ComposerContext)
  if (!context) throw new Error("Composer parts must be used in a <Composer>")
  return context
}

/**
 * Message composer: a floating pill (systems-chat-surface-composer) with
 * attach / emoji on the left, an auto-growing textarea and, inside the
 * pill, a mic that turns into schedule + a round green send button once
 * there is text.
 *
 * Pass the parts as children to arrange it yourself.
 */
function Composer({
  className,
  value,
  onValueChange,
  onSend,
  onAttach,
  onEmoji,
  onVoice,
  placeholder,
  disabled,
  emojiOpen = false,
  renderAttach,
  textareaRef,
  above,
  mode = "compose",
  maxLength,
  onSchedule,
  children,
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
  const inputRef = React.useRef<HTMLTextAreaElement>(null)
  const attach = <ComposerAttach onClick={onAttach} />

  const send = () => {
    const v = value.trim()
    if (!v) return
    onSend?.(v)
    onValueChange("")
  }

  return (
    <ComposerContext
      value={{
        value,
        onValueChange,
        send,
        disabled,
        mode,
        maxLength,
        emojiOpen,
        inputRef,
      }}
    >
      <form
        data-slot="composer"
        onSubmit={(e) => {
          e.preventDefault()
          send()
        }}
        className={cn("flex shrink-0 flex-col pt-1 pb-3", className)}
        {...props}
      >
        {children ?? (
          <>
            {above}
            <ComposerCount />
            <ComposerContent>
              {renderAttach ? renderAttach(attach) : attach}
              <ComposerEmoji onClick={onEmoji} />
              <ComposerInput ref={textareaRef} placeholder={placeholder} />
              {value.trim() ? (
                <>
                  {onSchedule && (
                    <ComposerSchedule onClick={() => onSchedule(value)} />
                  )}
                  <ComposerSend />
                </>
              ) : (
                <ComposerVoice onClick={onVoice} />
              )}
            </ComposerContent>
          </>
        )}
      </form>
    </ComposerContext>
  )
}

/** The pill. Buttons and the input go inside, in the order you want. */
function ComposerContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className="flex items-end gap-2 px-4">
      <div
        data-slot="composer-content"
        className={cn(
          "flex min-h-[52px] min-w-0 flex-1 items-end gap-1 rounded-[26px] bg-wa-composer px-1.5 py-1.5 shadow-wa-bubble",
          className
        )}
        {...props}
      />
    </div>
  )
}

/**
 * The text field. It grows with the text up to its `max-height` and sends on
 * Enter; call `preventDefault()` in `onKeyDown` to keep a key for yourself.
 */
function ComposerInput({
  className,
  ref,
  onChange,
  onKeyDown,
  placeholder = "Type a message",
  ...props
}: Omit<React.ComponentProps<"textarea">, "value" | "defaultValue">) {
  const { value, onValueChange, send, disabled, maxLength, inputRef } =
    useComposer()
  React.useImperativeHandle(ref, () => inputRef.current!, [inputRef])

  React.useLayoutEffect(() => {
    const el = inputRef.current
    if (!el) return
    el.style.height = "0px"
    el.style.height = `${el.scrollHeight}px`
  }, [value, inputRef])

  return (
    <textarea
      data-slot="composer-input"
      rows={1}
      disabled={disabled}
      placeholder={placeholder}
      maxLength={maxLength}
      className={cn(
        "max-h-[140px] min-h-10 min-w-0 flex-1 resize-none bg-transparent px-2 py-[9px] text-[15px] leading-[22px] text-foreground caret-primary outline-none placeholder:text-muted-foreground disabled:opacity-40",
        className
      )}
      {...props}
      ref={inputRef}
      value={value}
      onChange={(e) => {
        onChange?.(e)
        onValueChange(e.target.value)
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e)
        if (e.defaultPrevented) return
        if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
          e.preventDefault()
          send()
        }
      }}
    />
  )
}

/** "Characters remaining:", in the last 100 of `maxLength`. */
function ComposerCount({ className, ...props }: React.ComponentProps<"p">) {
  const { value, maxLength } = useComposer()
  if (maxLength == null || value.length <= maxLength - 100) return null
  return (
    <p
      data-slot="composer-count"
      aria-live="polite"
      className={cn(
        "px-8 pb-1 text-right text-xs text-muted-foreground",
        className
      )}
      {...props}
    >
      Characters remaining: {maxLength - value.length}
    </p>
  )
}

type ComposerButtonProps = Omit<
  React.ComponentProps<typeof ComposerIconButton>,
  "label"
> & { label?: string }

function ComposerAttach({
  label = "Attach",
  children = <IcAdd className="size-6" />,
  ...props
}: ComposerButtonProps) {
  const { disabled } = useComposer()
  return (
    <ComposerIconButton label={label} disabled={disabled} {...props}>
      {children}
    </ComposerIconButton>
  )
}

function ComposerEmoji({
  label,
  onClick,
  children = <IcStickerSmiley className="size-6" />,
  ...props
}: ComposerButtonProps) {
  const { disabled, emojiOpen, mode, inputRef } = useComposer()
  return (
    <ComposerIconButton
      // Labels of the web client's panel buttons.
      label={
        label ??
        (emojiOpen
          ? "Close panel"
          : mode === "edit"
            ? "Open emojis panel, message edit"
            : "Open emojis panel, message compose")
      }
      aria-pressed={emojiOpen}
      // ExpressionPicker centers itself over this button (see its `anchor`).
      data-expressions-toggle=""
      onClick={(e) => {
        onClick?.(e)
        if (emojiOpen) inputRef.current?.focus()
      }}
      disabled={disabled}
      {...props}
    >
      {/* The web client keeps the sticker glyph while the panel is open. */}
      {children}
    </ComposerIconButton>
  )
}

function ComposerVoice({
  label = "Voice message",
  children = <IcMic className="size-6" />,
  ...props
}: ComposerButtonProps) {
  const { disabled } = useComposer()
  return (
    <ComposerIconButton label={label} disabled={disabled} {...props}>
      {children}
    </ComposerIconButton>
  )
}

function ComposerSchedule({
  label = "Schedule message",
  children = <IcSchedule className="size-6" />,
  ...props
}: ComposerButtonProps) {
  const { disabled } = useComposer()
  return (
    <ComposerIconButton label={label} disabled={disabled} {...props}>
      {children}
    </ComposerIconButton>
  )
}

function ComposerSend({
  className,
  children = <IcSendFilled className="size-5" />,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button"
  const { disabled } = useComposer()
  return (
    <Comp
      data-slot="composer-send"
      type={asChild ? undefined : "submit"}
      aria-label="Send"
      disabled={disabled}
      className={cn(
        "flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-150 animate-in zoom-in-75 active:scale-95 disabled:opacity-40",
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  )
}

function ComposerIconButton({
  className,
  label,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & { label: string; asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      data-slot="composer-icon-button"
      type={asChild ? undefined : "button"}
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

export {
  Composer,
  ComposerIconButton,
  ComposerNotice,
  useComposer,
  ComposerContent,
  ComposerInput,
  ComposerCount,
  ComposerAttach,
  ComposerEmoji,
  ComposerVoice,
  ComposerSchedule,
  ComposerSend,
}
