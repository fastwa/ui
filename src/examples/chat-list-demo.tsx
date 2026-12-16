"use client"

import * as React from "react"
import { IcPushPin } from "@/registry/fastwa/icons/ic-push-pin"
import { IcGroupFilled } from "@/registry/fastwa/icons/ic-group-filled"

import {
  Avatar,
  AvatarFallback,
  getAvatarColor,
} from "@/registry/fastwa/ui/avatar"
import { Badge } from "@/registry/fastwa/ui/badge"
import {
  ChatList,
  ChatListItem,
  ChatListItemActions,
  ChatListItemAvatar,
  ChatListItemBody,
  ChatListItemPreview,
  ChatListItemRow,
  ChatListItemTime,
  ChatListItemTitle,
} from "@/registry/fastwa/ui/chat-list"

const chats = [
  {
    id: "1",
    name: "Product Team",
    preview: "Ana: just pushed the new prototype 🚀",
    time: "10:42",
    unread: 3,
    pinned: true,
    group: true,
  },
  {
    id: "2",
    name: "Marina Costa",
    preview: "Deal, I'll send it over first thing tomorrow",
    time: "10:15",
  },
  {
    id: "3",
    name: "Lucas Almeida",
    preview: "Good morning!",
    time: "09:58",
    unread: 1,
  },
]

export default function ChatListDemo() {
  const [active, setActive] = React.useState("2")
  return (
    <ChatList className="w-full max-w-md rounded-2xl bg-background py-2">
      {chats.map((chat) => (
        <ChatListItem
          key={chat.id}
          active={chat.id === active}
          unread={!!chat.unread}
          onClick={() => setActive(chat.id)}
        >
          <ChatListItemAvatar>
            <Avatar size="md">
              <AvatarFallback color={getAvatarColor(chat.name)}>
                {chat.group ? (
                  <IcGroupFilled />
                ) : (
                  chat.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                )}
              </AvatarFallback>
            </Avatar>
          </ChatListItemAvatar>
          <ChatListItemBody>
            <ChatListItemRow>
              <ChatListItemTitle>{chat.name}</ChatListItemTitle>
              <ChatListItemTime>{chat.time}</ChatListItemTime>
            </ChatListItemRow>
            <ChatListItemRow>
              <ChatListItemPreview>{chat.preview}</ChatListItemPreview>
              <ChatListItemActions>
                {chat.pinned && <IcPushPin />}
                {chat.unread && <Badge>{chat.unread}</Badge>}
              </ChatListItemActions>
            </ChatListItemRow>
          </ChatListItemBody>
        </ChatListItem>
      ))}
    </ChatList>
  )
}
