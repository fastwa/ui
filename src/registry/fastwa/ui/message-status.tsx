import * as React from "react"
import { Clock3 } from "lucide-react"

import { cn } from "@/lib/utils"

type MessageStatusValue = "pending" | "sent" | "delivered" | "read" | "error"

/** Delivery ticks: clock, single tick, double tick, blue double tick. */
function MessageStatus({
  status,
  className,
  ...props
}: React.ComponentProps<"span"> & { status: MessageStatusValue }) {
  return (
    <span
      data-slot="message-status"
      data-status={status}
      aria-label={status === "error" ? "Your message was not sent." : status}
      title={status === "error" ? "Something went wrong. Click to learn more." : undefined}
      className={cn(
        "inline-flex shrink-0 items-center text-wa-bubble-meta data-[status=error]:text-destructive data-[status=read]:text-wa-read",
        className
      )}
      {...props}
    >
      {status === "pending" && <Clock3 className="size-[15px]" strokeWidth={2} />}
      {status === "sent" && <SingleTick />}
      {(status === "delivered" || status === "read") && <DoubleTick />}
      {status === "error" && (
        <svg viewBox="0 0 16 16" className="size-4" fill="currentColor" aria-hidden>
          <path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm-.75 3h1.5v4.25h-1.5V4.5Zm0 5.5h1.5v1.5h-1.5V10Z" />
        </svg>
      )}
    </span>
  )
}

function SingleTick() {
  return (
    <svg viewBox="0 0 16 11" width="16" height="11" fill="none" aria-hidden>
      <path
        d="M1.5 6 4.8 9.2 11.5 1.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function DoubleTick() {
  return (
    <svg viewBox="0 0 16 11" width="16" height="11" fill="none" aria-hidden>
      <path
        d="M0.75 6 4 9.2 10.75 1.8M7.2 8.4l0.8 0.8 6.75-7.4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export { MessageStatus, type MessageStatusValue }
