"use client"

import { EmojiSpriteProvider } from "@/registry/fastwa/ui/emoji"
import { EmojiPicker } from "@/registry/fastwa/ui/emoji-picker"
import { Toaster, toast } from "@/registry/fastwa/ui/toast"

export default function EmojiPickerDemo() {
  return (
    <EmojiSpriteProvider>
      <div className="w-full max-w-md overflow-hidden rounded-2xl border">
        <EmojiPicker onSelect={(emoji) => toast(`Picked ${emoji}`)} />
      </div>
      <Toaster />
    </EmojiSpriteProvider>
  )
}
