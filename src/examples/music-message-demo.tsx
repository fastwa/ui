"use client"

import * as React from "react"

import { MessageBubble } from "@/registry/fastwa/ui/message-bubble"
import {
  MusicLyricsPanel,
  MusicMessage,
} from "@/registry/fastwa/ui/music-message"
import { art } from "./_art"

const lines = [
  "City lights are fading slow",
  "Every window starts to glow",
  "Meet me where the river bends",
  "We can watch the evening end",
  "Keep the radio on low",
].map((text, i) => ({ time: i * 3, text }))

export default function MusicMessageDemo() {
  const [playing, setPlaying] = React.useState(false)
  const [position, setPosition] = React.useState(0)
  React.useEffect(() => {
    if (!playing) return
    const id = setInterval(
      () => setPosition((p) => (p >= 15 ? 0 : p + 0.5)),
      500
    )
    return () => clearInterval(id)
  }, [playing])
  return (
    <div className="flex w-full max-w-xl flex-wrap items-start gap-4 rounded-2xl bg-wa-chat-wallpaper p-5">
      <MessageBubble direction="incoming" tail>
        <MusicMessage
          title="Evening River"
          artist="The Paper Boats"
          cover={art("#5e47de", 160, 160)}
          explicit
          status={playing ? "playing" : "idle"}
          onToggle={() => setPlaying((p) => !p)}
          onDetails={() => {}}
        >
          <MusicLyricsPanel
            lines={lines}
            position={position}
            onSeek={setPosition}
          />
        </MusicMessage>
      </MessageBubble>
      <MessageBubble direction="incoming">
        <MusicMessage
          title="Northern Line"
          artist="Ada Voss"
          unavailable
          onToggle={() => {}}
        />
      </MessageBubble>
    </div>
  )
}
