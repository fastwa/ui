"use client"

import * as React from "react"
import { IcArrowForward } from "@/registry/fastwa/icons/ic-arrow-forward"
import { IcCheck } from "@/registry/fastwa/icons/ic-check"
import { IcClose } from "@/registry/fastwa/icons/ic-close"
import { IcSearch } from "@/registry/fastwa/icons/ic-search"

import { cn } from "@/lib/utils"
import {
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemIcon,
  ListItemTitle,
} from "@/registry/fastwa/ui/list"

export type PickerContact = {
  id: string
  name: string
  subtitle?: string
  avatar?: React.ReactNode
  /** "Admin", "You"... shown on the right. */
  tag?: React.ReactNode
  disabled?: boolean
}

/** Keeps the selection and the search of a ContactPicker: `<ContactPicker {...useContactPicker()} />`. */
function useContactPicker(defaultSelected: string[] = []) {
  const [selected, onSelectedChange] = React.useState(defaultSelected)
  const [query, onQueryChange] = React.useState("")
  return { selected, onSelectedChange, query, onQueryChange }
}

/**
 * Contact picker used by "New chat", "New group", "Add participants" and
 * "Forward to": search, selected chips, alphabetical sections, circular
 * check, and a floating confirm button.
 */
function ContactPicker({
  className,
  contacts,
  selected = [],
  onSelectedChange,
  query,
  onQueryChange,
  multiple = true,
  max,
  onConfirm,
  onPick,
  groupByLetter = true,
  searchPlaceholder = "Search name or number",
  header,
  title,
  renderEmpty,
  confirmLabel = "Next",
  ...props
}: Omit<React.ComponentProps<"div">, "onChange"> & {
  contacts: PickerContact[]
  selected?: string[]
  onSelectedChange?: (ids: string[]) => void
  query: string
  onQueryChange: (query: string) => void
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
  /** Section heading above the contacts ("Contacts on WhatsApp"). */
  title?: React.ReactNode
  /** Replaces the default "No results found" text, e.g. an unknown-number row. */
  renderEmpty?: (query: string) => React.ReactNode
  /** Accessible name of the floating confirm button ("Send selected contacts"). */
  confirmLabel?: string
}) {
  const toggle = (c: PickerContact) => {
    if (!multiple) {
      onPick?.(c)
      return
    }
    if (selected.includes(c.id))
      onSelectedChange?.(selected.filter((id) => id !== c.id))
    else if (max == null || selected.length < max)
      onSelectedChange?.([...selected, c.id])
  }

  const filtered = contacts.filter((c) =>
    `${c.name} ${c.subtitle ?? ""}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  )
  const groups = React.useMemo(() => {
    if (!groupByLetter || query) return [["", filtered]] as const
    const map = new Map<string, PickerContact[]>()
    for (const c of [...filtered].sort((a, b) =>
      a.name.localeCompare(b.name)
    )) {
      const k =
        c.name[0]?.toUpperCase().normalize("NFD").replace(/\p{M}/gu, "") ?? "#"
      const key = /[A-Z]/.test(k) ? k : "#"
      map.set(key, [...(map.get(key) ?? []), c])
    }
    return [...map.entries()]
  }, [filtered, groupByLetter, query])

  const chosen = contacts.filter((c) => selected.includes(c.id))

  return (
    <div
      data-slot="contact-picker"
      className={cn("relative flex h-full min-h-0 flex-col", className)}
      {...props}
    >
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
                <IcClose className="size-3.5" />
              </button>
            </span>
          ))}
        </div>
      )}

      <div className="px-4 py-2">
        <div className="flex h-10 items-center gap-2 rounded-full bg-wa-wash px-3 ring-ring focus-within:bg-background focus-within:ring-2">
          <IcSearch className="size-5 shrink-0 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted-foreground"
          />
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto pb-24">
        {!query && header}
        {title && filtered.length > 0 && (
          <h3 className="px-7 pt-5 pb-2 text-base text-wa-action-emphasized">
            {title}
          </h3>
        )}
        {groups.map(([letter, items]) => (
          <section key={letter || "all"}>
            {letter && (
              <h3 className="px-7 pt-5 pb-2 text-sm font-medium text-wa-action-emphasized">
                {letter}
              </h3>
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
                        isSelected &&
                          "border-primary bg-primary text-primary-foreground"
                      )}
                    >
                      {isSelected && (
                        <IcCheck className="size-[18px] shrink-0" />
                      )}
                    </span>
                  )}
                  <span className="shrink-0">{c.avatar}</span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-base leading-[21px]">
                      {c.name}
                    </span>
                    {c.subtitle && (
                      <span className="truncate text-sm text-muted-foreground">
                        {c.subtitle}
                      </span>
                    )}
                  </span>
                  {c.tag && (
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {c.tag}
                    </span>
                  )}
                </button>
              )
            })}
          </section>
        ))}
        {filtered.length === 0 &&
          (renderEmpty ? (
            renderEmpty(query)
          ) : (
            <p className="p-8 text-center text-sm text-muted-foreground">
              No results found for “{query}”
            </p>
          ))}
      </div>

      {multiple && onConfirm && selected.length > 0 && (
        <div className="absolute inset-x-0 bottom-0 flex justify-center bg-linear-to-t from-wa-wash via-wa-wash/80 to-transparent pt-8 pb-6 duration-200 animate-in fade-in-0 slide-in-from-bottom-4">
          <button
            type="button"
            aria-label={confirmLabel}
            onClick={() => onConfirm(selected)}
            className="flex size-[52px] cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-wa-floating transition-transform active:scale-95"
          >
            <IcArrowForward className="size-6" />
          </button>
        </div>
      )}
    </div>
  )
}

export type Country = {
  code: string
  name: string
  dial: string
  /** Digits in a national number. */ length: number
}

export const COUNTRIES: Country[] = [
  { code: "BR", name: "Brazil", dial: "+55", length: 11 },
  { code: "PT", name: "Portugal", dial: "+351", length: 9 },
  { code: "US", name: "United States", dial: "+1", length: 10 },
  { code: "MX", name: "Mexico", dial: "+52", length: 10 },
  { code: "IN", name: "India", dial: "+91", length: 10 },
]

/** Lookup result shown under the number. */
export type PhoneLookup =
  | "on-whatsapp"
  | "in-contacts"
  | "not-on-whatsapp"
  | "not-on-whatsapp-invite"
  | "invalid"

const LOOKUP_TEXT: Record<PhoneLookup, string> = {
  "on-whatsapp": "This phone number is on WhatsApp.",
  "in-contacts": "This phone number is already in your contacts.",
  "not-on-whatsapp": "This phone number is not on WhatsApp.",
  "not-on-whatsapp-invite":
    "This phone number isn't on WhatsApp. Invite them from your primary device.",
  invalid: "Enter a valid phone number for the selected country.",
}

/**
 * Country + phone number pair from the new / edit contact form, with the
 * WhatsApp lookup line under it.
 */
function ContactPhoneNumberFields({
  className,
  countries = COUNTRIES,
  country,
  onCountryChange,
  value,
  onValueChange,
  lookup,
  onViewContact,
  onInvite,
  ...props
}: Omit<React.ComponentProps<"div">, "onChange"> & {
  countries?: Country[]
  country: string
  onCountryChange: (code: string) => void
  value: string
  onValueChange: (value: string) => void
  lookup?: PhoneLookup
  onViewContact?: () => void
  onInvite?: () => void
}) {
  const c = countries.find((x) => x.code === country) ?? countries[0]
  const id = React.useId()
  return (
    <div
      data-slot="contact-phone-number-fields"
      className={cn("flex flex-col gap-1.5", className)}
      {...props}
    >
      <div className="flex gap-3">
        <label className="flex w-32 shrink-0 flex-col gap-1">
          <span className="text-xs text-muted-foreground">Country</span>
          <select
            aria-label="Select country"
            value={c.code}
            onChange={(e) => onCountryChange(e.target.value)}
            className="h-9 cursor-pointer border-b-2 border-wa-outline bg-transparent text-[15px] outline-none focus:border-primary"
          >
            {countries.map((x) => (
              <option key={x.code} value={x.code}>
                {x.code} {x.dial}
              </option>
            ))}
          </select>
        </label>
        <label className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="text-xs text-muted-foreground">Phone</span>
          <input
            inputMode="tel"
            value={value}
            onChange={(e) =>
              onValueChange(e.target.value.replace(/[^\d ()-]/g, ""))
            }
            aria-invalid={lookup === "invalid" || undefined}
            aria-describedby={lookup ? id : undefined}
            className="h-9 border-b-2 border-wa-outline bg-transparent text-[15px] outline-none focus:border-primary aria-invalid:border-destructive"
          />
        </label>
      </div>
      {lookup && (
        <p
          id={id}
          role="status"
          className={cn(
            "text-[13px]",
            lookup === "invalid" ? "text-destructive" : "text-muted-foreground"
          )}
        >
          {LOOKUP_TEXT[lookup]}{" "}
          {lookup === "in-contacts" && onViewContact && (
            <button
              type="button"
              onClick={onViewContact}
              className="cursor-pointer text-wa-action-emphasized hover:underline"
            >
              View contact
            </button>
          )}
          {lookup === "not-on-whatsapp" && onInvite && (
            <button
              type="button"
              onClick={onInvite}
              className="cursor-pointer text-wa-action-emphasized hover:underline"
            >
              Invite to WhatsApp
            </button>
          )}
        </p>
      )}
    </div>
  )
}

/** Picker row for a typed number that matches no contact. */
function UnknownContactSection({
  number,
  blocked,
  ...props
}: React.ComponentProps<typeof ListItem> & {
  number: string
  blocked?: boolean
}) {
  return (
    <section data-slot="unknown-contact">
      <h3 className="px-7 pt-5 pb-2 text-base text-wa-action-emphasized">
        Matches this number
      </h3>
      <ListItem role={undefined} {...props}>
        <ListItemIcon variant="muted">#</ListItemIcon>
        <ListItemContent>
          <ListItemTitle>{number}</ListItemTitle>
          <ListItemDescription className="truncate">
            {blocked ? "Contact is blocked" : "Unknown contact"}
          </ListItemDescription>
        </ListItemContent>
      </ListItem>
    </section>
  )
}

export {
  ContactPicker,
  useContactPicker,
  ContactPhoneNumberFields,
  UnknownContactSection,
}
