"use client"

import {
  MessageDateMarker,
  MessageNotification,
  MessageUnread,
} from "@/registry/fastwa/ui/message-notification"

export default function MessageNotificationDemo() {
  return (
    <div className="@container flex w-full max-w-xl flex-col rounded-2xl bg-wa-chat-wallpaper pt-3">
      <MessageDateMarker className="static">11/17/2026</MessageDateMarker>
      <MessageNotification variant="e2e" action="Learn more" onClick={() => {}}>
        Messages and calls are end-to-end encrypted. Only people in this chat
        can read, listen to, or share them.
      </MessageNotification>
      <MessageDateMarker className="static">Yesterday</MessageDateMarker>
      <MessageNotification variant="managed" onClick={() => {}}>
        This business is now using a secure service from Meta to manage this
        chat. Click to learn more.
      </MessageNotification>
      <MessageDateMarker className="static">Today</MessageDateMarker>
      <MessageNotification action="Send message history" onClick={() => {}}>
        Pedro joined via an invite link.
      </MessageNotification>
      <MessageNotification>
        Ana changed the group name to “Product Team”
      </MessageNotification>
      <MessageUnread>3 unread messages</MessageUnread>
    </div>
  )
}
