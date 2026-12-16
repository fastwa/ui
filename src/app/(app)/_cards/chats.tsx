import { IcAdd } from "@/registry/fastwa/icons/ic-add"
import { IcGroupFilled } from "@/registry/fastwa/icons/ic-group-filled"
import { IcPushPin } from "@/registry/fastwa/icons/ic-push-pin"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import { Badge } from "@/registry/fastwa/ui/badge"
import { Button } from "@/registry/fastwa/ui/button"
import { Card, CardAction, CardHeader, CardTitle } from "@/components/ui/card"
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
import { Chip } from "@/registry/fastwa/ui/chip"

const CHATS = [
  {
    name: "Product Team",
    color: "teal",
    preview: "Ana: just pushed the new prototype 🚀",
    time: "10:42",
    unread: 3,
    pinned: true,
    group: true,
  },
  {
    name: "Marina Costa",
    color: "pink",
    preview: "Deal, I'll send it over first thing tomorrow",
    time: "10:15",
  },
  {
    name: "Lucas Almeida",
    color: "cobalt",
    preview: "typing…",
    time: "09:58",
    unread: 1,
  },
  {
    name: "Fastwa Support",
    color: "purple",
    preview: "Your ticket #4821 has been resolved",
    time: "Yesterday",
  },
] as const

export function Chats() {
  return (
    <Card className="pb-2">
      <CardHeader>
        <CardTitle className="text-[22px] leading-7 font-bold">Chats</CardTitle>
        <CardAction>
          <Button size="icon" variant="ghost" aria-label="New chat">
            <IcAdd />
          </Button>
        </CardAction>
      </CardHeader>
      <div className="flex flex-col gap-3">
        <div className="flex gap-2 px-5">
          <Chip selected>All</Chip>
          <Chip>Unread</Chip>
          <Chip>Favorites</Chip>
        </div>
        <div className="flex items-center gap-4 px-8 text-sm">
          <ArchiveGlyph className="size-5 text-primary" /> Archived
        </div>
        <ChatList>
          {CHATS.map((chat, i) => (
            <ChatListItem
              key={chat.name}
              active={i === 0}
              unread={"unread" in chat}
            >
              <ChatListItemAvatar>
                <Avatar size="md">
                  <AvatarFallback color={chat.color}>
                    {"group" in chat ? (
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
                  <ChatListItemPreview
                    className={cn(chat.preview === "typing…" && "text-primary")}
                  >
                    {chat.preview}
                  </ChatListItemPreview>
                  <ChatListItemActions>
                    {"pinned" in chat && <IcPushPin />}
                    {"unread" in chat && <Badge>{chat.unread}</Badge>}
                  </ChatListItemActions>
                </ChatListItemRow>
              </ChatListItemBody>
            </ChatListItem>
          ))}
        </ChatList>
      </div>
    </Card>
  )
}

/** ic-archive */
function ArchiveGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden
    >
      <path d="M5 21c-.55 0-1.02-.2-1.41-.59-.4-.39-.59-.86-.59-1.41V6.5c0-.25.04-.47.13-.67.08-.2.19-.4.32-.58l1.4-1.7c.13-.18.3-.32.5-.41.2-.1.42-.14.65-.14h12c.23 0 .45.05.65.14.2.09.37.23.5.41l1.4 1.7c.13.18.24.38.32.58.09.2.13.42.13.67V19c0 .55-.2 1.02-.59 1.41-.39.4-.86.59-1.41.59H5Zm.4-15h13.2l-.85-1H6.25L5.4 6ZM5 19h14V8H5v11Zm7-1.43c.13 0 .26-.02.38-.06a.88.88 0 0 0 .32-.21l2.6-2.6a.95.95 0 0 0 .27-.7.96.96 0 0 0-.27-.7.95.95 0 0 0-.7-.28c-.28 0-.52.1-.7.28l-.9.9V11c0-.28-.1-.52-.29-.71A.97.97 0 0 0 12 10c-.28 0-.52.1-.71.29A.94.94 0 0 0 11 11v3.2l-.9-.9a.95.95 0 0 0-.7-.28.95.95 0 0 0-.97.97c0 .3.09.53.27.71l2.6 2.6c.1.1.2.17.32.21.12.04.25.06.38.06Z" />
    </svg>
  )
}
