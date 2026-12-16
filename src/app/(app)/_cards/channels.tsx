"use client"

import * as React from "react"

import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { ChannelSuggestion } from "@/registry/fastwa/ui/channel"

const channels = [
  {
    name: "Design System",
    initials: "DS",
    color: "purple",
    followers: "12.4K followers",
  },
  {
    name: "Tech News",
    initials: "TN",
    color: "teal",
    followers: "89K followers",
  },
  {
    name: "City Guide",
    initials: "CG",
    color: "orange",
    followers: "3.1K followers",
  },
] as const

export function Channels() {
  const [following, setFollowing] = React.useState<string[]>(["Tech News"])
  return (
    <Card className="gap-2 pb-2">
      <CardHeader>
        <CardTitle>Find channels to follow</CardTitle>
      </CardHeader>
      <div className="px-2">
        {channels.map((c) => (
          <ChannelSuggestion
            key={c.name}
            avatar={
              <Avatar>
                <AvatarFallback color={c.color}>{c.initials}</AvatarFallback>
              </Avatar>
            }
            name={c.name}
            verified
            followers={c.followers}
            following={following.includes(c.name)}
            onFollow={() =>
              setFollowing((f) =>
                f.includes(c.name)
                  ? f.filter((n) => n !== c.name)
                  : [...f, c.name]
              )
            }
          />
        ))}
      </div>
    </Card>
  )
}
