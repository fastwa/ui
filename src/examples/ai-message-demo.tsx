"use client"

import * as React from "react"

import {
  AIDisclaimer,
  AIFeedback,
  AIFeedbackDialog,
  AIFileCard,
  AISources,
  AISuggestions,
  AITable,
  AITaskCard,
} from "@/registry/fastwa/ui/ai-message"
import { Button } from "@/registry/fastwa/ui/button"
import {
  MessageBubble,
  MessageContent,
} from "@/registry/fastwa/ui/message-bubble"

export default function AiMessageDemo() {
  const [prompt, setPrompt] = React.useState(
    "Compare trains and buses from Lisbon to Porto"
  )
  const [vote, setVote] = React.useState<"good" | "bad">()
  const [reason, setReason] = React.useState("")
  const [asking, setAsking] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [progress, setProgress] = React.useState<number>()
  return (
    <div className="flex w-full max-w-xl flex-col gap-2 rounded-2xl bg-wa-chat-wallpaper p-5">
      <AIDisclaimer onLearnMore={() => {}} />
      <MessageBubble direction="outgoing" tail>
        <MessageContent time="09:40" status="read">
          {prompt}
        </MessageContent>
      </MessageBubble>
      <MessageBubble direction="incoming" tail className="w-[420px] max-w-full">
        <div className="flex flex-col gap-3 p-2.5">
          <p>The train is faster, and the bus is usually cheaper.</p>
          <AITable
            columns={["", "Train", "Bus"]}
            rows={[
              ["Time", "2 h 50 min", "3 h 30 min"],
              ["Price", "From €25", "From €9"],
              ["Departures", "Hourly", "Every 30 min"],
            ]}
          />
          <AITaskCard
            title="Checking tickets for Friday"
            state={stopped ? "stopped" : "running"}
            detail={stopped ? undefined : "Browser"}
            action={
              stopped ? undefined : (
                <Button
                  size="sm"
                  variant="borderless"
                  onClick={() => setStopped(true)}
                >
                  Stop
                </Button>
              )
            }
          />
          <AIFileCard
            name="Itinerary.pdf"
            meta="3 pages · PDF"
            progress={progress}
            onDownload={() => setProgress(45)}
            onCancel={() => setProgress(undefined)}
          />
          <AISources
            sources={[
              {
                title: "Timetables and fares",
                url: "https://example.com/trains",
              },
              {
                title: "Lisbon to Porto by bus",
                url: "https://example.org/bus",
              },
            ]}
          />
          <AIFeedback
            value={vote}
            onValueChange={(v) => {
              setVote(v)
              setAsking(v === "bad")
            }}
          />
        </div>
      </MessageBubble>
      <AISuggestions
        suggestions={["Which station is closer?", "Find a hotel in Porto"]}
        onSelect={setPrompt}
      />
      <AIFeedbackDialog
        open={asking}
        onOpenChange={setAsking}
        reason={reason}
        onReasonChange={setReason}
        onSubmit={() => {}}
      />
    </div>
  )
}
