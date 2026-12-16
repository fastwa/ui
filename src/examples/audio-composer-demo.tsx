"use client"

import * as React from "react"

import { AudioComposer } from "@/registry/fastwa/ui/audio-composer"

export default function AudioComposerDemo() {
  const [seconds, setSeconds] = React.useState(0)
  React.useEffect(() => {
    const t = setInterval(() => setSeconds((s) => (s + 1) % 60), 1000)
    return () => clearInterval(t)
  }, [])
  const levels = Array.from(
    { length: 40 },
    (_, i) => 0.3 + 0.6 * Math.abs(Math.sin((i + seconds) / 2.3))
  )
  return (
    <div className="w-full max-w-xl overflow-hidden rounded-2xl bg-wa-chat-wallpaper">
      <AudioComposer seconds={seconds} levels={levels} />
    </div>
  )
}
