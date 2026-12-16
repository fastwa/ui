"use client"

import * as React from "react"

import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import {
  ChannelListItem,
  ChannelPost,
  ChannelSuggestion,
} from "@/registry/fastwa/ui/channel"
import { EmojiSpriteProvider } from "@/registry/fastwa/ui/emoji"

export default function ChannelDemo() {
  const [following, setFollowing] = React.useState(false)
  return (
    <EmojiSpriteProvider>
      <div className="flex w-full max-w-md flex-col gap-4">
        <div>
          <ChannelListItem
            avatar={
              <Avatar>
                <AvatarFallback color="teal">TN</AvatarFallback>
              </Avatar>
            }
            name="Tech News"
            verified
            preview="New release available"
            time="09:12"
            unread={4}
          />
          <ChannelSuggestion
            avatar={
              <Avatar>
                <AvatarFallback color="purple">DS</AvatarFallback>
              </Avatar>
            }
            name="Design System"
            verified
            followers="12.4K followers"
            following={following}
            onFollow={() => setFollowing((f) => !f)}
          />
        </div>
        <div className="rounded-2xl bg-wa-chat-wallpaper p-4">
          <ChannelPost
            time="09:12"
            reactions={[
              ["❤️", 1200],
              ["👍", 340],
              ["😮", 12],
            ]}
          >
            Version 2.0 is out with dark mode and new shortcuts.
          </ChannelPost>
        </div>
      </div>
    </EmojiSpriteProvider>
  )
}
