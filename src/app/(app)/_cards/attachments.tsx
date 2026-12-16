import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import MessageAttachmentsDemo from "@/examples/message-attachments-demo"

export function Attachments() {
  return (
    <Card className="overflow-hidden pb-0">
      <CardHeader>
        <CardTitle>Documents and polls</CardTitle>
        <CardDescription>
          Attachments that live inside the bubble.
        </CardDescription>
      </CardHeader>
      <div className="[&>div]:max-w-none [&>div]:rounded-none">
        <MessageAttachmentsDemo />
      </div>
    </Card>
  )
}
