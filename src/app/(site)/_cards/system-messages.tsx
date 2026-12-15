import { Card, CardDescription, CardHeader, CardTitle } from "@/registry/fastwa/ui/card"
import SystemMessageDemo from "@/docs/examples/system-message-demo"

export function SystemMessages() {
  return (
    <Card className="overflow-hidden pb-0">
      <CardHeader>
        <CardTitle>System messages</CardTitle>
        <CardDescription>Encryption notice, date and unread dividers.</CardDescription>
      </CardHeader>
      <div className="[&>div]:max-w-none [&>div]:rounded-none">
        <SystemMessageDemo />
      </div>
    </Card>
  )
}
