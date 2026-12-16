"use client"

import * as React from "react"

import { Button } from "@/registry/fastwa/ui/button"
import { EMPTY_POLL, PollComposer } from "@/registry/fastwa/ui/poll-composer"
import { Toaster, toast } from "@/registry/fastwa/ui/toast"

export default function PollComposerDemo() {
  const [open, setOpen] = React.useState(false)
  const [poll, setPoll] = React.useState(EMPTY_POLL)
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Create poll
      </Button>
      <PollComposer
        open={open}
        onOpenChange={setOpen}
        value={poll}
        onValueChange={setPoll}
        onSubmit={(poll) =>
          toast(`Poll: ${poll.question} (${poll.options.length} options)`)
        }
      />
      <Toaster />
    </>
  )
}
