"use client"

import * as React from "react"

import { Button } from "@/registry/fastwa/ui/button"
import { ReplyPreview } from "@/registry/fastwa/ui/reply-preview"

export default function ReplyPreviewDemo() {
  const [open, setOpen] = React.useState(true)
  return (
    <div className="w-full max-w-xl rounded-2xl bg-wa-chat-wallpaper p-3">
      {open ? (
        <ReplyPreview author="Ana" onClose={() => setOpen(false)}>
          Just pushed the new prototype 🚀
        </ReplyPreview>
      ) : (
        <Button variant="outline" onClick={() => setOpen(true)}>
          Reply again
        </Button>
      )}
    </div>
  )
}
