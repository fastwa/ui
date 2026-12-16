"use client"

import * as React from "react"

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  InteractiveBody,
  InteractiveHeader,
  InteractiveMessage,
  MessageBubbleAction,
  MessageBubbleActions,
} from "@/registry/fastwa/ui/interactive-message"
import {
  MessageBubble,
  MessageContent,
} from "@/registry/fastwa/ui/message-bubble"

export function InteractiveMessages() {
  const [reply, setReply] = React.useState<string | null>(null)
  return (
    <Card className="overflow-hidden pb-0">
      <CardHeader>
        <CardTitle>Buttons and lists</CardTitle>
        <CardDescription>
          Quick replies, links, coupons and carousels.
        </CardDescription>
      </CardHeader>
      <div className="flex flex-col gap-2 bg-wa-chat-wallpaper p-4">
        <InteractiveMessage direction="incoming" tail>
          <InteractiveHeader title="Your table is ready" />
          <InteractiveBody footer="Trattoria Lume" time="19:02">
            We can hold it for 15 minutes. Are you on your way?
          </InteractiveBody>
          <MessageBubbleActions>
            {["On my way", "Cancel table"].map((r) => (
              <MessageBubbleAction
                key={r}
                kind="reply"
                disabled={reply === r}
                onClick={() => setReply(r)}
              >
                {r}
              </MessageBubbleAction>
            ))}
            <MessageBubbleAction kind="call">
              Call restaurant
            </MessageBubbleAction>
          </MessageBubbleActions>
        </InteractiveMessage>
        {reply && (
          <MessageBubble direction="outgoing" tail>
            <MessageContent time="19:03" status="read">
              {reply}
            </MessageContent>
          </MessageBubble>
        )}
      </div>
    </Card>
  )
}
