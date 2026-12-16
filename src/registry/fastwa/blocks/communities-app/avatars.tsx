"use client"

import { IcGroupFilled } from "@/registry/fastwa/icons/ic-group-filled"
import { IcCampaignMegaphone } from "@/registry/fastwa/icons/ic-campaign-megaphone"
import { IcGroup } from "@/registry/fastwa/icons/ic-group"
import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import { cn } from "@/lib/utils"
import { type Community } from "./data"

export function CommunityAvatar({
  c,
  size = "md",
}: {
  c: Community
  size?: "md" | "lg"
}) {
  return (
    <Avatar size={size} shape="square">
      <AvatarFallback color={c.color}>{c.initials}</AvatarFallback>
    </Avatar>
  )
}

export function GroupAvatar({ size = "default" }: { size?: "default" | "md" }) {
  return (
    <Avatar size={size}>
      <AvatarFallback color="gray">
        <IcGroupFilled />
      </AvatarFallback>
    </Avatar>
  )
}

/** Community NUX artwork: a rounded community tile with its groups (stand-in for the captured raster). */
export function CommunityIllustration({ className }: { className?: string }) {
  return (
    <div className={cn("relative aspect-[4/3]", className)} aria-hidden>
      <div className="absolute inset-[12%_22%] flex items-center justify-center rounded-[28%] bg-wa-accent-deemphasized text-wa-accent-emphasized">
        <IcGroup className="size-1/2" />
      </div>
      <div className="absolute top-[4%] left-[6%] flex size-[30%] items-center justify-center rounded-full bg-wa-avatar-purple text-wa-avatar-purple-foreground">
        <IcGroup className="size-1/2" />
      </div>
      <div className="absolute right-[6%] bottom-[4%] flex size-[30%] items-center justify-center rounded-full bg-wa-avatar-orange text-wa-avatar-orange-foreground">
        <IcCampaignMegaphone className="size-1/2" />
      </div>
    </div>
  )
}
