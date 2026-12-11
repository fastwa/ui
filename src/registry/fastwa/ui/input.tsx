import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-12 w-full min-w-0 rounded-xl bg-transparent px-4 text-base text-foreground ring-1 ring-input ring-inset transition-[box-shadow] outline-none",
        "placeholder:text-muted-foreground selection:bg-wa-accent-deemphasized",
        "hover:ring-wa-outline focus-visible:ring-2 focus-visible:ring-ring",
        "aria-invalid:ring-2 aria-invalid:ring-destructive",
        "disabled:cursor-not-allowed disabled:opacity-40",
        "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium",
        className
      )}
      {...props}
    />
  )
}

export { Input }
