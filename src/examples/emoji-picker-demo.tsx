"use client"

import { EmojiSpriteProvider } from "@/registry/fastwa/ui/emoji"
import { EmojiPicker, useEmojiPicker } from "@/registry/fastwa/ui/emoji-picker"
import { Toaster, toast } from "@/registry/fastwa/ui/toast"

export default function EmojiPickerDemo() {
  const picker = useEmojiPicker()
  return (
    <EmojiSpriteProvider>
      {/* Twelve 44px cells plus the 12px margins and the scrollbar. */}
      <div className="w-full max-w-[560px] overflow-hidden rounded-2xl border">
        <EmojiPicker
          state={picker}
          onSelect={(emoji) => toast(`Picked ${emoji}`)}
        />
      </div>
      <Toaster />
    </EmojiSpriteProvider>
  )
}
