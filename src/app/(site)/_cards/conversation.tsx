import { Search, Video } from "lucide-react"

import { Avatar, AvatarFallback, AvatarGroupIcon } from "@/registry/fastwa/ui/avatar"
import { Card } from "@/registry/fastwa/ui/card"
import { ChatMessages, ChatPanel } from "@/registry/fastwa/ui/chat-panel"
import { Composer } from "@/registry/fastwa/ui/composer"
import {
  MessageAuthor,
  MessageAvatar,
  MessageBubble,
  MessageContent,
  MessageGroup,
  MessageQuote,
  MessageReactions,
} from "@/registry/fastwa/ui/message-bubble"
import { TypingIndicator } from "@/registry/fastwa/ui/typing-indicator"

export function Conversation() {
  return (
    <Card className="gap-0 overflow-hidden py-0">
      <div className="flex items-center gap-3 border-b px-5 py-3">
        <Avatar size="sm">
          <AvatarFallback color="teal"><AvatarGroupIcon /></AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-base">Product Team</p>
          <p className="truncate text-xs text-muted-foreground">Ana, Pedro, You</p>
        </div>
        <Video className="size-5 text-wa-action" />
        <Search className="size-5 text-wa-action" />
      </div>
      <ChatPanel className="flex-none">
        <ChatMessages className="overflow-visible">
          <MessageGroup className="px-4">
            <div className="relative mb-6 flex pl-[38px]">
              <MessageBubble direction="incoming" tail className="mt-0 max-w-[85%]">
                <MessageAvatar>
                  <Avatar>
                    <AvatarFallback color="pink">A</AvatarFallback>
                  </Avatar>
                </MessageAvatar>
                <MessageAuthor className="text-wa-avatar-pink-foreground">Ana</MessageAuthor>
                <MessageContent time="10:40">Just pushed the new prototype 🚀</MessageContent>
                <MessageReactions count={2}>❤️👍</MessageReactions>
              </MessageBubble>
            </div>
            <div className="flex justify-end">
              <MessageBubble direction="outgoing" tail className="mt-0 max-w-[85%]">
                <MessageQuote author="Ana">Just pushed the new prototype 🚀</MessageQuote>
                <MessageContent time="10:41" status="read">Looks great! I&apos;ll review it today.</MessageContent>
              </MessageBubble>
            </div>
            <div className="mt-2 flex">
              <TypingIndicator
                avatar={
                  <Avatar>
                    <AvatarFallback color="cobalt">P</AvatarFallback>
                  </Avatar>
                }
              />
            </div>
          </MessageGroup>
        </ChatMessages>
        <Composer />
      </ChatPanel>
    </Card>
  )
}
