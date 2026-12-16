import {
  Avatar,
  AvatarFallback,
  AvatarIndicator,
} from "@/registry/fastwa/ui/avatar"
import { IncomingCall as IncomingCallCard } from "@/registry/fastwa/ui/call"

export function IncomingCall() {
  return (
    <IncomingCallCard
      className="w-full"
      type="video"
      name="Marina Costa"
      avatar={
        <Avatar size="md">
          <AvatarFallback color="pink">MC</AvatarFallback>
          <AvatarIndicator />
        </Avatar>
      }
    />
  )
}
