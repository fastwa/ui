import * as React from "react"
import { Lock } from "lucide-react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const systemMessageVariants = cva(
  "mx-auto w-fit max-w-[min(85%,560px)] rounded-lg px-3 py-1.5 text-center text-[12.5px] leading-[21px] shadow-wa-bubble",
  {
    variants: {
      variant: {
        /** "Today", "Yesterday", "12/11/2026". */
        date: "bg-wa-bubble-system px-3 text-xs leading-[21px] font-medium text-muted-foreground uppercase",
        /** "X added Y", "You changed the group name". */
        info: "bg-wa-bubble-system text-muted-foreground",
        /** End-to-end encryption notice. */
        e2e: "bg-wa-bubble-e2e text-wa-bubble-e2e-foreground",
        /** Business account notice. */
        business: "bg-wa-bubble-business text-wa-bubble-business-foreground",
      },
    },
    defaultVariants: { variant: "info" },
  }
)

function SystemMessage({
  className,
  variant,
  children,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof systemMessageVariants>) {
  return (
    <div data-slot="system-message" className="flex justify-center px-[9%] py-1.5">
      <div
        role="note"
        className={cn(systemMessageVariants({ variant }), className)}
        {...props}
      >
        {variant === "e2e" && (
          <Lock className="mr-1 mb-0.5 inline size-3 align-middle" strokeWidth={2.5} />
        )}
        {children}
      </div>
    </div>
  )
}

/** Sticky day separator for the message list. */
function DateDivider({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="date-divider"
      className={cn("sticky top-2 z-10 flex justify-center py-1.5", className)}
      {...props}
    >
      <span className={systemMessageVariants({ variant: "date" })}>{children}</span>
    </div>
  )
}

/** "N unread messages" banner. */
function UnreadDivider({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="unread-divider"
      className={cn(
        "my-2 flex justify-center bg-wa-bubble-system/50 py-1.5 dark:bg-white/5",
        className
      )}
      {...props}
    >
      <span className="rounded-full bg-wa-bubble-system px-3 py-1 text-xs font-medium text-muted-foreground shadow-wa-bubble">
        {children}
      </span>
    </div>
  )
}

export { SystemMessage, DateDivider, UnreadDivider, systemMessageVariants }
