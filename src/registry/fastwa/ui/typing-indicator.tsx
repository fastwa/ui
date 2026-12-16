import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * "typing…" as a 40×32 bubble with three 4.3px dots that follow the timing of
 * the web client's animation. Dots use
 * currentColor, so a text colour class matches them to the typist. In group chats pass the typist's
 * photo as `avatar`: it sits left of the bubble like GroupChatProfilePicture, and the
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
        "relative mt-2.5 flex h-8 min-w-10 w-fit items-center justify-center gap-[2.75px] self-start rounded-lg rounded-ss-none bg-wa-bubble-incoming px-[9px] text-wa-typing shadow-wa-bubble first:mt-0",
        avatar != null && "ml-[38px]",
        className
      )}
      {...props}
    >
      <svg
        aria-hidden
        viewBox="0 0 8 13"
        width="8"
        height="13"
        className="absolute -start-2 top-0 text-wa-bubble-incoming rtl:-scale-x-100"
      >
        <path fill="currentColor" d="M1.5 0H8v11.2L1.6 2.7C.8 1.8.6 0 1.5 0Z" />
      </svg>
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
          className="size-[4.28px] animate-[wa-typing_1.667s_ease-in-out_infinite] rounded-full bg-current motion-reduce:animate-none"
          style={{ animationDelay: `${50 + i * 83}ms` }}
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
      className={cn("font-medium text-primary", className)}
      {...props}
    >
      {children}
    </span>
  )
}

export { TypingIndicator, TypingText }
