import { DateDivider, SystemMessage, UnreadDivider } from "@/registry/fastwa/ui/system-message"

export default function SystemMessageDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3 rounded-2xl bg-wa-chat-wallpaper p-4">
      <SystemMessage variant="e2e">
        Messages are end-to-end encrypted. No one outside of this chat can read or listen to them.
      </SystemMessage>
      <DateDivider>Today</DateDivider>
      <SystemMessage>Ana added Pedro</SystemMessage>
      <UnreadDivider>3 unread messages</UnreadDivider>
      <SystemMessage variant="business">This business uses a secure service to manage this chat.</SystemMessage>
    </div>
  )
}
