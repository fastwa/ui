"use client"

import * as React from "react"

import { IcPersonFilled } from "@/registry/fastwa/icons/ic-person-filled"
import {
  Avatar,
  AvatarFallback,
  type AvatarColor,
} from "@/registry/fastwa/ui/avatar"
import {
  ComposerMentions,
  MentionPicker,
  PinnedMessagesBanner,
  MultiSelectBar,
  useMentions,
} from "@/registry/fastwa/ui/chat-extras"
import { Composer } from "@/registry/fastwa/ui/composer"

const avatar = (color: AvatarColor) => (
  <Avatar size="sm">
    <AvatarFallback color={color}>
      <IcPersonFilled />
    </AvatarFallback>
  </Avatar>
)

const members = [
  { id: "1", name: "Alexander", avatar: avatar("orange") },
  { id: "2", name: "Alexander Couto", avatar: avatar("cobalt") },
  { id: "3", name: "Ana Ribeiro", avatar: avatar("pink") },
  { id: "4", name: "Gabriel Nunes", avatar: avatar("teal") },
  { id: "5", name: "Kira ❤️", avatar: avatar("purple") },
  { id: "6", name: "Pedro Lima", avatar: avatar("green") },
]

export default function ChatExtrasDemo() {
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)
  const [text, setText] = React.useState("")
  const [active, setActive] = React.useState(0)
  const mentions = useMentions()
  return (
    <div className="flex w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-wa-chat-wallpaper">
      <PinnedMessagesBanner total={2} current={0}>
        Sprint review at 3pm
      </PinnedMessagesBanner>
      <MentionPicker
        className="m-4"
        items={members}
        activeIndex={active}
        onActiveIndexChange={setActive}
      />
      {/* Type @ to open the list over the composer. */}
      <ComposerMentions
        state={mentions}
        textareaRef={textareaRef}
        value={text}
        onValueChange={setText}
        items={members}
        mentionAll
      >
        <Composer
          textareaRef={textareaRef}
          value={text}
          onValueChange={setText}
          placeholder="Type @ to mention someone"
        />
      </ComposerMentions>
      <MultiSelectBar count={3} />
    </div>
  )
}
