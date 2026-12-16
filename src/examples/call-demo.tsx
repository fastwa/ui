"use client"

import * as React from "react"

import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import {
  CallGrid,
  CallHeader,
  CallLogEntryCell,
  MessageNotificationCallLog,
  CallScreen,
  DefaultCallControls,
  IncomingCall,
  ParticipantTile,
} from "@/registry/fastwa/ui/call"
import { MessageBubble } from "@/registry/fastwa/ui/message-bubble"

export default function CallDemo() {
  const [muted, setMuted] = React.useState(false)
  const [cameraOff, setCameraOff] = React.useState(true)
  return (
    <div className="grid w-full gap-4 lg:grid-cols-2">
      <div className="flex flex-col gap-4">
        <div className="overflow-hidden rounded-2xl border py-2" role="list">
          <CallLogEntryCell
            avatar={
              <Avatar size="md">
                <AvatarFallback color="pink">MC</AvatarFallback>
              </Avatar>
            }
            name="Marina Costa"
            direction="incoming"
            type="video"
            time="10:12"
          />
          <CallLogEntryCell
            avatar={
              <Avatar size="md">
                <AvatarFallback color="cobalt">LA</AvatarFallback>
              </Avatar>
            }
            name="Lucas Almeida"
            direction="missed"
            time="09:40"
            count={2}
          />
        </div>
        <IncomingCall
          avatar={
            <Avatar>
              <AvatarFallback color="teal">RS</AvatarFallback>
            </Avatar>
          }
          name="Rafael Souza"
          type="voice"
        />
        <div className="rounded-2xl bg-wa-chat-wallpaper p-4">
          <MessageBubble direction="incoming" tail>
            <MessageNotificationCallLog
              direction="missed"
              type="voice"
              time="09:40"
              onCallBack={() => {}}
            />
          </MessageBubble>
        </div>
      </div>
      <div className="h-[360px] overflow-hidden rounded-2xl">
        <CallScreen>
          <CallHeader title="Product Team" status="04:12" />
          <CallGrid>
            <ParticipantTile
              name="Ana"
              speaking
              avatar={
                <Avatar size="lg">
                  <AvatarFallback color="pink">AN</AvatarFallback>
                </Avatar>
              }
            />
            <ParticipantTile
              name="You"
              muted={muted}
              avatar={
                <Avatar size="lg">
                  <AvatarFallback color="green">ME</AvatarFallback>
                </Avatar>
              }
            />
          </CallGrid>
          <DefaultCallControls
            muted={muted}
            cameraOff={cameraOff}
            onToggleMute={() => setMuted((m) => !m)}
            onToggleCamera={() => setCameraOff((c) => !c)}
            onEnd={() => {}}
          />
        </CallScreen>
      </div>
    </div>
  )
}
