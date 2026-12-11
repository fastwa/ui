"use client"

import * as React from "react"
import { CalendarDays, Search, X } from "lucide-react"

import { cn } from "@/lib/utils"

export type SearchHit = {
  id: string
  date: React.ReactNode
  text: string
  author?: React.ReactNode
}

/** Bold every case-insensitive occurrence of `query` in `text`. */
function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim()
  if (!q) return <>{text}</>
  const parts = text.split(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "ig"))
  return (
    <>
      {parts.map((p, i) =>
        p.toLowerCase() === q.toLowerCase() ? (
          <mark key={i} className="bg-transparent font-semibold text-wa-action-emphasized">
            {p}
          </mark>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        )
      )}
    </>
  )
}

/**
 * "Search messages" drawer body: search field with date filter, hint
 * text and result rows (date + highlighted snippet).
 */
function ChatSearch({
  className,
  query,
  onQueryChange,
  results,
  onSelect,
  onPickDate,
  title,
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect" | "results"> & {
  query: string
  onQueryChange: (q: string) => void
  results: SearchHit[]
  onSelect?: (hit: SearchHit) => void
  onPickDate?: () => void
  /** Chat name for the empty hint. */
  title?: string
}) {
  return (
    <div data-slot="chat-search" className={cn("flex h-full min-h-0 flex-col", className)} {...props}>
      <div className="flex items-center gap-2 px-4 py-2">
        {onPickDate && (
          <button
            type="button"
            aria-label="Search by date"
            onClick={onPickDate}
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-wa-action hover:bg-wa-highlight"
          >
            <CalendarDays className="size-5" />
          </button>
        )}
        <div className="flex h-10 flex-1 items-center gap-2 rounded-full bg-wa-wash px-3 ring-ring focus-within:bg-background focus-within:ring-2">
          <Search className="size-5 shrink-0 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search…"
            className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted-foreground"
          />
          {query && (
            <button type="button" aria-label="Clear" onClick={() => onQueryChange("")} className="cursor-pointer text-muted-foreground">
              <X className="size-5" />
            </button>
          )}
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {!query ? (
          <p className="px-8 py-10 text-center text-sm text-muted-foreground">
            Search for messages{title ? ` with ${title}` : ""}.
          </p>
        ) : results.length === 0 ? (
          <p className="px-8 py-10 text-center text-sm text-muted-foreground">No messages found.</p>
        ) : (
          results.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => onSelect?.(r)}
              className="mx-3 flex w-[calc(100%-1.5rem)] cursor-pointer flex-col gap-1 rounded-xl px-4 py-3 text-left transition-colors hover:bg-wa-highlight"
            >
              <span className="text-xs text-muted-foreground">{r.date}</span>
              <span className="line-clamp-2 text-sm">
                {r.author && <span className="text-muted-foreground">{r.author}: </span>}
                <Highlight text={r.text} query={query} />
              </span>
            </button>
          ))
        )}
      </div>
    </div>
  )
}

export { ChatSearch, Highlight }
