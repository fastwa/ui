"use client"

import * as React from "react"

import {
  FlowCheckboxGroup,
  FlowChipsSelector,
  FlowDropdown,
  FlowFooter,
  FlowMediaPicker,
  FlowNavbar,
  FlowOptIn,
  FlowDrawer,
  FlowProgress,
  FlowRadioButtonsGroup,
  FlowResponseMessage,
  FlowResponseView,
  FlowScreen,
  FlowText,
  FlowTextArea,
  FlowTextInput,
  type FlowUpload,
} from "@/registry/fastwa/ui/flow"
import { InteractiveMessage } from "@/registry/fastwa/ui/interactive-message"

const services = [
  {
    id: "cut",
    title: "Haircut",
    description: "Wash and finish included",
    metadata: "$35",
  },
  {
    id: "color",
    title: "Coloring",
    description: "Roots or full length",
    metadata: "$90",
  },
  { id: "spa", title: "Hair spa", metadata: "$50", disabled: true },
]
const extras = ["Beard trim", "Scalp massage", "Hydration"].map((title) => ({
  id: title,
  title,
}))
const times = ["09:00", "10:30", "14:00", "16:30"].map((title) => ({
  id: title,
  title,
}))
const units = [
  { id: "center", title: "Downtown" },
  { id: "north", title: "North side" },
]

export default function FlowDemo() {
  const [step, setStep] = React.useState(1)
  const [name, setName] = React.useState("")
  const [unit, setUnit] = React.useState("")
  const [service, setService] = React.useState("cut")
  const [extra, setExtra] = React.useState<string[]>([])
  const [time, setTime] = React.useState<string[]>([])
  const [note, setNote] = React.useState("")
  const [files, setFiles] = React.useState<FlowUpload[]>([])
  const [terms, setTerms] = React.useState(false)
  const [tried, setTried] = React.useState(false)

  const valid = [!!name.trim() && !!unit, time.length === 1, terms][step - 1]
  const next = (e: React.FormEvent) => {
    e.preventDefault()
    setTried(!valid)
    if (valid) setStep((s) => s + 1)
  }

  if (step > 3)
    return (
      <div className="flex w-full max-w-xl flex-col gap-4">
        <div className="flex flex-col rounded-2xl bg-wa-chat-wallpaper p-5">
          <InteractiveMessage direction="outgoing" tail>
            <FlowResponseMessage
              title="Book an appointment"
              time="10:12"
              status="read"
              onClick={() => setStep(1)}
            />
          </InteractiveMessage>
        </div>
        <FlowResponseView
          answers={[
            { label: "Name", value: name },
            {
              label: "Service",
              value: services.find((s) => s.id === service)?.title,
            },
            { label: "Time", value: time.join(", ") },
            ...(note ? [{ label: "Notes", value: note }] : []),
          ]}
        />
      </div>
    )

  return (
    <FlowDrawer className="h-[680px] max-w-[420px] rounded-2xl border">
      <FlowNavbar
        title="Book an appointment"
        onBack={step > 1 ? () => setStep(step - 1) : undefined}
        onClose={() => setStep(1)}
        onHelp={() => {}}
        onReport={() => {}}
      />
      <FlowProgress step={step} total={3} />
      <FlowScreen
        key={step}
        onSubmit={next}
        footer={
          <FlowFooter
            label={step === 3 ? "Send" : "Continue"}
            leftCaption={step === 3 ? "Total" : undefined}
            rightCaption={
              step === 3
                ? services.find((s) => s.id === service)?.metadata
                : undefined
            }
            business="Studio Nove"
            learnMoreHref="https://example.com"
          />
        }
      >
        {step === 1 && (
          <>
            <FlowText variant="heading">Your details</FlowText>
            <FlowTextInput
              label="Full name"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={tried && !name.trim() ? "Enter your name" : undefined}
            />
            <FlowDropdown
              label="Location"
              required
              options={units}
              value={unit}
              onValueChange={setUnit}
              error={tried && !unit ? "Choose a location" : undefined}
            />
            <FlowRadioButtonsGroup
              label="Service"
              options={services}
              value={service}
              onValueChange={setService}
            />
          </>
        )}
        {step === 2 && (
          <>
            <FlowTextInput
              label="Date"
              type="date"
              required
              helperText="We open Monday to Saturday"
            />
            <FlowChipsSelector
              label="Time"
              options={times}
              value={time}
              onValueChange={setTime}
              max={1}
              error={tried && !time.length ? "Choose a time" : undefined}
            />
            <FlowCheckboxGroup
              label="Extras"
              options={extras}
              value={extra}
              onValueChange={setExtra}
              max={2}
            />
          </>
        )}
        {step === 3 && (
          <>
            <FlowTextArea
              label="Notes"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={200}
            />
            <FlowMediaPicker
              label="Reference photo"
              description="Up to 2 photos. Max size: 10 MB."
              files={files}
              max={2}
              onPick={(picked) =>
                setFiles((f) => [
                  ...f,
                  ...picked.map((p) => ({
                    id: crypto.randomUUID(),
                    name: p.name,
                    size: `${(p.size / 1e6).toFixed(1)} MB`,
                  })),
                ])
              }
              onRemove={(id) => setFiles((f) => f.filter((x) => x.id !== id))}
            />
            <FlowOptIn
              checked={terms}
              onCheckedChange={(c) => setTerms(c === true)}
              onReadMore={() => {}}
              error={tried && !terms ? "Accept to continue" : undefined}
            >
              I agree to the cancellation policy.
            </FlowOptIn>
          </>
        )}
      </FlowScreen>
    </FlowDrawer>
  )
}
