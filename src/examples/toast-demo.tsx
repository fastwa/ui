"use client"

import { Button } from "@/registry/fastwa/ui/button"
import { Toaster, toast } from "@/registry/fastwa/ui/toast"

export default function ToastDemo() {
  return (
    <>
      <Button
        variant="tonal"
        onClick={() =>
          toast("Chat archived", {
            action: { label: "Undo", onClick: () => {} },
          })
        }
      >
        Archive chat
      </Button>
      <Toaster />
    </>
  )
}
