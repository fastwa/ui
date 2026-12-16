import * as React from "react"
import { IcLockFilled } from "@/registry/fastwa/icons/ic-lock-filled"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const messageNotificationVariants = cva(
  "inline-block max-w-full rounded-[7.5px] px-3 pt-[5px] pb-1.5 text-center text-[12.5px] leading-[21px] shadow-[0_1px_.5px_rgb(11_20_26/.13)]",
  {
    variants: {
      variant: {
        /** "X added Y", "You changed the group name". */
        info: "bg-wa-bubble-system text-muted-foreground",
        /** End-to-end encryption notice, with a lock. */
        e2e: "bg-wa-bubble-e2e text-muted-foreground",
        /** The chat is not end-to-end encrypted, e.g. "This business is now using a secure service from Meta". */
        managed: "bg-wa-bubble-managed text-wa-bubble-managed-foreground",
        /** Other business account notices. */
        business: "bg-wa-bubble-business text-wa-bubble-business-foreground",
      },
    },
    defaultVariants: { variant: "info" },
  }
)

const endsSentence = (text: React.ReactNode) =>
  typeof text !== "string" || /[.!?…]["')\]]*\s*$/.test(text)

/**
 * Centered notice between messages. With `action`
 * the text ends in a bold link, and with `onClick` the whole notice is the
 * button, as in the web client.
 */
function MessageNotification({
  className,
  variant,
  icon,
  action,
  onClick,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "onClick"> &
  VariantProps<typeof messageNotificationVariants> & {
    /** 16px icon before the text. `e2e` brings its own lock. */
    icon?: React.ReactNode
    /** Bold text at the end: "Learn more", "Send message history". */
    action?: React.ReactNode
    onClick?: () => void
  }) {
  const Comp = (onClick ? "button" : "div") as "div"
  return (
    <div
      data-slot="message-notification"
      className="mx-auto flex w-full max-w-[min(100%-24px,max(66cqw,333px))] justify-center pb-3"
    >
      <Comp
        {...(onClick ? { type: "button", onClick } : { role: "note" })}
        className={cn(
          messageNotificationVariants({ variant }),
          action && "text-xs leading-[21px]",
          onClick &&
            "group/notice cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          className
        )}
        {...props}
      >
        {variant === "e2e" && !icon && (
          <IcLockFilled className="me-1 mt-1 inline-block size-3 align-top" />
        )}
        {icon && (
          <span className="me-1 inline-block align-[-4px] [&_svg]:size-4">
            {icon}
          </span>
        )}
        {children}
        {action && (
          <>
            {endsSentence(children) ? " " : ". "}
            <span className="font-semibold group-hover/notice:underline">
              {action}
            </span>
          </>
        )}
      </Comp>
    </div>
  )
}

/** Day separator: "Today", "Yesterday", "11/17/2026". It sticks to the top while scrolling. */
function MessageDateMarker({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-date-marker"
      className={cn(
        "sticky top-[8.5px] z-10 flex justify-center pb-3",
        className
      )}
      {...props}
    >
      <span className="rounded-[6px] bg-wa-bubble-system px-3 py-1 text-xs leading-4 font-semibold text-muted-foreground shadow-[0_0_1px_1px_rgb(0_0_0/.06),0_1px_0_0_rgb(0_0_0/.05)]">
        {children}
      </span>
    </div>
  )
}

/** "3 unread messages": a pill on a band across the conversation. */
function MessageUnread({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-unread"
      className={cn(
        "mb-3 flex justify-center bg-wa-bubble-overlay py-1",
        className
      )}
      {...props}
    >
      <span
        aria-live="polite"
        className="flex h-[33px] max-w-[90%] items-center rounded-3xl bg-wa-bubble-system px-3 text-xs font-semibold text-foreground"
      >
        <span className="truncate">{children}</span>
      </span>
    </div>
  )
}

/**
 * Group context card: centred, 24px of
 * padding and 28px corners around a 352px column, shown at the start of a group: how you got here ("You created this group"), a
 * subtitle, the add-members note with an Edit link, then outline actions.
 */
function GroupNotificationContextCard({
  className,
  avatar,
  title,
  subtitle,
  note,
  actions,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  avatar?: React.ReactNode
  title: React.ReactNode
  subtitle?: React.ReactNode
  note?: React.ReactNode
  /** Outline buttons (Add members, Group info, Invite to group via link…). */
  actions?: React.ReactNode
}) {
  return (
    <div
      data-slot="group-notification-context-card"
      className={cn(
        "mx-auto mb-3 flex w-full max-w-[400px] min-w-min flex-col items-center rounded-[28px] bg-wa-bubble-system p-6 text-center whitespace-normal shadow-[0_1px_.5px_rgb(11_20_26/.13)]",
        className
      )}
      {...props}
    >
      {avatar && <div className="mb-3 size-16 [&>*]:!size-full">{avatar}</div>}
      <div className="text-[15px] leading-5 font-semibold break-words text-primary">
        {title}
      </div>
      {subtitle && (
        <div className="pt-1 text-[13px] leading-5 text-muted-foreground">
          {subtitle}
        </div>
      )}
      {note && (
        <div className="px-4 pt-3 text-[13px] leading-5 text-muted-foreground [&_a]:text-wa-action-emphasized [&_button]:text-wa-action-emphasized">
          {note}
        </div>
      )}
      {actions && (
        <div className="flex w-full flex-col items-center gap-2 pt-4 [&>*]:w-full">
          {actions}
        </div>
      )}
    </div>
  )
}

export {
  GroupNotificationContextCard,
  MessageNotification,
  MessageDateMarker,
  MessageUnread,
  messageNotificationVariants,
}
