import { MessageStatus } from "@/registry/fastwa/ui/message-status"

export default function MessageStatusDemo() {
  return (
    <div className="flex items-center gap-6 text-sm text-muted-foreground">
      {(["pending", "sent", "delivered", "read", "error"] as const).map((s) => (
        <span key={s} className="flex flex-col items-center gap-2">
          <MessageStatus status={s} />
          {s}
        </span>
      ))}
    </div>
  )
}
