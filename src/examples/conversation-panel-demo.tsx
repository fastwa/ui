import {
  MessageBubble,
  MessageContent,
  MessageGroup,
} from "@/registry/fastwa/ui/message-bubble"
import {
  ConversationMsgs,
  ConversationPanel,
} from "@/registry/fastwa/ui/conversation-panel"
import { MessageDateMarker } from "@/registry/fastwa/ui/message-notification"

export default function ConversationPanelDemo() {
  return (
    <div className="flex h-80 w-full max-w-xl overflow-hidden rounded-2xl border">
      <ConversationPanel>
        <ConversationMsgs>
          <MessageDateMarker>Today</MessageDateMarker>
          <MessageGroup>
            <MessageBubble direction="incoming" tail>
              <MessageContent time="09:12">
                The doodle comes from the WDS wallpaper 🎨
              </MessageContent>
            </MessageBubble>
            <MessageBubble direction="outgoing" tail>
              <MessageContent time="09:13">
                And it follows the light and dark theme.
              </MessageContent>
            </MessageBubble>
          </MessageGroup>
        </ConversationMsgs>
      </ConversationPanel>
    </div>
  )
}
