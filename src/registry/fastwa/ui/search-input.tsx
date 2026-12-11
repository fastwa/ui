"use client"

import * as React from "react"
import { ArrowLeft, Search, X } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Pill search field used on top of the chat list. The search glyph turns into
 * a back arrow while focused, and a clear button shows up once there is text.
 */
function SearchInput({
  className,
  value,
  defaultValue,
  onChange,
  onClear,
  placeholder = "Search or start a new chat",
  ...props
}: Omit<React.ComponentProps<"input">, "type"> & { onClear?: () => void }) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [inner, setInner] = React.useState(String(defaultValue ?? ""))
  const isControlled = value !== undefined
  const current = isControlled ? String(value) : inner

  return (
    <div
      data-slot="search-input"
      className={cn(
        "group/search relative flex h-10 w-full items-center rounded-full bg-wa-wash ring-ring transition-shadow focus-within:bg-background focus-within:ring-2",
        className
      )}
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Search"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => inputRef.current?.blur()}
        className="flex size-10 shrink-0 items-center justify-center text-muted-foreground group-focus-within/search:text-primary"
      >
        <Search className="size-5 group-focus-within/search:hidden" />
        <ArrowLeft className="hidden size-5 group-focus-within/search:block" />
      </button>
      <input
        ref={inputRef}
        type="search"
        value={isControlled ? value : inner}
        onChange={(e) => {
          if (!isControlled) setInner(e.target.value)
          onChange?.(e)
        }}
        placeholder={placeholder}
        className="h-full min-w-0 flex-1 bg-transparent pr-2 text-[15px] text-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
        {...props}
      />
      {current.length > 0 && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            if (!isControlled) setInner("")
            onClear?.()
            inputRef.current?.focus()
          }}
          className="mr-1 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-wa-highlight"
        >
          <X className="size-5" />
        </button>
      )}
    </div>
  )
}

export { SearchInput }
