import {
  MessageAuthor,
  MessageBubble,
  MessageContent,
  MessageGroup,
  MessageQuote,
  MessageReactions,
} from "@/registry/fastwa/ui/message-bubble"

export default function MessageBubbleDemo() {
  return (
    <div className="w-full max-w-md rounded-2xl bg-wa-chat-wallpaper p-4">
      <MessageGroup>
        <MessageBubble direction="incoming" tail>
          <MessageAuthor className="text-wa-avatar-pink-foreground">Ana</MessageAuthor>
          <MessageContent time="10:40">Just pushed the new prototype 🚀</MessageContent>
          <MessageReactions count={2}>❤️👍</MessageReactions>
        </MessageBubble>
        <MessageBubble direction="outgoing" tail className="mt-3">
          <MessageQuote author="Ana">Just pushed the new prototype 🚀</MessageQuote>
          <MessageContent time="10:41" status="read">
            Looks great! I&apos;ll review it today.
          </MessageContent>
        </MessageBubble>
      </MessageGroup>
    </div>
  )
}
