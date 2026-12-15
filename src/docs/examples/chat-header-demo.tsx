import { Phone, Search, Video } from "lucide-react"

import { Avatar, AvatarFallback, AvatarGroupIcon } from "@/registry/fastwa/ui/avatar"
import { Button } from "@/registry/fastwa/ui/button"
import {
  ChatHeader,
  ChatHeaderActions,
  ChatHeaderInfo,
  ChatHeaderSubtitle,
  ChatHeaderTitle,
} from "@/registry/fastwa/ui/chat-header"

export default function ChatHeaderDemo() {
  return (
    <div className="w-full max-w-xl overflow-hidden rounded-2xl border">
      <ChatHeader>
        <Avatar>
          <AvatarFallback color="teal">
            <AvatarGroupIcon />
          </AvatarFallback>
        </Avatar>
        <ChatHeaderInfo>
          <ChatHeaderTitle>Product Team</ChatHeaderTitle>
          <ChatHeaderSubtitle>Ana, Pedro, You</ChatHeaderSubtitle>
        </ChatHeaderInfo>
        <ChatHeaderActions>
          <Button variant="ghost" size="icon" aria-label="Video call"><Video /></Button>
          <Button variant="ghost" size="icon" aria-label="Voice call"><Phone /></Button>
          <Button variant="ghost" size="icon" aria-label="Search"><Search /></Button>
        </ChatHeaderActions>
      </ChatHeader>
    </div>
  )
}
