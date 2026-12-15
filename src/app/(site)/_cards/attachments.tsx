import { Card, CardDescription, CardHeader, CardTitle } from "@/registry/fastwa/ui/card"
import MessageAttachmentsDemo from "@/docs/examples/message-attachments-demo"

export function Attachments() {
  return (
    <Card className="overflow-hidden pb-0">
      <CardHeader>
        <CardTitle>Documents and polls</CardTitle>
        <CardDescription>Attachments that live inside the bubble.</CardDescription>
      </CardHeader>
      <div className="[&>div]:max-w-none [&>div]:rounded-none">
        <MessageAttachmentsDemo />
      </div>
    </Card>
  )
}
