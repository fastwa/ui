"use client"

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { OrderDetails } from "@/registry/fastwa/ui/commerce"
import {
  InteractiveBody,
  InteractiveMessage,
  MessageBubbleAction,
  MessageBubbleActions,
  MessageBubbleCopyAction,
  useCopy,
} from "@/registry/fastwa/ui/interactive-message"

export function Order() {
  const { copied, copy } = useCopy()
  return (
    <Card className="overflow-hidden pb-0">
      <CardHeader>
        <CardTitle>Orders and payments</CardTitle>
        <CardDescription>
          Order details, Pix codes and status updates.
        </CardDescription>
      </CardHeader>
      <div className="bg-wa-chat-wallpaper p-4">
        <InteractiveMessage direction="incoming" tail>
          <OrderDetails
            orderId="4XK92"
            name="Stoneware mug"
            quantity={2}
            payWith="Pix"
            total="$36.00"
          />
          <InteractiveBody footer="Clay & Oak" time="11:12">
            Your order is ready for payment.
          </InteractiveBody>
          <MessageBubbleActions>
            <MessageBubbleAction>Review and pay</MessageBubbleAction>
            <MessageBubbleCopyAction
              copied={copied}
              onClick={() => copy("00020126pix-example")}
              copiedLabel="Pix code copied"
            >
              Copy Pix code
            </MessageBubbleCopyAction>
          </MessageBubbleActions>
        </InteractiveMessage>
      </div>
    </Card>
  )
}
