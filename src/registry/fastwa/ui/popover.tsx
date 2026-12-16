"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Popover(props: React.ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />
}

function PopoverTrigger(
  props: React.ComponentProps<typeof PopoverPrimitive.Trigger>
) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

function PopoverAnchor(
  props: React.ComponentProps<typeof PopoverPrimitive.Anchor>
) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />
}

function PopoverClose(
  props: React.ComponentProps<typeof PopoverPrimitive.Close>
) {
  return <PopoverPrimitive.Close data-slot="popover-close" {...props} />
}

/**
 * Caret from WhatsApp Web's BaseTooltip*Carat.svg: a smooth tab instead of
 * a sharp triangle (viewBox 0 0 21 8, pointing down; Radix rotates it).
 */
function Caret({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 21 8"
      width={21}
      height={8}
      aria-hidden
      className={className}
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 0C4 0 7.819 8 10.5 8C13.1815 8 17.0005 0 21 0H0Z"
      />
    </svg>
  )
}

/**
 * Elevated surface, 8px buffer from the target and an
 * optional caret (the BaseTooltip carat shape).
 */
function PopoverContent({
  className,
  align = "center",
  sideOffset = 8,
  arrow = false,
  children,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content> & {
  arrow?: boolean
}) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "z-50 w-72 rounded-2xl bg-popover p-4 text-popover-foreground shadow-wa-menu outline-hidden",
          "origin-(--radix-popover-content-transform-origin) data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
          className
        )}
        {...props}
      >
        {children}
        {arrow && (
          <PopoverPrimitive.Arrow asChild width={21} height={8}>
            <Caret className="-mt-px fill-popover drop-shadow-[0_1px_0_rgba(11,20,26,0.08)]" />
          </PopoverPrimitive.Arrow>
        )}
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  )
}

export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor, PopoverClose }
