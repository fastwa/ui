"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { IcPersonFilled } from "@/registry/fastwa/icons/ic-person-filled"
import { Spinner } from "@/registry/fastwa/ui/spinner"

const avatarVariants = cva(
  // The .5px outline sits over the photo and the placeholder alike.
  "relative flex shrink-0 overflow-visible rounded-full after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border-[.5px] after:border-black/10 dark:after:border-white/10",
  {
    variants: {
      size: {
        xs: "size-6 text-[10px]",
        sm: "size-8 text-[13px]",
        default: "size-10 text-[17px]",
        md: "size-[49px] text-xl",
        lg: "size-20 text-[33px]",
        xl: "size-[200px] text-[82px]",
      },
      shape: {
        circle: "",
        /** Communities use a rounded square. */
        square: "rounded-[28%] [&>*]:rounded-[inherit]",
      },
    },
    defaultVariants: { size: "default", shape: "circle" },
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

/** Colors the web client hands out by id, in its order. Gray is never one of them. */
const colorKeys: AvatarColor[] = [
  "pink",
  "sky-blue",
  "yellow",
  "purple",
  "teal",
  "orange",
  "cobalt",
  "brown",
  "red",
  "green",
]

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
  shape,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> &
  VariantProps<typeof avatarVariants>) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-shape={shape ?? "circle"}
      className={cn(avatarVariants({ size, shape }), className)}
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
        "aspect-square size-full rounded-full object-cover",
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
        "flex size-full items-center justify-center rounded-full leading-none font-[545] uppercase [&_svg]:size-[45%]",
        avatarColors[color],
        className
      )}
      {...props}
    >
      {children ?? <IcPersonFilled />}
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

/** Ring spinner over an avatar while the photo loads. */
function AvatarSpinner({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      role="status"
      aria-label="Loading photo"
      data-slot="avatar-spinner"
      className={cn(
        "absolute inset-0 flex items-center justify-center rounded-[inherit] bg-black/30",
        className
      )}
      {...props}
    >
      <Spinner
        aria-hidden
        role="presentation"
        track
        className="size-1/2 text-white"
      />
    </span>
  )
}

/**
 * Group-call photo: a circle on
 * background-wash-plain split by a 1px seam. Two people share it left/right;
 * with three or more the first takes the left half and the next two the
 * right quarters. Children fill their tile (pass AvatarImage/AvatarFallback
 * content or any element).
 */
function MultiParticipantCallImage({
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
      data-slot="multi-participant-call-image"
      className={cn(
        "relative shrink-0 overflow-hidden rounded-full bg-wa-wash",
        className
      )}
      style={{ width: size, height: size, ...style }}
      {...props}
    >
      {tiles.length === 1 && (
        <div className={cn(tile, "inset-0")}>{tiles[0]}</div>
      )}
      {tiles.length >= 2 && (
        <div className={cn(tile, "top-0 left-0 h-full w-[calc(50%-.5px)]")}>
          {tiles[0]}
        </div>
      )}
      {tiles.length === 2 && (
        <div className={cn(tile, "top-0 right-0 h-full w-[calc(50%-.5px)]")}>
          {tiles[1]}
        </div>
      )}
      {tiles.length === 3 && (
        <>
          <div
            className={cn(
              tile,
              "top-0 right-0 h-[calc(50%-.5px)] w-[calc(50%-.5px)]"
            )}
          >
            {tiles[1]}
          </div>
          <div
            className={cn(
              tile,
              "right-0 bottom-0 h-[calc(50%-.5px)] w-[calc(50%-.5px)]"
            )}
          >
            {tiles[2]}
          </div>
        </>
      )}
    </div>
  )
}

/**
 * Overlapping avatar stack: each face overlaps the previous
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
    <div
      data-slot="face-pile"
      className={cn("flex items-center ps-[7px]", className)}
      {...props}
    >
      {items.slice(0, max).map((c, i) => (
        <span
          key={i}
          className="-ms-[7px] rounded-full ring-2 ring-background [&>*]:!size-full"
          style={{ width: size, height: size }}
        >
          {c}
        </span>
      ))}
      {extra > 0 && (
        <span
          className="-ms-[7px] flex items-center justify-center rounded-full bg-wa-wash px-1.5 text-muted-foreground ring-2 ring-background"
          style={{
            height: size,
            minWidth: size,
            fontSize: Math.round(size * 0.45),
          }}
        >
          +{extra}
        </span>
      )}
    </div>
  )
}

export {
  AvatarSpinner,
  Avatar,
  FacePile,
  MultiParticipantCallImage,
  AvatarImage,
  AvatarFallback,
  AvatarIndicator,
  avatarVariants,
  getAvatarColor,
  type AvatarColor,
}
