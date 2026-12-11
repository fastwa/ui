import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * "typing…" as a bubble with three bouncing dots
 * (components-message-bubble-typing).
 */
function TypingIndicator({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      role="status"
      aria-label="typing"
      data-slot="typing-indicator"
      className={cn(
        "relative flex h-[34px] w-fit items-center gap-1 self-start rounded-lg rounded-tl-none bg-wa-bubble-incoming px-3.5 shadow-wa-bubble",
        className
      )}
      {...props}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-[7px] animate-bounce rounded-full bg-wa-typing [animation-duration:1.1s]"
          style={{ animationDelay: `${i * 160}ms` }}
        />
      ))}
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
