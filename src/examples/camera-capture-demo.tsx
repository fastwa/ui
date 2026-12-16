"use client"

import * as React from "react"

import { Button } from "@/registry/fastwa/ui/button"
import { CameraCapture, useCamera } from "@/registry/fastwa/ui/camera-capture"

export default function CameraCaptureDemo() {
  const [open, setOpen] = React.useState(false)
  const [sent, setSent] = React.useState(false)
  const camera = useCamera({ enabled: open })
  if (!open)
    return (
      <div className="flex flex-col items-center gap-3">
        <Button
          onClick={() => {
            setSent(false)
            camera.restart()
            setOpen(true)
          }}
        >
          Open camera
        </Button>
        {sent && (
          <p role="status" className="text-sm text-muted-foreground">
            Photo sent
          </p>
        )}
      </div>
    )
  return (
    <CameraCapture
      state={camera}
      className="h-[520px] w-full max-w-xl rounded-2xl border"
      onClose={() => setOpen(false)}
      onSend={() => {
        setSent(true)
        setOpen(false)
      }}
    />
  )
}
