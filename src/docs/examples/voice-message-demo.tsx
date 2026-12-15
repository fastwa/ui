import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import { MessageBubble } from "@/registry/fastwa/ui/message-bubble"
import { MessageStatus } from "@/registry/fastwa/ui/message-status"
import { VoiceMessage } from "@/registry/fastwa/ui/voice-message"

export default function VoiceMessageDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2 rounded-2xl bg-wa-chat-wallpaper p-4">
      <MessageBubble direction="incoming" tail>
        <VoiceMessage
          duration={18}
          avatar={
            <Avatar size="md">
              <AvatarFallback color="pink">MC</AvatarFallback>
            </Avatar>
          }
          time="10:02"
        />
      </MessageBubble>
      <MessageBubble direction="outgoing" tail>
        <VoiceMessage
          duration={42}
          played
          avatar={
            <Avatar size="md">
              <AvatarFallback color="green">ME</AvatarFallback>
            </Avatar>
          }
          time="10:03"
          meta={<MessageStatus status="read" />}
        />
      </MessageBubble>
    </div>
  )
}
