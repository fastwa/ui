"use client"

import * as React from "react"

import { AIFeedback, AISources, AITable } from "@/registry/fastwa/ui/ai-message"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { MessageBubble } from "@/registry/fastwa/ui/message-bubble"

export function AiReply() {
  const [vote, setVote] = React.useState<"good" | "bad">()
  return (
    <Card className="overflow-hidden pb-0">
      <CardHeader>
        <CardTitle>Assistant replies</CardTitle>
        <CardDescription>
          Tables, sources and feedback in the bubble.
        </CardDescription>
      </CardHeader>
      <div className="bg-wa-chat-wallpaper p-4">
        <MessageBubble direction="incoming" tail className="max-w-full">
          <div className="flex flex-col gap-3 p-2.5">
            <p>The train is faster, and the bus is usually cheaper.</p>
            <AITable
              columns={["", "Train", "Bus"]}
              rows={[
                ["Time", "2 h 50", "3 h 30"],
                ["Price", "€25", "€9"],
              ]}
            />
            <AISources
              sources={[
                {
                  title: "Timetables and fares",
                  url: "https://example.com/trains",
                },
              ]}
            />
            <AIFeedback value={vote} onValueChange={setVote} />
          </div>
        </MessageBubble>
      </div>
    </Card>
  )
}
