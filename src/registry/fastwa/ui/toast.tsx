"use client"

import * as React from "react"
import { Toaster as Sonner, toast, type ToasterProps } from "sonner"

/**
 * WhatsApp toasts: inverse surface (dark in light mode), bottom-left,
 * single line with an optional accent action ("Undo").
 */
function Toaster(props: ToasterProps) {
  return (
    <Sonner
      data-slot="toaster"
      position="bottom-left"
      offset={24}
      gap={8}
      className="toaster group"
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-[var(--width)] min-h-12 items-center gap-3 rounded-3xl bg-wa-inverse px-6 py-2 text-sm text-wa-inverse-foreground shadow-wa-toast has-[[data-icon]]:pl-4 has-[[data-button]]:pr-2",
          title: "font-normal",
          description: "text-xs opacity-80",
          icon: "[&_svg]:size-5",
          actionButton:
            "ml-auto shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-sm font-medium text-primary hover:bg-white/10 dark:hover:bg-black/5",
          cancelButton:
            "shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-sm opacity-80 hover:opacity-100",
          closeButton:
            "!bg-wa-inverse !text-wa-inverse-foreground !border-transparent",
          error:
            "[&_[data-icon]]:text-wa-negative-emphasized dark:[&_[data-icon]]:text-destructive",
          success: "[&_[data-icon]]:text-primary",
        },
      }}
      style={
        { "--width": "min(360px, calc(100vw - 48px))" } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster, toast }
