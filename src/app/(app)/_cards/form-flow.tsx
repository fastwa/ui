"use client"

import * as React from "react"

import { Button } from "@/registry/fastwa/ui/button"
import { Card } from "@/components/ui/card"
import {
  FlowChipsSelector,
  FlowFooter,
  FlowNavbar,
  FlowDrawer,
  FlowProgress,
  FlowRadioButtonsGroup,
  FlowScreen,
} from "@/registry/fastwa/ui/flow"
import { IcCheckCircleFilled } from "@/registry/fastwa/icons/ic-check-circle-filled"

const services = [
  {
    id: "cut",
    title: "Haircut",
    description: "Wash included",
    metadata: "$35",
  },
  {
    id: "color",
    title: "Coloring",
    description: "Roots or full length",
    metadata: "$90",
  },
]
const times = ["09:00", "10:30", "14:00"].map((title) => ({ id: title, title }))

export function FormFlow() {
  const [step, setStep] = React.useState(1)
  const [service, setService] = React.useState("cut")
  const [time, setTime] = React.useState<string[]>([])
  return (
    <Card className="gap-0 overflow-hidden py-0">
      <FlowDrawer className="h-[400px]">
        <FlowNavbar
          title="Book an appointment"
          onBack={step === 2 ? () => setStep(step - 1) : undefined}
        />
        <FlowProgress step={Math.min(step, 2)} total={2} />
        {step < 3 ? (
          <FlowScreen
            key={step}
            onSubmit={(e) => {
              e.preventDefault()
              setStep(step + 1)
            }}
            footer={
              <FlowFooter
                label={step === 1 ? "Continue" : "Book"}
                disabled={step === 2 && !time.length}
                business="Studio Nove"
              />
            }
          >
            {step === 1 ? (
              <FlowRadioButtonsGroup
                label="Service"
                options={services}
                value={service}
                onValueChange={setService}
              />
            ) : (
              <FlowChipsSelector
                label="Time"
                options={times}
                value={time}
                onValueChange={setTime}
                max={1}
              />
            )}
          </FlowScreen>
        ) : (
          <div
            role="status"
            className="flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center"
          >
            <IcCheckCircleFilled className="size-10 text-primary" />
            <p className="text-base font-medium">Booked for {time[0]}</p>
            <p className="text-sm text-muted-foreground">
              {services.find((s) => s.id === service)?.title}
            </p>
            <Button
              size="sm"
              variant="outline"
              className="mt-2"
              onClick={() => {
                setStep(1)
                setTime([])
              }}
            >
              Book another
            </Button>
          </div>
        )}
      </FlowDrawer>
    </Card>
  )
}
