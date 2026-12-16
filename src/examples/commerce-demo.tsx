"use client"

import * as React from "react"

import {
  OrderDetails,
  OrderMessage,
  OrderStatusUpdateDrawer,
  OrderSummary,
  PaymentStatus,
  ProductCatalogListItem,
  CartQuantityControls,
} from "@/registry/fastwa/ui/commerce"
import {
  InteractiveBody,
  InteractiveMessage,
  MessageBubbleAction,
  MessageBubbleActions,
  MessageBubbleCopyAction,
  useCopy,
} from "@/registry/fastwa/ui/interactive-message"
import { art } from "./_art"

const products = [
  {
    id: "mug",
    name: "Stoneware mug",
    description: "350 ml, dishwasher safe",
    cents: 1800,
    image: art("#c4532d", 160, 160),
  },
  {
    id: "tray",
    name: "Walnut tray",
    description: "30 × 20 cm, oiled finish",
    cents: 4200,
    image: art("#855538", 160, 160),
  },
]
const money = (cents: number) => `$${(cents / 100).toFixed(2)}`

export default function CommerceDemo() {
  const [cart, setCart] = React.useState<Record<string, number>>({ mug: 2 })
  const [status, setStatus] = React.useState("Processing")
  const [nextStatus, setNextStatus] = React.useState(status)
  const [note, setNote] = React.useState("")
  const { copied, copy } = useCopy()
  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  const total = products.reduce(
    (sum, p) => sum + p.cents * (cart[p.id] ?? 0),
    0
  )
  return (
    <div className="grid w-full max-w-3xl gap-6 md:grid-cols-2">
      <div className="flex flex-col gap-2">
        {products.map((p) => (
          <ProductCatalogListItem
            key={p.id}
            image={p.image}
            name={p.name}
            description={p.description}
            price={money(p.cents)}
            trailing={
              <CartQuantityControls
                value={cart[p.id] ?? 0}
                onValueChange={(v) => setCart((c) => ({ ...c, [p.id]: v }))}
              />
            }
          />
        ))}
        <ProductCatalogListItem
          name="Linen napkins"
          description="Set of 4"
          price="$24.00"
          availability="Out of stock"
        />
        <ProductCatalogListItem name="Spring apron" hidden />
        <OrderSummary
          className="px-3 pt-2"
          lines={[
            { label: "Subtotal", value: money(total) },
            { label: "Shipping", value: "Free" },
          ]}
          total={money(total)}
        />
        <OrderStatusUpdateDrawer
          className="mt-4 px-3"
          current={status}
          statuses={["Processing", "Shipped", "Completed"]}
          status={nextStatus}
          onStatusChange={setNextStatus}
          note={note}
          onNoteChange={setNote}
          onSubmit={(u) => {
            setStatus(u.status)
            setNote("")
          }}
        />
      </div>
      <div className="flex flex-col gap-2 rounded-2xl bg-wa-chat-wallpaper p-4">
        <InteractiveMessage direction="outgoing" tail>
          <OrderMessage
            image={products[0].image}
            itemCount={count}
            total={money(total)}
          />
          <InteractiveBody time="11:10" status="read">
            Hi! I&apos;d like to order these.
          </InteractiveBody>
          <MessageBubbleActions>
            <MessageBubbleAction>View sent cart</MessageBubbleAction>
          </MessageBubbleActions>
        </InteractiveMessage>
        <InteractiveMessage direction="incoming" tail>
          <OrderDetails
            orderId="4XK92"
            image={products[0].image}
            name="Stoneware mug"
            itemCount={count}
            payWith="Pix"
            total={money(total)}
          />
          <InteractiveBody footer="Clay & Oak" time="11:12">
            Here is your order.{" "}
            <PaymentStatus status="pending" expiresIn="2 hours" />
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
        <InteractiveMessage direction="incoming">
          <OrderDetails
            paid
            orderId="4XK17"
            name="Walnut tray"
            total="$42.00"
          />
          <InteractiveBody time="11:20">
            Thanks, we received your payment.
          </InteractiveBody>
        </InteractiveMessage>
      </div>
    </div>
  )
}
