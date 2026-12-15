import * as React from "react"
import { X } from "lucide-react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Inline banner (WDS alert banner: 12px radius): "Get notified of new
 * messages", "Phone not connected", "Update available"...
 */
const alertBannerVariants = cva(
  "flex w-full items-center gap-4 rounded-xl px-4 py-3 text-sm [&>svg]:size-6 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        info: "bg-wa-wash text-foreground [&>svg]:text-muted-foreground",
        accent: "bg-wa-accent-deemphasized text-wa-accent-emphasized",
        warning: "bg-wa-warning-deemphasized text-foreground [&>svg]:text-wa-warning",
        negative: "bg-wa-negative-deemphasized text-wa-negative-emphasized",
        positive: "bg-wa-positive-deemphasized text-foreground [&>svg]:text-wa-positive",
      },
    },
    defaultVariants: { variant: "info" },
  }
)

function Alert({
  className,
  variant,
  onDismiss,
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof alertBannerVariants> & { onDismiss?: () => void }) {
  return (
    <div
      role="status"
      data-slot="alert"
      className={cn(alertBannerVariants({ variant }), className)}
      {...props}
    >
      {children}
      {onDismiss && (
        <button
          type="button"
          aria-label="Dismiss"
          onClick={onDismiss}
          className="ml-auto flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full opacity-70 hover:bg-black/5 hover:opacity-100 dark:hover:bg-white/10"
        >
          <X className="size-5" />
        </button>
      )}
    </div>
  )
}

function AlertContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-content" className={cn("flex min-w-0 flex-1 flex-col gap-0.5", className)} {...props} />
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-title" className={cn("text-base leading-[21px]", className)} {...props} />
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn("text-sm text-muted-foreground [&_a]:text-wa-link [&_a]:underline-offset-2 [&_a:hover]:underline", className)}
      {...props}
    />
  )
}

export {
  Alert,
  AlertContent,
  AlertTitle,
  AlertDescription,
  alertBannerVariants,
}
