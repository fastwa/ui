import * as React from "react"
import { Slot } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * WDS button: pill shaped, a 10% hover overlay drawn with ::after, 38% +
 * grayscale when disabled and a 2px accent focus ring offset by 2px.
 */
const buttonVariants = cva(
  [
    "relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full font-medium whitespace-nowrap select-none",
    "transition-[transform,background-color,color] duration-150 ease-wa-standard active:scale-[0.97]",
    "after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:rounded-[inherit] after:bg-current after:opacity-0 after:transition-opacity hover:after:opacity-10",
    "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    "disabled:pointer-events-none disabled:opacity-40 disabled:grayscale",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  ],
  {
    variants: {
      variant: {
        /** Solid accent. Primary call to action. */
        filled: "bg-primary text-primary-foreground after:bg-foreground",
        /** Soft green container (accent-deemphasized). */
        tonal:
          "bg-wa-accent-deemphasized text-wa-accent-emphasized after:bg-primary",
        /** Neutral container (surface-highlight). */
        gray: "bg-wa-highlight text-wa-action",
        /** 1px outline, accent label. */
        outline:
          "bg-transparent text-wa-action-emphasized ring-1 ring-input ring-inset after:bg-primary",
        /** Text button with accent label. */
        borderless:
          "bg-transparent text-wa-action-emphasized after:bg-primary",
        /** Icon-only toolbar button (headers, composer, nav). */
        ghost: "bg-transparent text-wa-action",
        /** Destructive solid. */
        destructive: "bg-destructive text-white after:bg-foreground",
        /** Destructive soft container. */
        "destructive-tonal":
          "bg-wa-negative-deemphasized text-wa-negative-emphasized after:bg-destructive",
        /** Destructive text button. */
        "destructive-borderless":
          "bg-transparent text-wa-negative-emphasized after:bg-destructive",
      },
      size: {
        sm: "h-8 px-4 text-sm has-[>svg]:px-3",
        default: "h-10 px-6 text-sm has-[>svg]:px-4",
        lg: "h-14 px-8 text-base has-[>svg]:px-6 [&_svg:not([class*='size-'])]:size-6",
        "icon-sm": "size-8",
        icon: "size-10 [&_svg:not([class*='size-'])]:size-6",
        "icon-lg": "size-14 [&_svg:not([class*='size-'])]:size-6",
      },
    },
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
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
