"use client"

import * as React from "react"
import {
  FlowChipsSelector,
  FlowFooter,
  FlowNavbar,
  FlowDrawer,
  FlowProgress,
  FlowRadioButtonsGroup,
  FlowScreen,
  FlowTextInput,
} from "@/registry/fastwa/ui/flow"
import {
  Avatar,
  AvatarFallback,
  getAvatarColor,
} from "@/registry/fastwa/ui/avatar"
import { toast } from "@/registry/fastwa/ui/toast"
import { initials, type Message, type NewMessage } from "./data"

/** Two-step flow in the side panel; sending it adds the response bubble. */
export function AppointmentFlow({
  message: m,
  onAnswer,
  onClose,
}: {
  message: Extract<Message, { kind: "flow" }>
  onAnswer: (m: NewMessage) => void
  onClose: () => void
}) {
  const [step, setStep] = React.useState(1)
  const [name, setName] = React.useState("")
  const [mode, setMode] = React.useState("person")
  const [days, setDays] = React.useState<string[]>([])
  const [tried, setTried] = React.useState(false)
  const modes = [
    { id: "person", title: "In person", description: "Room 3" },
    { id: "remote", title: "Remote", description: "Link sent by email" },
  ]
  const valid = step === 1 ? !!name.trim() : days.length > 0
  return (
    <FlowDrawer
      autoFocus
      onClose={onClose}
      aria-label={m.cta}
      className="border-l"
    >
      <FlowNavbar
        title={m.cta}
        onBack={step > 1 ? () => setStep(1) : undefined}
        onClose={onClose}
        onHelp={() => toast("Help would open here")}
        onReport={() => toast("Report would open here")}
      />
      <FlowProgress step={step} total={2} />
      <FlowScreen
        key={step}
        onSubmit={(e) => {
          e.preventDefault()
          setTried(!valid)
          if (!valid) return
          if (step === 1) return setStep(2)
          onAnswer({
            kind: "flowResponse",
            flowId: m.id,
            title: m.cta,
            answers: [
              { label: "Full name", value: name.trim() },
              {
                label: "How will you attend?",
                value: modes.find((x) => x.id === mode)!.title,
              },
              { label: "Days", value: days.join(", ") },
            ],
          })
          onClose()
        }}
        footer={
          <FlowFooter
            label={step === 1 ? "Continue" : "Send"}
            business={m.from}
            logo={
              <Avatar size="xs">
                <AvatarFallback color={getAvatarColor(m.from)}>
                  {initials(m.from)}
                </AvatarFallback>
              </Avatar>
            }
            learnMoreHref="https://example.com"
          />
        }
      >
        {step === 1 ? (
          <>
            <FlowTextInput
              label="Full name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={tried && !name.trim() ? "Enter your name" : undefined}
            />
            <FlowRadioButtonsGroup
              label="How will you attend?"
              options={modes}
              value={mode}
              onValueChange={setMode}
            />
          </>
        ) : (
          <FlowChipsSelector
            label="Days"
            options={["Thursday", "Friday", "Saturday"].map((d) => ({
              id: d,
              title: d,
            }))}
            value={days}
            onValueChange={setDays}
            min={1}
            error={
              tried && !days.length ? "Choose at least one day" : undefined
            }
          />
        )}
      </FlowScreen>
    </FlowDrawer>
  )
}
