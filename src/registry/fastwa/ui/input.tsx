import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-10 w-full min-w-0 rounded-xl bg-transparent px-3 text-sm text-foreground caret-primary ring-1 ring-wa-outline ring-inset transition-[box-shadow] outline-none",
        "placeholder:text-muted-foreground selection:bg-primary/40",
        "hover:not-focus:bg-wa-highlight focus-visible:ring-2 focus-visible:ring-ring",
        "aria-invalid:ring-2 aria-invalid:ring-destructive",
        "disabled:cursor-not-allowed disabled:opacity-[0.38]",
        "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium",
        className
      )}
      {...props}
    />
  )
}

export { Input }
