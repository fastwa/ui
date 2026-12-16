"use client"

import * as React from "react"

import { art } from "@/examples/_art"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { MessageBubble, MessageMeta } from "@/registry/fastwa/ui/message-bubble"
import { MusicMessage } from "@/registry/fastwa/ui/music-message"

export function Song() {
  const [playing, setPlaying] = React.useState(false)
  return (
    <Card className="overflow-hidden pb-0">
      <CardHeader>
        <CardTitle>Shared songs</CardTitle>
        <CardDescription>The record slides out while it plays.</CardDescription>
      </CardHeader>
      <div className="flex flex-col bg-wa-chat-wallpaper p-4">
        <MessageBubble direction="incoming" tail className="max-w-full">
          <MusicMessage
            title="Evening River"
            artist="The Paper Boats"
            cover={art("#5e47de", 160, 160)}
            status={playing ? "playing" : "idle"}
            onToggle={() => setPlaying((p) => !p)}
            className="pb-0"
          />
          <MessageMeta row time="21:40" />
        </MessageBubble>
      </div>
    </Card>
  )
}
