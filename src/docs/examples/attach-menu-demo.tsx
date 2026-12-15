"use client"

import { Plus } from "lucide-react"

import { AttachMenu } from "@/registry/fastwa/ui/attach-menu"
import { Button } from "@/registry/fastwa/ui/button"
import { Toaster, toast } from "@/registry/fastwa/ui/toast"

export default function AttachMenuDemo() {
  return (
    <>
      <AttachMenu onSelect={(option) => toast(`Selected: ${option}`)}>
        <Button variant="gray" size="icon" aria-label="Attach">
          <Plus />
        </Button>
      </AttachMenu>
      <Toaster />
    </>
  )
}
