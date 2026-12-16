"use client"

import * as React from "react"

import { Badge } from "@/registry/fastwa/ui/badge"
import { Button } from "@/registry/fastwa/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/registry/fastwa/ui/checkbox"
import { Chip } from "@/registry/fastwa/ui/chip"
import { Input } from "@/registry/fastwa/ui/input"
import { SearchInput } from "@/registry/fastwa/ui/search-input"
import { Switch } from "@/registry/fastwa/ui/switch"

export function UIElements() {
  const [query, setQuery] = React.useState("")
  return (
    <Card>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          <Button size="sm">Send</Button>
          <Button size="sm" variant="tonal">
            Reply
          </Button>
          <Button size="sm" variant="outline">
            Forward
          </Button>
        </div>
        <SearchInput
          value={query}
          onValueChange={setQuery}
          placeholder="Search or start a new chat"
        />
        <Input placeholder="Your name" />
        <div className="flex flex-wrap items-center gap-2">
          <Chip selected>All</Chip>
          <Chip>Unread</Chip>
          <Chip>Groups</Chip>
          <Badge>3</Badge>
          <Badge variant="muted">12</Badge>
        </div>
        <div className="flex items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-sm">
            <Checkbox shape="circle" defaultChecked /> Select
          </label>
          <label className="flex items-center gap-2 text-sm">
            Read receipts <Switch defaultChecked />
          </label>
        </div>
      </CardContent>
    </Card>
  )
}
