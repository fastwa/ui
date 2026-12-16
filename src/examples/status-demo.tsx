"use client"

import * as React from "react"

import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import {
  StatusListItem,
  StatusImageRing,
  StatusViewer,
  useStatusViewer,
  type StatusUpdate,
} from "@/registry/fastwa/ui/status"

const updates: StatusUpdate[] = [
  { id: "1", type: "text", text: "Good morning! ☀️", background: "#1daa61" },
  {
    id: "2",
    type: "text",
    text: "Sprint review at 3pm",
    background: "#5e47de",
  },
  { id: "3", type: "text", text: "Deploy done 🚀", background: "#c4532d" },
]

export default function StatusDemo() {
  const [viewing, setViewing] = React.useState(false)
  const [index, setIndex] = React.useState(0)
  const viewer = useStatusViewer()
  const avatar = (
    <Avatar>
      <AvatarFallback color="pink">MC</AvatarFallback>
    </Avatar>
  )
  return (
    <div className="flex w-full flex-col items-center gap-4">
      {viewing ? (
        <div className="h-[460px] w-full max-w-md overflow-hidden rounded-2xl">
          <StatusViewer
            updates={updates}
            index={index}
            onIndexChange={setIndex}
            state={viewer}
            author={
              <div className="flex items-center gap-3">
                {avatar}
                <span className="text-sm font-medium">Marina Costa</span>
              </div>
            }
            onClose={() => setViewing(false)}
            onEnd={() => setViewing(false)}
          />
        </div>
      ) : (
        <>
          <div className="flex items-center gap-4">
            <StatusImageRing total={1} seen={0}>
              {avatar}
            </StatusImageRing>
            <StatusImageRing total={4} seen={2}>
              {avatar}
            </StatusImageRing>
            <StatusImageRing total={3} seen={3}>
              {avatar}
            </StatusImageRing>
            <StatusImageRing total={2} closeFriends>
              {avatar}
            </StatusImageRing>
          </div>
          <div className="w-full max-w-md">
            <StatusListItem
              ring={<StatusImageRing total={3}>{avatar}</StatusImageRing>}
              name="Marina Costa"
              time="Today at 09:12"
              onClick={() => {
                setIndex(0)
                setViewing(true)
              }}
            />
          </div>
        </>
      )}
    </div>
  )
}
