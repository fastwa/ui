"use client"

import * as React from "react"
import { IcArrowBack } from "@/registry/fastwa/icons/ic-arrow-back"
import { IcClose } from "@/registry/fastwa/icons/ic-close"
import { IcSearch } from "@/registry/fastwa/icons/ic-search"

import { cn } from "@/lib/utils"

/**
 * Pill search field used on top of the chat list. The search glyph turns into
 * a back arrow while focused, and a clear button shows up once there is text.
 */
function SearchInput({
  className,
  value,
  onValueChange,
  placeholder = "Search or start a new chat",
  ...props
}: Omit<
  React.ComponentProps<"input">,
  "type" | "value" | "defaultValue" | "onChange"
> & {
  value: string
  onValueChange: (value: string) => void
}) {
  const inputRef = React.useRef<HTMLInputElement>(null)

  return (
    <div
      data-slot="search-input"
      className={cn(
        "group/search relative flex h-10 w-full items-center rounded-full bg-wa-highlight ring-ring hover:not-focus-within:ring-1 hover:not-focus-within:ring-input focus-within:bg-background focus-within:ring-2",
        className
      )}
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Search"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => inputRef.current?.blur()}
        className="flex h-10 w-12 shrink-0 items-center justify-center text-muted-foreground group-focus-within/search:text-primary"
      >
        <IcSearch className="size-5 group-focus-within/search:hidden" />
        <IcArrowBack className="hidden size-5 group-focus-within/search:block" />
      </button>
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        placeholder={placeholder}
        className="h-full min-w-0 flex-1 bg-transparent pr-2 text-sm text-foreground caret-primary outline-none selection:bg-primary/40 placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
        {...props}
      />
      {value.length > 0 && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            onValueChange("")
            inputRef.current?.focus()
          }}
          className="mr-1 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-wa-highlight"
        >
          <IcClose className="size-5" />
        </button>
      )}
    </div>
  )
}

export { SearchInput }
