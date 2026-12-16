"use client"

import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import {
  MessageBubble,
  MessageContent,
} from "@/registry/fastwa/ui/message-bubble"
import {
  MessageInfoDrawer,
  MessageInfoItem,
  MessageInfoPreview,
  MessageInfoSection,
} from "@/registry/fastwa/ui/message-info-drawer"

export default function MessageInfoDrawerDemo() {
  return (
    <div className="h-[520px] w-full max-w-md overflow-hidden rounded-2xl border">
      <MessageInfoDrawer className="border-l-0" onClose={() => {}}>
        <MessageInfoPreview>
          <MessageBubble direction="outgoing" tail>
            <MessageContent time="10:41" status="read">
              Sprint review at 3pm 📅
            </MessageContent>
          </MessageBubble>
        </MessageInfoPreview>
        <MessageInfoSection status="read" title="Read by">
          <MessageInfoItem
            avatar={
              <Avatar>
                <AvatarFallback color="pink">AN</AvatarFallback>
              </Avatar>
            }
            name="Ana"
            time="Today at 10:43"
          />
          <MessageInfoItem
            avatar={
              <Avatar>
                <AvatarFallback color="cobalt">PE</AvatarFallback>
              </Avatar>
            }
            name="Pedro"
            time="Today at 10:50"
          />
          <MessageInfoItem
            avatar={
              <Avatar>
                <AvatarFallback color="teal" />
              </Avatar>
            }
            name="~ Rafa"
            time="Today at 11:02"
            trailing="+55 11 90000-0000"
          />
        </MessageInfoSection>
        <MessageInfoSection status="delivered" title="Delivered to">
          <MessageInfoItem
            avatar={
              <Avatar>
                <AvatarFallback color="purple">BE</AvatarFallback>
              </Avatar>
            }
            name="Beatriz"
            time="Today at 10:41"
          />
        </MessageInfoSection>
      </MessageInfoDrawer>
    </div>
  )
}
