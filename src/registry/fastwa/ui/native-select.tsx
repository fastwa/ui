import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Native <select> styled like the WDS outlined field. The chevron is the
 * 12×12 triangle WhatsApp Web inlines in its CSS (M6 8L1 3h10z), drawn in
 * currentColor so it follows the theme.
 */
function NativeSelect({
  className,
  size = "default",
  children,
  ...props
}: Omit<React.ComponentProps<"select">, "size"> & { size?: "sm" | "default" }) {
  return (
    <div data-slot="native-select-wrapper" className={cn("group/native-select relative w-fit", className)}>
      <select
        data-slot="native-select"
        className={cn(
          "w-full min-w-0 cursor-pointer appearance-none rounded-[10px] border border-input bg-transparent pr-9 pl-3 text-[15px] text-foreground outline-none transition-[color,box-shadow,border-color]",
          "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-40 aria-invalid:border-destructive",
          "[&>option]:bg-popover [&>option]:text-popover-foreground",
          size === "sm" ? "h-8 text-sm" : "h-10"
        )}
        {...props}
      >
        {children}
      </select>
      <svg
        viewBox="0 0 12 12"
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-3 size-3 -translate-y-1/2 fill-current text-muted-foreground group-has-[select:disabled]/native-select:opacity-40"
      >
        <path d="M6 8L1 3h10z" />
      </svg>
    </div>
  )
}

function NativeSelectOption(props: React.ComponentProps<"option">) {
  return <option data-slot="native-select-option" {...props} />
}

function NativeSelectOptGroup(props: React.ComponentProps<"optgroup">) {
  return <optgroup data-slot="native-select-optgroup" {...props} />
}

export { NativeSelect, NativeSelectOption, NativeSelectOptGroup }
