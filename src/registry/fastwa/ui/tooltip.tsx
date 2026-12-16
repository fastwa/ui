"use client"

import * as React from "react"
import { Tooltip as TooltipPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function TooltipProvider({
  delayDuration = 400,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  )
}

function Tooltip(props: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return (
    <TooltipProvider>
      <TooltipPrimitive.Root data-slot="tooltip" {...props} />
    </TooltipProvider>
  )
}

function TooltipTrigger(
  props: React.ComponentProps<typeof TooltipPrimitive.Trigger>
) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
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

/** WDS tooltip: inverse surface, 4px radius, max 200px wide, optional caret. */
function TooltipContent({
  className,
  sideOffset = 6,
  arrow = false,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content> & {
  arrow?: boolean
}) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={arrow ? sideOffset + 4 : sideOffset}
        className={cn(
          "pointer-events-none z-[900] max-w-[200px] rounded-[4px] bg-wa-inverse min-h-6 px-2 py-1 text-xs leading-4 text-wa-inverse-foreground shadow-wa-tooltip",
          "origin-(--radix-tooltip-content-transform-origin) animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
          className
        )}
        {...props}
      >
        {children}
        {arrow && (
          <TooltipPrimitive.Arrow asChild width={21} height={8}>
            <Caret className="-mt-px fill-wa-inverse" />
          </TooltipPrimitive.Arrow>
        )}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
