"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Spinner } from "@/registry/fastwa/ui/spinner"

const avatarVariants = cva(
  "relative flex shrink-0 overflow-visible rounded-full",
  {
    variants: {
      size: {
        xs: "size-6 text-[10px]",
        sm: "size-8 text-xs",
        default: "size-10 text-sm",
        md: "size-[49px] text-base",
        lg: "size-20 text-2xl",
        xl: "size-[200px] text-6xl",
      },
      shape: {
        circle: "",
        /** Communities use a rounded square. */
        square: "rounded-[28%] [&>*]:rounded-[inherit]",
      },
      ring: {
        none: "",
        /** Unseen status update. */
        status:
          "outline-2 outline-offset-2 outline-wa-activity",
        /** All status updates seen. */
        seen: "outline-2 outline-offset-2 outline-wa-status-seen",
      },
    },
    defaultVariants: { size: "default", ring: "none", shape: "circle" },
  }
)

const avatarColors = {
  brown: "bg-wa-avatar-brown text-wa-avatar-brown-foreground",
  cobalt: "bg-wa-avatar-cobalt text-wa-avatar-cobalt-foreground",
  gray: "bg-wa-avatar-gray text-wa-avatar-gray-foreground",
  green: "bg-wa-avatar-green text-wa-avatar-green-foreground",
  orange: "bg-wa-avatar-orange text-wa-avatar-orange-foreground",
  pink: "bg-wa-avatar-pink text-wa-avatar-pink-foreground",
  purple: "bg-wa-avatar-purple text-wa-avatar-purple-foreground",
  red: "bg-wa-avatar-red text-wa-avatar-red-foreground",
  "sky-blue": "bg-wa-avatar-sky-blue text-wa-avatar-sky-blue-foreground",
  teal: "bg-wa-avatar-teal text-wa-avatar-teal-foreground",
  yellow: "bg-wa-avatar-yellow text-wa-avatar-yellow-foreground",
} as const

type AvatarColor = keyof typeof avatarColors

const colorKeys = Object.keys(avatarColors) as AvatarColor[]

/** Stable color for a contact, derived from its id or name. */
function getAvatarColor(seed: string): AvatarColor {
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0
  }
  return colorKeys[Math.abs(hash) % colorKeys.length]
}

function Avatar({
  className,
  size,
  ring,
  shape,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> &
  VariantProps<typeof avatarVariants>) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-shape={shape ?? "circle"}
      className={cn(avatarVariants({ size, ring, shape }), className)}
      {...props}
    />
  )
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        "aspect-square size-full rounded-full object-cover shadow-[inset_0_0_0_1px] shadow-wa-badge-muted",
        className
      )}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  color = "gray",
  children,
  ...props
}: Omit<React.ComponentProps<typeof AvatarPrimitive.Fallback>, "color"> & {
  color?: AvatarColor
}) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full font-medium uppercase [&_svg]:size-[55%]",
        avatarColors[color],
        className
      )}
      {...props}
    >
      {children ?? <DefaultPersonIcon />}
    </AvatarPrimitive.Fallback>
  )
}

/** Small dot in the bottom-right corner (online, unread status...). */
function AvatarIndicator({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-indicator"
      className={cn(
        "absolute right-0 bottom-0 size-[28%] min-h-2 min-w-2 rounded-full border-2 border-background bg-wa-activity",
        className
      )}
      {...props}
    />
  )
}

/** WAWebAvatarSpinner: ring spinner over an avatar while the photo loads. */
function AvatarLoading({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      role="status"
      aria-label="Loading photo"
      data-slot="avatar-loading"
      className={cn("absolute inset-0 flex items-center justify-center rounded-[inherit] bg-black/30", className)}
      {...props}
    >
      <Spinner aria-hidden role="presentation" track className="size-1/2 text-white" />
    </span>
  )
}

function DefaultPersonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2c-3.67 0-8 1.83-8 4.5V20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1.5c0-2.67-4.33-4.5-8-4.5Z" />
    </svg>
  )
}

/**
 * Fallback for a group without a photo (ic-group-filled). Use it as the
 * AvatarFallback child; it renders at 45% of the avatar like the web client
 * (18px in a 40px avatar).
 */
