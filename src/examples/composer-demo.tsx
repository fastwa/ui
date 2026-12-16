"use client"

import * as React from "react"

import { Composer } from "@/registry/fastwa/ui/composer"
import { Toaster, toast } from "@/registry/fastwa/ui/toast"

export default function ComposerDemo() {
  const [text, setText] = React.useState("")
  return (
    <div className="w-full max-w-xl overflow-hidden rounded-2xl bg-wa-chat-wallpaper">
      <Composer
        value={text}
        onValueChange={setText}
        onSend={(sent) => toast(`Sent: ${sent}`)}
      />
      <Toaster />
    </div>
  )
}
