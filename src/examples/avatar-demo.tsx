import { IcGroupFilled } from "@/registry/fastwa/icons/ic-group-filled"

import {
  Avatar,
  AvatarFallback,
  AvatarIndicator,
  type AvatarColor,
} from "@/registry/fastwa/ui/avatar"

const colors: AvatarColor[] = [
  "green",
  "teal",
  "sky-blue",
  "cobalt",
  "purple",
  "pink",
  "red",
  "orange",
  "yellow",
  "brown",
  "gray",
]

export default function AvatarDemo() {
  return (
    <div className="flex max-w-md flex-wrap items-center justify-center gap-3">
      {colors.map((color, i) => (
        <Avatar key={color} size="md">
          <AvatarFallback color={color}>
            {i % 3 ? String.fromCharCode(65 + i) + "M" : undefined}
          </AvatarFallback>
        </Avatar>
      ))}
      <Avatar size="md">
        <AvatarFallback color="cobalt">ON</AvatarFallback>
        <AvatarIndicator />
      </Avatar>
      <Avatar size="md">
        <AvatarFallback color="green">
          <IcGroupFilled />
        </AvatarFallback>
      </Avatar>
    </div>
  )
}