function AvatarGroupIcon({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn("!size-[45%]", className)} {...props}>
      <path d="M1 17.2c0-.57.15-1.09.44-1.56a2.9 2.9 0 0 1 1.16-1.09 13.76 13.76 0 0 1 9.65-1.16c1.07.26 2.12.64 3.15 1.16.48.25.87.61 1.16 1.09.3.47.44 1 .44 1.56v.8c0 .55-.2 1.02-.59 1.41-.39.4-.86.59-1.41.59H3c-.55 0-1.02-.2-1.41-.59-.4-.39-.59-.86-.59-1.41v-.8ZM18.45 20a3.65 3.65 0 0 0 .55-2v-1a4 4 0 0 0-.61-2.11 5.4 5.4 0 0 0-1.74-1.74 12.61 12.61 0 0 1 4.5 1.4c.6.33 1.06.7 1.38 1.11.31.41.47.86.47 1.34v1c0 .55-.2 1.02-.59 1.41-.39.4-.86.59-1.41.59h-2.55ZM9 12a3.9 3.9 0 0 1-2.83-1.18A3.85 3.85 0 0 1 5 8c0-1.1.4-2.04 1.17-2.83A3.85 3.85 0 0 1 9 4c1.1 0 2.04.4 2.82 1.17A3.85 3.85 0 0 1 13 8c0 1.1-.4 2.04-1.18 2.82A3.85 3.85 0 0 1 9 12Zm10-4c0 1.1-.4 2.04-1.18 2.82a3.85 3.85 0 0 1-3.52 1.12 6.13 6.13 0 0 1-.7-.14A5.95 5.95 0 0 0 15 8a5.76 5.76 0 0 0-1.4-3.8c.23-.08.47-.14.7-.16.23-.03.47-.04.7-.04 1.1 0 2.04.4 2.82 1.17A3.85 3.85 0 0 1 19 8Z" />
    </svg>
  )
}

/**
 * Group-call photo (WAWebMultiParticipantCallImage): a circle on
 * background-wash-plain split by a 1px seam. Two people share it left/right;
 * with three or more the first takes the left half and the next two the
 * right quarters. Children fill their tile (pass AvatarImage/AvatarFallback
 * content or any element).
 */
function AvatarSplit({
  className,
  size = 49,
  children,
  style,
  ...props
}: React.ComponentProps<"div"> & { size?: number }) {
  const tiles = React.Children.toArray(children).slice(0, 3)
  const tile = "absolute overflow-hidden [&>*]:!size-full [&>*]:!rounded-none"
  return (
    <div
      data-slot="avatar-split"
      className={cn("relative shrink-0 overflow-hidden rounded-full bg-wa-wash", className)}
      style={{ width: size, height: size, ...style }}
      {...props}
    >
      {tiles.length === 1 && <div className={cn(tile, "inset-0")}>{tiles[0]}</div>}
      {tiles.length >= 2 && <div className={cn(tile, "top-0 left-0 h-full w-[calc(50%-.5px)]")}>{tiles[0]}</div>}
      {tiles.length === 2 && <div className={cn(tile, "top-0 right-0 h-full w-[calc(50%-.5px)]")}>{tiles[1]}</div>}
      {tiles.length === 3 && (
        <>
          <div className={cn(tile, "top-0 right-0 h-[calc(50%-.5px)] w-[calc(50%-.5px)]")}>{tiles[1]}</div>
          <div className={cn(tile, "right-0 bottom-0 h-[calc(50%-.5px)] w-[calc(50%-.5px)]")}>{tiles[2]}</div>
        </>
      )}
    </div>
  )
}

/**
 * Overlapping avatar stack (WAWebFacePile): each face overlaps the previous
 * by 7px with a ring in the surface colour; extra people collapse into a
 * "+N" pill.
 */
function FacePile({
  className,
  children,
  max = 3,
  size = 24,
  ...props
}: React.ComponentProps<"div"> & { max?: number; size?: number }) {
  const items = React.Children.toArray(children)
  const extra = items.length - max
  return (
    <div data-slot="face-pile" className={cn("flex items-center ps-[7px]", className)} {...props}>
      {items.slice(0, max).map((c, i) => (
        <span key={i} className="-ms-[7px] rounded-full ring-2 ring-background [&>*]:!size-full" style={{ width: size, height: size }}>
          {c}
        </span>
      ))}
      {extra > 0 && (
        <span
          className="-ms-[7px] flex items-center justify-center rounded-full bg-wa-wash px-1.5 text-muted-foreground ring-2 ring-background"
          style={{ height: size, minWidth: size, fontSize: Math.round(size * 0.45) }}
        >
          +{extra}
        </span>
      )}
    </div>
  )
}

export {
  AvatarLoading,
  Avatar,
  FacePile,
  AvatarSplit,
  AvatarImage,
  AvatarFallback,
  AvatarGroupIcon,
  AvatarIndicator,
  avatarVariants,
  getAvatarColor,
  type AvatarColor,
}
