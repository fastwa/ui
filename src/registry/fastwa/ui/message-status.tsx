import * as React from "react"
import { IcDelivered } from "@/registry/fastwa/icons/ic-delivered"
import { IcError } from "@/registry/fastwa/icons/ic-error"
import { IcRead } from "@/registry/fastwa/icons/ic-read"
import { IcSchedule } from "@/registry/fastwa/icons/ic-schedule"
import { IcStatusPending } from "@/registry/fastwa/icons/ic-status-pending"

import { cn } from "@/lib/utils"

type MessageStatusValue = "pending" | "sent" | "delivered" | "read" | "error"

/** Error copy: message not sent, media failed, new chat limit reached. */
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
  forwardMissing:
    "Couldn't forward this message because the file is no longer on your phone.",
  monthlyCap:
    "Your message couldn't be sent because you've reached your monthly limit of new chats. Click to learn more.",
} as const

type SendFailReason = keyof typeof SEND_FAIL_REASONS

/**
 * Delivery ticks: clock, single tick, double tick, blue double tick. 16px next to
 * a message time, 18px in chat rows.
 */
function MessageStatus({
  status,
  failReason = "message",
  size = "message",
  className,
  ...props
}: React.ComponentProps<"span"> & {
  status: MessageStatusValue
  /** Which failure the error icon describes (defaults to an unsent message). */
  failReason?: SendFailReason
  /** `list` for chat rows. */
  size?: "message" | "list"
}) {
  const tick = size === "list" ? "size-[18px]" : "size-4"
  return (
    <span
      data-slot="message-status"
      data-status={status}
      aria-label={status === "error" ? SEND_FAIL_REASONS[failReason] : status}
      title={
        status === "error"
          ? "Something went wrong. Click to learn more."
          : undefined
      }
      className={cn(
        "inline-flex shrink-0 items-center text-wa-bubble-meta data-[status=error]:text-destructive data-[status=read]:text-wa-read",
        className
      )}
      {...props}
    >
      {status === "pending" &&
        (size === "list" ? (
          <IcSchedule className="size-4" />
        ) : (
          <IcStatusPending className="h-[11px] w-4" />
        ))}
      {status === "sent" && <IcDelivered className={tick} />}
      {(status === "delivered" || status === "read") && (
        <IcRead className={tick} />
      )}
      {status === "error" && <IcError className="size-4" />}
    </span>
  )
}

export {
  MessageStatus,
  SEND_FAIL_REASONS,
  type MessageStatusValue,
  type SendFailReason,
}
