import * as React from "react"
import { Slot } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Spinner } from "@/registry/fastwa/ui/spinner"

/**
 * WDS button: pill, 10% hover overlay drawn with
 * ::after, scale(.96) on press (.92 icon-only) over 120ms, 2px accent focus
 * ring. Disabled solid buttons turn into surface-highlight with disabled text;
 * the other variants fade to 38% and lose colour.
 */
const buttonVariants = cva(
  [
    "relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full text-sm leading-5 font-medium whitespace-nowrap select-none",
    "transition-transform duration-[120ms] ease-wa-press active:scale-[0.96] motion-reduce:transition-none motion-reduce:active:scale-100",
    "after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:rounded-[inherit] after:bg-current after:opacity-0 hover:after:opacity-10",
    "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    "disabled:pointer-events-none disabled:opacity-[0.38] disabled:grayscale",
    "aria-busy:pointer-events-none aria-busy:cursor-wait",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  ],
  {
    variants: {
      variant: {
        /** Solid accent. Primary call to action. */
        filled:
          "bg-primary text-primary-foreground after:bg-foreground disabled:bg-wa-highlight disabled:text-wa-disabled disabled:opacity-100 disabled:grayscale-0",
        /** Soft green container (accent-deemphasized). */
        tonal:
          "bg-wa-accent-deemphasized text-wa-accent-emphasized after:bg-primary",
        /** Neutral container (surface-highlight). */
        gray: "bg-wa-highlight text-wa-action after:bg-foreground",
        /** 1px outline, accent label. */
        outline:
          "bg-transparent text-wa-action-emphasized ring-1 ring-input ring-inset after:bg-primary",
        /** Text button with accent label. */
        borderless: "bg-transparent text-wa-action-emphasized after:bg-primary",
        /** Icon-only toolbar button (headers, composer, nav). */
        ghost: "bg-transparent text-wa-action",
        /** Destructive solid. */
        destructive:
          "bg-destructive text-primary-foreground after:bg-foreground disabled:bg-wa-highlight disabled:text-wa-disabled disabled:opacity-100 disabled:grayscale-0",
        /** Destructive soft container. */
        "destructive-tonal":
          "bg-wa-negative-deemphasized text-wa-negative-emphasized after:bg-destructive",
        /** Neutral container, destructive label. */
        "destructive-gray":
          "bg-wa-highlight text-wa-negative-emphasized after:bg-foreground",
        /** 1px outline, destructive label. */
        "destructive-outline":
          "bg-transparent text-wa-negative-emphasized ring-1 ring-input ring-inset after:bg-destructive",
        /** Destructive text button. */
        "destructive-borderless":
          "bg-transparent text-wa-negative-emphasized after:bg-destructive",
        /** Over photos and video: white container. */
        media:
          "bg-white text-[#0a0a0a] after:bg-[#0a0a0a] focus-visible:-outline-offset-4 focus-visible:outline-[#0a0a0a] disabled:grayscale-0",
        /** Over photos and video: 60% black container. */
        "media-tonal":
          "bg-[#0a0a0a]/60 text-white focus-visible:-outline-offset-4 focus-visible:outline-white disabled:grayscale-0",
        /** Over photos and video: white outline. */
        "media-outline":
          "bg-transparent text-white ring-1 ring-white ring-inset drop-shadow-[0_0_2px_rgba(10,10,10,0.2)] focus-visible:-outline-offset-4 focus-visible:outline-white disabled:grayscale-0",
        /** Over photos and video: white label only. */
        "media-borderless":
          "bg-transparent text-white drop-shadow-[0_0_2px_rgba(10,10,10,0.2)] focus-visible:-outline-offset-4 focus-visible:outline-white disabled:grayscale-0",
      },
      size: {
        sm: "h-8 px-4 has-[>svg:first-child]:pl-3",
        default: "h-10 px-6 has-[>svg:first-child]:pl-4",
        lg: "h-14 px-7 has-[>svg:first-child]:pl-5",
        xl: "h-[68px] px-9 has-[>svg:first-child]:pl-[26px] [&_svg:not([class*='size-'])]:size-7",
        "icon-sm": "size-8 active:scale-[0.92]",
        icon: "size-10 active:scale-[0.92] [&_svg:not([class*='size-'])]:size-6",
        "icon-lg":
          "size-14 active:scale-[0.92] [&_svg:not([class*='size-'])]:size-6",
        "icon-xl":
          "size-[68px] active:scale-[0.92] [&_svg:not([class*='size-'])]:size-7",
      },
    },
    compoundVariants: [
      // Borderless labels keep tighter side paddings.
      {
        variant: ["borderless", "destructive-borderless", "media-borderless"],
        size: "default",
        className: "px-4 has-[>svg:first-child]:pl-3",
      },
      {
        variant: ["borderless", "destructive-borderless", "media-borderless"],
        size: "lg",
        className:
          "px-4 has-[>svg:first-child]:pr-5 has-[>svg:first-child]:pl-4",
      },
      {
        variant: ["borderless", "destructive-borderless", "media-borderless"],
        size: "xl",
        className: "px-[18px] has-[>svg:first-child]:pl-[18px]",
      },
    ],
    defaultVariants: {
      variant: "filled",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  loading = false,
  progress,
  children,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    /** Swaps the leading icon for a spinner and blocks presses. Ignored with `asChild`. */
    loading?: boolean
    /** 0-100: makes the loading spinner determinate. */
    progress?: number
  }) {
  const Comp = asChild ? Slot.Root : "button"
  const busy = loading && !asChild
  const iconOnly = size?.startsWith("icon")
  const media = variant?.startsWith("media")

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      aria-busy={busy || undefined}
      className={cn(
        buttonVariants({ variant, size }),
        // The label keeps its place; only a leading icon is replaced.
        busy && "[&>svg:not([data-slot=spinner])]:hidden",
        busy &&
          (media
            ? "bg-[#0a0a0a]/60 text-white"
            : "bg-wa-highlight text-foreground"),
        className
      )}
      {...props}
      onClick={busy ? (e) => e.preventDefault() : props.onClick}
    >
      {busy ? (
        <>
          <Spinner
            aria-hidden
            progress={progress}
            className={cn(
              "text-current",
              size === "icon" || size === "icon-lg" ? "size-6" : "size-5"
            )}
          />
          {!iconOnly && children}
        </>
      ) : (
        children
      )}
    </Comp>
  )
}

export { Button, buttonVariants }
