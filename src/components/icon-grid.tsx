"use client"

import * as React from "react"

import { SearchInput } from "@/registry/fastwa/ui/search-input"

type GridIcon = { name: string; keywords: string; icon: React.ReactNode }

/**
 * Searchable grid of icons; selecting one copies its import. The icons come
 * drawn from the server, so the browser doesn't download the whole set as code.
 */
export function IconGrid({ icons }: { icons: GridIcon[] }) {
  const [query, setQuery] = React.useState("")
  const [copied, setCopied] = React.useState("")
  const q = query.trim().toLowerCase()
  const found = icons.filter(
    ({ name, keywords }) =>
      name.toLowerCase().includes(q) ||
      keywords.includes(q.replace(/\s+/g, "-"))
  )
  return (
    <div className="flex w-full flex-col gap-4">
      <SearchInput
        placeholder={`Search ${icons.length} icons`}
        aria-label="Search icons"
        value={query}
        onValueChange={setQuery}
      />
      <p role="status" className="px-2 text-sm text-muted-foreground">
        {copied
          ? `Copied ${copied}`
          : found.length
            ? "Select an icon to copy its import"
            : `No icon matches “${query}”`}
      </p>
      <div className="grid max-h-[480px] grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-1 overflow-y-auto">
        {found.map(({ name, icon }) => (
          <button
            key={name}
            type="button"
            title={name}
            onClick={() => {
              const code = `import { ${name} } from "@/lib/icons"`
              navigator.clipboard?.writeText(code).then(
                () => setCopied(code),
                () => {}
              )
            }}
            className="flex min-w-0 cursor-pointer flex-col items-center gap-2 rounded-xl px-2 py-3 text-wa-action outline-none hover:bg-wa-highlight focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
          >
            {icon}
            <span className="max-w-full truncate text-xs text-muted-foreground">
              {name.replace(/^Ic/, "")}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
