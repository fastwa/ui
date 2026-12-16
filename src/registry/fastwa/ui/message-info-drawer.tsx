"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ConversationPanel } from "@/registry/fastwa/ui/conversation-panel"
import {
  MessageStatus,
  type MessageStatusValue,
} from "@/registry/fastwa/ui/message-status"
import {
  SidePanel,
  SidePanelBody,
  SidePanelHeader,
} from "@/registry/fastwa/ui/side-panel"

/**
 * "Message info" drawer: header with a close
 * button, the message preview on the chat wallpaper, then one
 * `MessageInfoSection` per receipt ("Read by", "Delivered to"… in groups,
 * "Read" / "Delivered" with a `MessageInfoTime` in 1:1 chats).
 */
function MessageInfoDrawer({
  className,
  title = "Message info",
  onClose,
  children,
  ...props
}: Omit<React.ComponentProps<typeof SidePanel>, "title"> & {
  title?: React.ReactNode
  onClose?: () => void
}) {
  return (
    <SidePanel data-slot="message-info-drawer" className={className} {...props}>
      <SidePanelHeader title={title} onClose={onClose} />
      <SidePanelBody>{children}</SidePanelBody>
    </SidePanel>
  )
}

/** The message being inspected, right-aligned on the doodle wallpaper. */
function MessageInfoPreview({
  className,
  ...props
}: React.ComponentProps<typeof ConversationPanel>) {
  return (
    <ConversationPanel
      data-slot="message-info-preview"
      className={cn(
        "flex-none items-end px-4 py-5 *:mt-0 *:max-w-full",
        className
      )}
      {...props}
    />
  )
}

function MessageInfoSection({
  className,
  status,
  title,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  status: MessageStatusValue
  title: React.ReactNode
}) {
  return (
    <section
      data-slot="message-info-section"
      className={cn("pt-4 pb-2", className)}
      {...props}
    >
      <h3 className="flex items-center gap-3 px-4 py-3 text-sm text-muted-foreground">
        <MessageStatus status={status} />
        {title}
      </h3>
      <div role="list" className="pt-2">
        {children}
      </div>
    </section>
  )
}

/** A participant row: avatar, name, receipt time and an optional trailing note (phone of a non-contact). */
function MessageInfoItem({
  className,
  avatar,
  name,
  time,
  trailing,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  avatar?: React.ReactNode
  name: React.ReactNode
  time: React.ReactNode
  trailing?: React.ReactNode
}) {
  return (
    <div
      role="listitem"
      data-slot="message-info-item"
      className={cn("flex h-[72px] items-center gap-4 px-4", className)}
      {...props}
    >
      {avatar}
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-base">{name}</span>
        <span className="flex items-baseline justify-between gap-3 text-sm text-muted-foreground">
          <span className="truncate">{time}</span>
          {trailing && (
            <span className="shrink-0 pr-4 text-xs">{trailing}</span>
          )}
        </span>
      </div>
    </div>
  )
}

/** Receipt time under a 1:1 section title. */
function MessageInfoTime({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="message-info-time"
      className={cn(
        "-mt-2 pr-4 pb-2 pl-[44px] text-sm text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  MessageInfoDrawer,
  MessageInfoPreview,
  MessageInfoSection,
  MessageInfoItem,
  MessageInfoTime,
}
