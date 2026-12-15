import { MessageBubble, MessageContent, MessageGroup } from "@/registry/fastwa/ui/message-bubble"
import { ChatMessages, ChatPanel } from "@/registry/fastwa/ui/chat-panel"
import { DateDivider } from "@/registry/fastwa/ui/system-message"

export default function ChatPanelDemo() {
  return (
    <div className="flex h-80 w-full max-w-xl overflow-hidden rounded-2xl border">
      <ChatPanel>
        <ChatMessages>
          <DateDivider>Today</DateDivider>
          <MessageGroup>
            <MessageBubble direction="incoming" tail>
              <MessageContent time="09:12">The doodle comes from the WDS wallpaper 🎨</MessageContent>
            </MessageBubble>
            <MessageBubble direction="outgoing" tail className="mt-3">
              <MessageContent time="09:13">And it follows the light and dark theme.</MessageContent>
            </MessageBubble>
          </MessageGroup>
        </ChatMessages>
      </ChatPanel>
    </div>
  )
}
