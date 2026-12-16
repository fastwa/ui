"use client"

import { IcGroupFilled } from "@/registry/fastwa/icons/ic-group-filled"
import {
  Avatar,
  AvatarFallback,
  MultiParticipantCallImage,
  getAvatarColor,
} from "@/registry/fastwa/ui/avatar"
import { GROUP_MEMBERS, initials } from "./data"

/** Call log photo: contact photo, or the split group-call photo. */
export function ContactAvatar({
  name,
  group,
  size = "md",
}: {
  name: string
  group?: boolean
  size?: "md" | "lg" | "xl"
}) {
  if (group && size === "md")
    return (
      <MultiParticipantCallImage size={49} aria-label={name}>
        {GROUP_MEMBERS.map((m) => (
          <Avatar key={m}>
            <AvatarFallback color={getAvatarColor(m)} className="text-xs">
              {m[0]}
            </AvatarFallback>
          </Avatar>
        ))}
      </MultiParticipantCallImage>
    )
  return (
    <Avatar size={size}>
      <AvatarFallback color={getAvatarColor(name)}>
        {group ? <IcGroupFilled /> : initials(name)}
      </AvatarFallback>
    </Avatar>
  )
}
