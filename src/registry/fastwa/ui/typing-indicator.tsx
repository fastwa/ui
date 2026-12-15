import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * "typing…" as a bubble with three bouncing dots
 * (components-message-bubble-typing). In group chats pass the typist's
 * photo as `avatar`: it sits left of the bubble like MessageAvatar, and the
 * bubble is indented to line up with the group's messages.
 */
function TypingIndicator({
  className,
  avatar,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Group chats: the person typing (an Avatar), drawn at 28px. */
  avatar?: React.ReactNode
}) {
  return (
    <div
      role="status"
      aria-label="typing"
      data-slot="typing-indicator"
      className={cn(
        "relative flex h-[34px] w-fit items-center gap-1 self-start rounded-lg rounded-tl-none bg-wa-bubble-incoming px-3.5 shadow-wa-bubble",
        avatar != null && "ml-[38px]",
        className
      )}
      {...props}
    >
      {avatar != null && (
        <span
          data-slot="typing-indicator-avatar"
          className="absolute top-0 -left-[38px] flex size-7 items-center justify-center overflow-hidden rounded-full [&>*]:!size-full [&>*]:!text-xs"
        >
          {avatar}
        </span>
      )}
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-[7px] animate-bounce rounded-full bg-wa-typing [animation-duration:1.1s]"
          style={{ animationDelay: `${i * 160}ms` }}
        />
      ))}
      {children}
    </div>
  )
}

/** Inline "typing…" text used in chat list rows and headers. */
function TypingText({
  className,
  children = "typing…",
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="typing-text"
      className={cn("text-wa-action-emphasized", className)}
      {...props}
    >
      {children}
    </span>
  )
}

export { TypingIndicator, TypingText }
