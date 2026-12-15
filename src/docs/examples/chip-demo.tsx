"use client"

import * as React from "react"
import { Plus } from "lucide-react"

import { Chip } from "@/registry/fastwa/ui/chip"

const filters = ["All", "Unread", "Favorites", "Groups"]

export default function ChipDemo() {
  const [active, setActive] = React.useState("All")
  return (
    <div className="flex flex-wrap items-center gap-2">
      {filters.map((f) => (
        <Chip key={f} selected={active === f} onClick={() => setActive(f)}>
          {f}
        </Chip>
      ))}
      <Chip aria-label="Add list">
        <Plus />
      </Chip>
    </div>
  )
}
