import { ScrollToBottom } from "@/registry/fastwa/ui/scroll-to-bottom"

export default function ScrollToBottomDemo() {
  return (
    <div className="relative h-40 w-full max-w-md rounded-2xl bg-wa-chat-wallpaper">
      <ScrollToBottom unread={2} />
    </div>
  )
}
