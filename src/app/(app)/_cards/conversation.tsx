"use client"

import * as React from "react"

import { IcSearch } from "@/registry/fastwa/icons/ic-search"
import { IcVideocam } from "@/registry/fastwa/icons/ic-videocam"
import { IcGroupFilled } from "@/registry/fastwa/icons/ic-group-filled"

import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import { Card } from "@/components/ui/card"
import {
  ConversationMsgs,
  ConversationPanel,
} from "@/registry/fastwa/ui/conversation-panel"
import { Composer } from "@/registry/fastwa/ui/composer"
import {
  MessageAuthor,
  GroupChatProfilePicture,
  MessageBubble,
  MessageContent,
  MessageGroup,
  QuotedMsg,
  ReactionsBubble,
} from "@/registry/fastwa/ui/message-bubble"
import { TypingIndicator } from "@/registry/fastwa/ui/typing-indicator"

export function Conversation() {
  const [text, setText] = React.useState("")
  return (
    <Card className="gap-0 overflow-hidden py-0">
      <div className="flex items-center gap-3 border-b px-5 py-3">
        <Avatar size="sm">
          <AvatarFallback color="green">
            <IcGroupFilled />
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-base">Product Team</p>
          <p className="truncate text-xs text-muted-foreground">
            Ana, Pedro, You
          </p>
        </div>
        <IcVideocam className="size-5 text-wa-action" />
        <IcSearch className="size-5 text-wa-action" />
      </div>
      <ConversationPanel className="flex-none">
        <ConversationMsgs className="overflow-visible">
          <MessageGroup className="px-4">
            <div className="relative mb-6 flex pl-[38px]">
              <MessageBubble direction="incoming" tail className="mt-0">
                <GroupChatProfilePicture>
                  <Avatar>
                    <AvatarFallback color="pink">A</AvatarFallback>
                  </Avatar>
                </GroupChatProfilePicture>
                <MessageAuthor className="text-wa-avatar-pink-foreground">
                  Ana
                </MessageAuthor>
                <MessageContent time="10:40">
                  Just pushed the new prototype 🚀
                </MessageContent>
                <ReactionsBubble count={2}>❤️👍</ReactionsBubble>
              </MessageBubble>
            </div>
            <div className="mt-2.5 flex justify-end">
              <MessageBubble direction="outgoing" tail className="mt-0">
                <QuotedMsg author="Ana">
                  Just pushed the new prototype 🚀
                </QuotedMsg>
                <MessageContent time="10:41" status="read">
                  Looks great! I&apos;ll review it today.
                </MessageContent>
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
        </ConversationMsgs>
        <Composer value={text} onValueChange={setText} />
      </ConversationPanel>
    </Card>
  )
}
