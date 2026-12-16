"use client"

import * as React from "react"

import { EmojiSpriteProvider } from "@/registry/fastwa/ui/emoji"
import { ReactionPicker } from "@/registry/fastwa/ui/reaction-picker"

export default function ReactionPickerDemo() {
  const [selected, setSelected] = React.useState<string | undefined>("❤️")
  return (
    <EmojiSpriteProvider>
      <ReactionPicker
        selected={selected}
        onSelect={(r) => setSelected((s) => (s === r ? undefined : r))}
        onMore={() => {}}
      />
    </EmojiSpriteProvider>
  )
}
