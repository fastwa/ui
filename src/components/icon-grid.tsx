"use client"

import * as React from "react"

import type { IconProps } from "@/registry/fastwa/icons/create-icon"
import { SearchInput } from "@/registry/fastwa/ui/search-input"

/** Searchable grid of every `Ic*` export of a module; selecting one copies its install command. */
export function IconGrid({ icons }: { icons: Record<string, unknown> }) {
  const all = Object.entries(icons)
    .filter(([name]) => name.startsWith("Ic"))
    .sort(([a], [b]) => (a < b ? -1 : 1)) as [
    string,
    React.ComponentType<IconProps>,
  ][]
  const [query, setQuery] = React.useState("")
  const [copied, setCopied] = React.useState("")
  const q = query.trim().toLowerCase()
  const found = all.filter(
    ([name, Icon]) =>
      name.toLowerCase().includes(q) ||
      Icon.displayName?.includes(q.replace(/\s+/g, "-"))
  )
  return (
    <div className="flex w-full flex-col gap-4">
      <SearchInput
        placeholder={`Search ${all.length} icons`}
        aria-label="Search icons"
        value={query}
        onValueChange={setQuery}
      />
      <p role="status" className="px-2 text-sm text-muted-foreground">
        {copied
          ? `Copied ${copied}`
          : found.length
            ? "Select an icon to copy its install command"
            : `No icon matches “${query}”`}
      </p>
      <div className="grid max-h-[480px] grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-1 overflow-y-auto">
        {found.map(([name, Icon]) => (
          <button
            key={name}
            type="button"
            title={name}
            onClick={() => {
              const command = `npx shadcn@latest add @fastwa/${Icon.displayName}`
              navigator.clipboard?.writeText(command).then(
                () => setCopied(command),
                () => {}
              )
            }}
            className="flex min-w-0 cursor-pointer flex-col items-center gap-2 rounded-xl px-2 py-3 text-wa-action outline-none hover:bg-wa-highlight focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
          >
            <Icon />
            <span className="max-w-full truncate text-xs text-muted-foreground">
              {name.replace(/^Ic/, "")}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
