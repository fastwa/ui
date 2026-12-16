"use client"

import * as React from "react"

import { Dialpad, DialpadMatch } from "@/registry/fastwa/ui/dialpad"

export default function DialpadDemo() {
  const [value, setValue] = React.useState("+55 11 9")
  return (
    <div className="h-[620px] w-full max-w-sm overflow-hidden rounded-2xl border">
      <Dialpad
        className="border-l-0"
        value={value}
        onValueChange={setValue}
        onBack={() => setValue("")}
      >
        {value.replace(/\D/g, "").length >= 6 ? (
          <DialpadMatch
            number={value}
            onVoiceCall={() => {}}
            onVideoCall={() => {}}
          />
        ) : undefined}
      </Dialpad>
    </div>
  )
}
