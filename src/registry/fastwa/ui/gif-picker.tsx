"use client"

import * as React from "react"
import { IcClose, IcSearch } from "@/registry/fastwa/lib/icons"

import { cn } from "@/lib/utils"

export type Gif = {
  id: string
  /** Animated preview (mp4/webm or gif). */
  src: string
  width: number
  height: number
  label?: string
}

type GifPickerContextValue = {
  gifs: Gif[]
  loading: boolean
  query: string
  onQueryChange: (query: string) => void
  onSelect?: (gif: Gif) => void
}

const GifPickerContext = React.createContext<GifPickerContextValue | null>(null)

function useGifPicker() {
  const context = React.useContext(GifPickerContext)
  if (!context) throw new Error("GifPicker parts must be used in a <GifPicker>")
  return context
}

/**
 * GIF picker: search with trending chips and a two-column masonry grid.
 * Bring your own provider (Tenor, Giphy...) through `onSearch`.
 *
 * Pass the parts as children to arrange it yourself.
 */
function GifPicker({
  className,
  gifs,
  loading = false,
  query,
  onQueryChange,
  suggestions,
  onSearch,
  onSelect,
  attribution,
  searchPlaceholder,
  children,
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
    <GifPickerContext value={{ gifs, loading, query, onQueryChange, onSelect }}>
      <div
        data-slot="gif-picker"
        className={cn(
          "flex h-[360px] w-full min-w-0 flex-col bg-wa-tray",
          className
        )}
        {...props}
      >
        {children ?? (
          <>
            <GifPickerHeader>
              <GifPickerSearch placeholder={searchPlaceholder} />
              <GifPickerSuggestions suggestions={suggestions} />
            </GifPickerHeader>
            <GifPickerContent>
              <GifPickerList />
              {attribution && (
                <GifPickerAttribution>{attribution}</GifPickerAttribution>
              )}
            </GifPickerContent>
          </>
        )}
      </div>
    </GifPickerContext>
  )
}

function GifPickerHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="gif-picker-header"
      className={cn("flex shrink-0 flex-col gap-2 px-3 pt-3 pb-2", className)}
      {...props}
    />
  )
}

/** Search field. `className` goes to the pill, everything else to the input. */
function GifPickerSearch({
  className,
  onChange,
  placeholder = "Search GIFs",
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue">) {
  const { query, onQueryChange } = useGifPicker()
  return (
    <div
      data-slot="gif-picker-search"
      className={cn(
        "flex h-9 items-center gap-2 rounded-full bg-background px-3 ring-ring focus-within:ring-2",
        className
      )}
    >
      <IcSearch className="size-4 shrink-0 text-muted-foreground" />
      <input
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        {...props}
        value={query}
        onChange={(e) => {
          onChange?.(e)
          onQueryChange(e.target.value)
        }}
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
  )
}

/** Chips that fill the search, shown while it is empty. */
function GifPickerSuggestions({
  className,
  suggestions = ["Haha", "Sad", "Love", "Reaction", "Sports", "TV"],
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { suggestions?: string[] }) {
  const { query, onQueryChange } = useGifPicker()
  if (query || suggestions.length === 0) return null
  return (
    <div
      data-slot="gif-picker-suggestions"
      className={cn(
        "flex gap-2 overflow-x-auto [scrollbar-width:none]",
        className
      )}
      {...props}
    >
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
  )
}

/** The part that scrolls. */
function GifPickerContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="gif-picker-content"
      className={cn("min-h-0 flex-1 overflow-y-auto px-3 pb-3", className)}
      {...props}
    />
  )
}

/** The GIFs in columns, a skeleton while they load, or `empty`. */
function GifPickerList({
  className,
  empty = "No GIFs found",
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  empty?: React.ReactNode
}) {
  const { gifs, loading } = useGifPicker()
  if (loading && gifs.length === 0)
    return (
      <div
        className={cn(
          "grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-1.5",
          className
        )}
        {...props}
      >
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
    )
  if (gifs.length === 0)
    return (
      <p className="p-6 text-center text-sm text-muted-foreground">{empty}</p>
    )
  return (
    <div
      data-slot="gif-picker-list"
      className={cn("columns-[140px] gap-1.5", className)}
      {...props}
    >
      {gifs.map((g) => (
        <GifPickerItem key={g.id} gif={g} />
      ))}
    </div>
  )
}

function GifPickerItem({
  className,
  gif: g,
  onClick,
  style,
  ...props
}: Omit<React.ComponentProps<"button">, "children"> & { gif: Gif }) {
  const { onSelect } = useGifPicker()
  return (
    <button
      type="button"
      data-slot="gif-picker-item"
      aria-label={g.label ? `Preview GIF: ${g.label}` : "Preview GIF"}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) onSelect?.(g)
      }}
      className={cn(
        "mb-1.5 block w-full cursor-pointer break-inside-avoid overflow-hidden rounded-lg bg-wa-badge-muted outline-none focus-visible:outline-2 focus-visible:outline-ring",
        className
      )}
      style={{ aspectRatio: `${g.width} / ${g.height}`, ...style }}
      {...props}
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
  )
}

function GifPickerAttribution({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="gif-picker-attribution"
      className={cn(
        "pt-3 text-center text-[11px] text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  GifPicker,
  useGifPicker,
  GifPickerHeader,
  GifPickerSearch,
  GifPickerSuggestions,
  GifPickerContent,
  GifPickerList,
  GifPickerItem,
  GifPickerAttribution,
}
