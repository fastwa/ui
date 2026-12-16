"use client"

import * as React from "react"
import { IcClose } from "@/registry/fastwa/icons/ic-close"
import { IcSearch } from "@/registry/fastwa/icons/ic-search"

import { cn } from "@/lib/utils"

export type Gif = {
  id: string
  /** Animated preview (mp4/webm or gif). */
  src: string
  width: number
  height: number
  label?: string
}

/**
 * GIF picker: search with trending chips and a two-column masonry grid.
 * Bring your own provider (Tenor, Giphy...) through `onSearch`.
 */
function GifPicker({
  className,
  gifs,
  loading = false,
  query,
  onQueryChange,
  suggestions = ["Haha", "Sad", "Love", "Reaction", "Sports", "TV"],
  onSearch,
  onSelect,
  attribution,
  searchPlaceholder = "Search GIFs",
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  gifs: Gif[]
  loading?: boolean
  query: string
  onQueryChange: (query: string) => void
  suggestions?: string[]
  /** `query`, trimmed, 300ms after the last change. */
  onSearch?: (query: string) => void
  onSelect?: (gif: Gif) => void
  /** e.g. "Powered by Tenor". */
  attribution?: React.ReactNode
  searchPlaceholder?: string
}) {
  const search = React.useEffectEvent((q: string) => onSearch?.(q))

  React.useEffect(() => {
    const t = setTimeout(() => search(query.trim()), 300)
    return () => clearTimeout(t)
  }, [query])

  return (
    <div
      data-slot="gif-picker"
      className={cn(
        "flex h-[360px] w-full min-w-0 flex-col bg-wa-tray",
        className
      )}
      {...props}
    >
      <div className="flex shrink-0 flex-col gap-2 px-3 pt-3 pb-2">
        <div className="flex h-9 items-center gap-2 rounded-full bg-background px-3 ring-ring focus-within:ring-2">
          <IcSearch className="size-4 shrink-0 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear"
              onClick={() => onQueryChange("")}
              className="cursor-pointer text-muted-foreground"
            >
              <IcClose className="size-4" />
            </button>
          )}
        </div>
        {!query && suggestions.length > 0 && (
          <div className="flex gap-2 overflow-x-auto [scrollbar-width:none]">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => onQueryChange(s)}
                className="h-7 shrink-0 cursor-pointer rounded-full px-3 text-xs font-medium text-muted-foreground ring-1 ring-input ring-inset hover:bg-wa-highlight"
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-3">
        {loading && gifs.length === 0 ? (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-1.5">
            {Array.from({ length: 6 }, (_, i) => (
              <div
                key={i}
                className={cn(
                  "animate-pulse rounded-lg bg-wa-badge-muted-dot",
                  i % 3 ? "h-24" : "h-36"
                )}
              />
            ))}
          </div>
        ) : gifs.length === 0 ? (
          <p className="p-6 text-center text-sm text-muted-foreground">
            No GIFs found
          </p>
        ) : (
          <div className="columns-[140px] gap-1.5">
            {gifs.map((g) => (
              <button
                key={g.id}
                type="button"
                aria-label={g.label ? `Preview GIF: ${g.label}` : "Preview GIF"}
                onClick={() => onSelect?.(g)}
                className="mb-1.5 block w-full cursor-pointer break-inside-avoid overflow-hidden rounded-lg bg-wa-badge-muted outline-none focus-visible:outline-2 focus-visible:outline-ring"
                style={{ aspectRatio: `${g.width} / ${g.height}` }}
              >
                {/\.(mp4|webm)(\?|$)/.test(g.src) ? (
                  <video
                    src={g.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="size-full object-cover"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={g.src}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover"
                  />
                )}
              </button>
            ))}
          </div>
        )}
        {attribution && (
          <p className="pt-3 text-center text-[11px] text-muted-foreground">
            {attribution}
          </p>
        )}
      </div>
    </div>
  )
}

export { GifPicker }
