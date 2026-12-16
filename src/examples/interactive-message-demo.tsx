"use client"

import * as React from "react"
import { IcEvent } from "@/registry/fastwa/icons/ic-event"

import {
  InteractiveBody,
  InteractiveHeader,
  InteractiveMessage,
  InteractiveSummary,
  ListMsgModal,
  MessageBubbleAction,
  MessageBubbleActions,
  InteractiveMessageCarousel,
  InteractiveMessageCarouselCard,
  MessageBubbleCopyAction,
  MessageBubbleLinkAction,
  useCopy,
} from "@/registry/fastwa/ui/interactive-message"
import {
  MessageBubble,
  MessageContent,
  QuotedMsg,
} from "@/registry/fastwa/ui/message-bubble"
import { art } from "./_art"

const sections = [
  {
    title: "Delivery",
    rows: [
      { id: "express", title: "Express", description: "Today, $9.90" },
      { id: "standard", title: "Standard", description: "2 to 3 days, free" },
    ],
  },
  {
    title: "Pickup",
    rows: [{ id: "store", title: "In store", description: "Ready in 1 hour" }],
  },
]
const trips = [
  ["Lisbon", "#1daa61"],
  ["Kyoto", "#5e47de"],
  ["Salvador", "#c4532d"],
]

export default function InteractiveMessageDemo() {
  const [reply, setReply] = React.useState<string | null>(null)
  const [open, setOpen] = React.useState(false)
  const [choice, setChoice] = React.useState("")
  const { copied, copy } = useCopy()
  const [row, setRow] = React.useState<string | null>(null)
  return (
    <div className="flex w-full max-w-xl flex-col gap-2 rounded-2xl bg-wa-chat-wallpaper p-5">
      <InteractiveMessage direction="incoming" tail>
        <InteractiveHeader title="Confirm your appointment" />
        <InteractiveSummary
          icon={<IcEvent />}
          title="Haircut with Paula"
          description="Fri, Dec 18 at 3:00 PM"
        />
        <InteractiveBody footer="Studio Nove" time="10:02">
          Can you make it on Friday?
        </InteractiveBody>
        <MessageBubbleActions>
          {["Yes, confirm", "Reschedule"].map((r) => (
            <MessageBubbleAction
              key={r}
              kind="reply"
              disabled={reply === r}
              onClick={() => setReply(r)}
            >
              {r}
            </MessageBubbleAction>
          ))}
          <MessageBubbleAction kind="call">Call the studio</MessageBubbleAction>
        </MessageBubbleActions>
      </InteractiveMessage>
      {reply && (
        <MessageBubble direction="outgoing" tail>
          <QuotedMsg author="Studio Nove">Can you make it on Friday?</QuotedMsg>
          <MessageContent time="10:03" status="read">
            {reply}
          </MessageContent>
        </MessageBubble>
      )}
      <InteractiveMessage direction="incoming">
        <InteractiveBody footer="Pick one option" time="10:04">
          {row
            ? `Shipping: ${row}`
            : "How would you like to receive your order?"}
        </InteractiveBody>
        <MessageBubbleActions>
          <MessageBubbleAction kind="list" onClick={() => setOpen(true)}>
            Shipping options
          </MessageBubbleAction>
        </MessageBubbleActions>
      </InteractiveMessage>
      <ListMsgModal
        open={open}
        onOpenChange={setOpen}
        title="Shipping options"
        sections={sections}
        value={choice}
        onValueChange={setChoice}
        onSend={(id) =>
          setRow(
            sections.flatMap((s) => s.rows).find((r) => r.id === id)?.title ??
              null
          )
        }
      />
      <InteractiveMessage direction="incoming">
        <InteractiveHeader>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={art("#1b8755", 336, 150)} alt="" />
        </InteractiveHeader>
        <InteractiveBody footer="Valid until Sunday" time="10:06">
          20% off your next order with the code WELCOME20.
        </InteractiveBody>
        <MessageBubbleActions>
          <MessageBubbleCopyAction
            copied={copied}
            onClick={() => copy("WELCOME20")}
          >
            Copy code
          </MessageBubbleCopyAction>
          <MessageBubbleLinkAction href="https://example.com">
            Visit website
          </MessageBubbleLinkAction>
        </MessageBubbleActions>
      </InteractiveMessage>
      <InteractiveMessageCarousel>
        {trips.map(([name, color]) => (
          <InteractiveMessageCarouselCard key={name}>
            <InteractiveHeader>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={art(color, 336, 146)} alt="" />
            </InteractiveHeader>
            <InteractiveBody>
              {name}: 5 nights with breakfast included.
            </InteractiveBody>
            <MessageBubbleActions>
              <MessageBubbleAction kind="reply">See dates</MessageBubbleAction>
              <MessageBubbleLinkAction href="https://example.com">
                View package
              </MessageBubbleLinkAction>
            </MessageBubbleActions>
          </InteractiveMessageCarouselCard>
        ))}
      </InteractiveMessageCarousel>
    </div>
  )
}
