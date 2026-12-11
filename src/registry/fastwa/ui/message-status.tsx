import * as React from "react"
import { Clock3 } from "lucide-react"

import { cn } from "@/lib/utils"

type MessageStatusValue = "pending" | "sent" | "delivered" | "read" | "error"

/** WAWebMsgSendFailIcon / WAWebMediaMsgFailIcon / WAWebNewChatMsgCappingSendFailIcon copy. */
const SEND_FAIL_REASONS = {
  message: "Your message was not sent.",
  edit: "Your edited message was not sent. Please try again.",
  actions: "Your actions on this message were not sent.",
  messageAndActions: "Your message and actions on this message were not sent.",
  comment: "Your comment was not sent.",
  response: "Your response was not sent.",
  vote: "Your vote couldn't be saved",
  voteChange: "Your vote change couldn't be saved",
  pollEnded: "The poll has now ended.",
  pin: "Couldn't pin.",
  unpin: "Couldn't unpin.",
  media: "Couldn't send this message.",
  voice: "Couldn't send this voice message.",
  forwardMissing: "Couldn't forward this message because the file is no longer on your phone.",
  monthlyCap: "Your message couldn't be sent because you've reached your monthly limit of new chats. Click to learn more.",
} as const

type SendFailReason = keyof typeof SEND_FAIL_REASONS

/** Delivery ticks: clock, single tick, double tick, blue double tick. */
function MessageStatus({
  status,
  failReason = "message",
  className,
  ...props
}: React.ComponentProps<"span"> & {
  status: MessageStatusValue
  /** Which failure the error icon describes (defaults to an unsent message). */
  failReason?: SendFailReason
}) {
  return (
    <span
      data-slot="message-status"
      data-status={status}
      aria-label={status === "error" ? SEND_FAIL_REASONS[failReason] : status}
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

export { MessageStatus, SEND_FAIL_REASONS, type MessageStatusValue, type SendFailReason }
