import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import MessageNotificationDemo from "@/examples/message-notification-demo"

export function SystemMessages() {
  return (
    <Card className="overflow-hidden pb-0">
      <CardHeader>
        <CardTitle>System messages</CardTitle>
        <CardDescription>
          Encryption notice, date and unread dividers.
        </CardDescription>
      </CardHeader>
      <div className="[&>div]:max-w-none [&>div]:rounded-none">
        <MessageNotificationDemo />
      </div>
    </Card>
  )
}
