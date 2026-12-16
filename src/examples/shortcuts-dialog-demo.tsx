"use client"

import * as React from "react"

import { Button } from "@/registry/fastwa/ui/button"
import { ShortcutsDialog } from "@/registry/fastwa/ui/shortcuts-dialog"

export default function ShortcutsDialogDemo() {
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Keyboard shortcuts
      </Button>
      <ShortcutsDialog open={open} onOpenChange={setOpen} />
    </>
  )
}
