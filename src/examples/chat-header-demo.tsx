import { IcCall } from "@/registry/fastwa/icons/ic-call"
import { IcSearch } from "@/registry/fastwa/icons/ic-search"
import { IcVideocam } from "@/registry/fastwa/icons/ic-videocam"
import { IcGroupFilled } from "@/registry/fastwa/icons/ic-group-filled"

import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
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
            <IcGroupFilled />
          </AvatarFallback>
        </Avatar>
        <ChatHeaderInfo>
          <ChatHeaderTitle>Product Team</ChatHeaderTitle>
          <ChatHeaderSubtitle>Ana, Pedro, You</ChatHeaderSubtitle>
        </ChatHeaderInfo>
        <ChatHeaderActions>
          <Button variant="ghost" size="icon" aria-label="Video call">
            <IcVideocam />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Voice call">
            <IcCall />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Search">
            <IcSearch />
          </Button>
        </ChatHeaderActions>
      </ChatHeader>
    </div>
  )
}
