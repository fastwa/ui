import {
  TypingIndicator,
  TypingText,
} from "@/registry/fastwa/ui/typing-indicator"

export default function TypingIndicatorDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4 rounded-2xl bg-wa-chat-wallpaper p-4">
      <TypingIndicator />
      <TypingText />
    </div>
  )
}
