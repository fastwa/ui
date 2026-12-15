import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import { MentionSuggestions, PinnedMessageBar, SelectionToolbar } from "@/registry/fastwa/ui/chat-extras"

export default function ChatExtrasDemo() {
  return (
    <div className="w-full max-w-xl overflow-hidden rounded-2xl bg-wa-chat-wallpaper">
      <PinnedMessageBar total={2} current={0}>
        Sprint review at 3pm
      </PinnedMessageBar>
      <div className="h-10" />
      <MentionSuggestions
        items={[
          { id: "1", name: "Ana", subtitle: "+55 11 90000-0001", avatar: <Avatar><AvatarFallback color="pink">AN</AvatarFallback></Avatar> },
          { id: "2", name: "Pedro", subtitle: "+55 11 90000-0002", avatar: <Avatar><AvatarFallback color="cobalt">PE</AvatarFallback></Avatar> },
        ]}
      />
      <SelectionToolbar count={3} />
    </div>
  )
}
