"use client"

import { Composer } from "@/registry/fastwa/ui/composer"
import { Toaster, toast } from "@/registry/fastwa/ui/toast"

export default function ComposerDemo() {
  return (
    <div className="w-full max-w-xl overflow-hidden rounded-2xl bg-wa-chat-wallpaper">
      <Composer onSend={(text) => toast(`Sent: ${text}`)} />
      <Toaster />
    </div>
  )
}
