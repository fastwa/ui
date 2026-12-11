"use client"

import * as React from "react"
import { ArrowRight, Check, Search, X } from "lucide-react"

import { cn } from "@/lib/utils"

export type PickerContact = {
  id: string
  name: string
  subtitle?: string
  avatar?: React.ReactNode
  /** "Admin", "You"... shown on the right. */
  tag?: React.ReactNode
  disabled?: boolean
}

/**
 * Contact picker used by "New chat", "New group", "Add participants" and
 * "Forward to": search, selected chips, alphabetical sections, circular
 * check, and a floating confirm button.
 */
function ContactPicker({
  className,
  contacts,
  selected: selectedProp,
  defaultSelected = [],
  onSelectedChange,
  multiple = true,
  max,
  onConfirm,
  onPick,
  groupByLetter = true,
  searchPlaceholder = "Search name or number",
  header,
  ...props
}: Omit<React.ComponentProps<"div">, "onChange"> & {
  contacts: PickerContact[]
  selected?: string[]
  defaultSelected?: string[]
  onSelectedChange?: (ids: string[]) => void
  multiple?: boolean
  max?: number
  /** Floating ✓/→ button (multiple mode). */
  onConfirm?: (ids: string[]) => void
  /** Single mode click. */
  onPick?: (contact: PickerContact) => void
  groupByLetter?: boolean
  searchPlaceholder?: string
  /** Rows above the list ("New group", "New community"...). */
  header?: React.ReactNode
}) {
  const [inner, setInner] = React.useState(defaultSelected)
  const selected = selectedProp ?? inner
  const [query, setQuery] = React.useState("")

  const setSelected = (ids: string[]) => {
    if (selectedProp === undefined) setInner(ids)
    onSelectedChange?.(ids)
  }

  const toggle = (c: PickerContact) => {
    if (!multiple) {
      onPick?.(c)
      return
    }
    if (selected.includes(c.id)) setSelected(selected.filter((id) => id !== c.id))
    else if (max == null || selected.length < max) setSelected([...selected, c.id])
  }

  const filtered = contacts.filter((c) =>
    `${c.name} ${c.subtitle ?? ""}`.toLowerCase().includes(query.trim().toLowerCase())
  )
  const groups = React.useMemo(() => {
    if (!groupByLetter || query) return [["", filtered]] as const
    const map = new Map<string, PickerContact[]>()
    for (const c of [...filtered].sort((a, b) => a.name.localeCompare(b.name))) {
      const k = c.name[0]?.toUpperCase().normalize("NFD").replace(/\p{M}/gu, "") ?? "#"
      const key = /[A-Z]/.test(k) ? k : "#"
      map.set(key, [...(map.get(key) ?? []), c])
    }
    return [...map.entries()]
  }, [filtered, groupByLetter, query])

  const chosen = contacts.filter((c) => selected.includes(c.id))

  return (
    <div data-slot="contact-picker" className={cn("relative flex h-full min-h-0 flex-col", className)} {...props}>
      {multiple && chosen.length > 0 && (
        <div className="flex max-h-32 flex-wrap gap-2 overflow-y-auto px-4 pt-2">
          {chosen.map((c) => (
            <span
              key={c.id}
              className="flex h-7 items-center gap-1.5 rounded-full bg-wa-highlight pr-1 pl-0.5 text-sm duration-150 animate-in zoom-in-90 [&_[data-slot=avatar]]:size-6 [&_[data-slot=avatar]]:text-[10px]"
            >
              {c.avatar}
              <span className="max-w-[120px] truncate">{c.name}</span>
              <button
                type="button"
                aria-label={`Remove ${c.name}`}
                onClick={() => toggle(c)}
                className="flex size-5 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-wa-badge-muted-dot"
              >
                <X className="size-3.5" />
              </button>
            </span>
          ))}
        </div>
      )}

      <div className="px-4 py-2">
        <div className="flex h-10 items-center gap-2 rounded-full bg-wa-wash px-3 ring-ring focus-within:bg-background focus-within:ring-2">
          <Search className="size-5 shrink-0 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted-foreground"
          />
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto pb-24 [scrollbar-width:thin]">
        {!query && header}
        {groups.map(([letter, items]) => (
          <section key={letter || "all"}>
            {letter && (
              <h3 className="px-7 pt-5 pb-2 text-sm font-medium text-wa-action-emphasized">{letter}</h3>
            )}
            {items.map((c) => {
              const isSelected = selected.includes(c.id)
              return (
                <button
                  key={c.id}
                  type="button"
                  role={multiple ? "checkbox" : "option"}
                  aria-checked={multiple ? isSelected : undefined}
                  disabled={c.disabled}
                  onClick={() => toggle(c)}
                  className="mx-3 flex h-[72px] w-[calc(100%-1.5rem)] cursor-pointer items-center gap-3 rounded-xl px-3 text-left transition-colors hover:bg-wa-highlight disabled:cursor-default disabled:opacity-40"
                >
                  {multiple && (
                    <span
                      className={cn(
                        "flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-wa-outline transition-colors",
                        isSelected && "border-primary bg-primary text-primary-foreground"
                      )}
                    >
                      {isSelected && <Check className="size-3.5 stroke-[3]" />}
                    </span>
                  )}
                  <span className="shrink-0">{c.avatar}</span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-base leading-[21px]">{c.name}</span>
                    {c.subtitle && <span className="truncate text-sm text-muted-foreground">{c.subtitle}</span>}
                  </span>
                  {c.tag && <span className="shrink-0 text-xs text-muted-foreground">{c.tag}</span>}
                </button>
              )
            })}
          </section>
        ))}
        {filtered.length === 0 && (
          <p className="p-8 text-center text-sm text-muted-foreground">No results found for “{query}”</p>
        )}
      </div>

      {multiple && onConfirm && selected.length > 0 && (
        <div className="absolute inset-x-0 bottom-0 flex justify-center bg-linear-to-t from-wa-wash via-wa-wash/80 to-transparent pt-8 pb-6 duration-200 animate-in fade-in-0 slide-in-from-bottom-4">
          <button
            type="button"
            aria-label="Next"
            onClick={() => onConfirm(selected)}
            className="flex size-[52px] cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-wa-floating transition-transform active:scale-95"
          >
            <ArrowRight className="size-6" />
          </button>
        </div>
      )}
    </div>
  )
}

/** Header row action ("New group", "New contact"...) with a green icon circle. */
function ContactPickerAction({
  className,
  icon,
  children,
  ...props
}: React.ComponentProps<"button"> & { icon: React.ReactNode }) {
  return (
    <button
      type="button"
      className={cn(
        "mx-3 flex h-[72px] w-[calc(100%-1.5rem)] cursor-pointer items-center gap-3 rounded-xl px-3 text-left text-base transition-colors hover:bg-wa-highlight",
        className
      )}
      {...props}
    >
      <span className="flex size-[49px] shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground [&_svg]:size-6">
        {icon}
      </span>
      {children}
    </button>
  )
}

export { ContactPicker, ContactPickerAction }
