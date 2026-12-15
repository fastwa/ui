"use client"

import * as React from "react"

import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import {
  ContactMessage,
  ContactMessageAction,
  DeletedMessage,
  DocumentMessage,
  ForwardedLabel,
  LocationMessage,
  PollMessage,
} from "@/registry/fastwa/ui/message-attachments"
import { MessageBubble, MessageContent, MessageMeta } from "@/registry/fastwa/ui/message-bubble"

export default function MessageAttachmentsDemo() {
  const [vote, setVote] = React.useState("b")
  return (
    <div className="flex w-full max-w-md flex-col gap-2 rounded-2xl bg-wa-chat-wallpaper p-4">
      <MessageBubble direction="incoming" tail>
        <ForwardedLabel />
        <DocumentMessage name="Contract-2026.pdf" pages={3} size="240 kB" onDownload={() => {}} />
        <MessageMeta className="justify-end px-[7px] pb-[3px]" time="10:04" />
      </MessageBubble>
      <MessageBubble direction="outgoing" tail>
        <PollMessage
          question="Where should we have lunch?"
          selected={[vote]}
          onVote={setVote}
          options={[
            { id: "a", label: "Japanese", votes: vote === "a" ? 3 : 2 },
            { id: "b", label: "Italian", votes: vote === "b" ? 4 : 3 },
          ]}
        />
        <MessageMeta className="justify-end px-[7px] pb-[3px]" time="11:20" status="read" />
      </MessageBubble>
      <MessageBubble direction="incoming" tail>
        <ContactMessage
          name="Carla Mendes"
          avatar={
            <Avatar size="md">
              <AvatarFallback color="purple">CM</AvatarFallback>
            </Avatar>
          }
          actions={
            <>
              <ContactMessageAction>Message</ContactMessageAction>
              <ContactMessageAction>Add contact</ContactMessageAction>
            </>
          }
        />
      </MessageBubble>
      <MessageBubble direction="incoming">
        <LocationMessage name="Office" address="Av. Paulista, 1000 — São Paulo" />
        <MessageMeta className="justify-end px-[7px] pb-[3px]" time="11:24" />
      </MessageBubble>
      <MessageBubble direction="incoming">
        <MessageContent time="11:30">
          <DeletedMessage />
        </MessageContent>
      </MessageBubble>
    </div>
  )
}
