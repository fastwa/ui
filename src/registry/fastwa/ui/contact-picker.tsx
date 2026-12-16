"use client"

import * as React from "react"
import {
  IcArrowForward,
  IcCheck,
  IcClose,
  IcSearch,
} from "@/registry/fastwa/lib/icons"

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

type ContactPickerContextValue = {
  contacts: PickerContact[]
  selected: string[]
  query: string
  onQueryChange: (query: string) => void
  multiple: boolean
  /** Selects or drops a contact; in single mode, picks it. */
  toggle: (contact: PickerContact) => void
  groupByLetter: boolean
}

const ContactPickerContext =
  React.createContext<ContactPickerContextValue | null>(null)

function useContactPickerContext() {
  const context = React.useContext(ContactPickerContext)
  if (!context)
    throw new Error("ContactPicker parts must be used in a <ContactPicker>")
  return context
}

const matchesQuery = (c: PickerContact, query: string) =>
  `${c.name} ${c.subtitle ?? ""}`
    .toLowerCase()
    .includes(query.trim().toLowerCase())

/**
 * Contact picker used by "New chat", "New group", "Add participants" and
 * "Forward to": search, selected chips, alphabetical sections, circular
 * check, and a floating confirm button.
 *
 * Pass the parts as children to arrange it yourself.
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
  searchPlaceholder,
  header,
  title,
  renderEmpty,
  confirmLabel,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "onChange" | "title"> & {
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

  return (
    <ContactPickerContext
      value={{
        contacts,
        selected,
        query,
        onQueryChange,
        multiple,
        toggle,
        groupByLetter,
      }}
    >
      <div
        data-slot="contact-picker"
        className={cn("relative flex h-full min-h-0 flex-col", className)}
        {...props}
      >
        {children ?? (
          <>
            <ContactPickerSelected />
            <ContactPickerSearch placeholder={searchPlaceholder} />
            <ContactPickerContent>
              {!query && header}
              {title && contacts.some((c) => matchesQuery(c, query)) && (
                <ContactPickerTitle>{title}</ContactPickerTitle>
              )}
              <ContactPickerList />
              <ContactPickerEmpty>
                {renderEmpty && (renderEmpty(query) ?? null)}
              </ContactPickerEmpty>
            </ContactPickerContent>
            {onConfirm && (
              <ContactPickerConfirm
                aria-label={confirmLabel}
                onClick={() => onConfirm(selected)}
              />
            )}
          </>
        )}
      </div>
    </ContactPickerContext>
  )
}

/** Chips of the selected contacts, with a button to drop each one. */
function ContactPickerSelected({
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children">) {
  const { contacts, selected, multiple, toggle } = useContactPickerContext()
  const chosen = contacts.filter((c) => selected.includes(c.id))
  if (!multiple || chosen.length === 0) return null
  return (
    <div
      data-slot="contact-picker-selected"
      className={cn(
        "flex max-h-32 flex-wrap gap-2 overflow-y-auto px-4 pt-2",
        className
      )}
      {...props}
    >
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
  )
}

/** Search field. `className` goes to the pill, everything else to the input. */
function ContactPickerSearch({
  className,
  onChange,
  placeholder = "Search name or number",
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue">) {
  const { query, onQueryChange } = useContactPickerContext()
  return (
    <div className="px-4 py-2">
      <div
        data-slot="contact-picker-search"
        className={cn(
          "flex h-10 items-center gap-2 rounded-full bg-wa-wash px-3 ring-ring focus-within:bg-background focus-within:ring-2",
          className
        )}
      >
        <IcSearch className="size-5 shrink-0 text-muted-foreground" />
        <input
          placeholder={placeholder}
          aria-label={placeholder}
          className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted-foreground"
          {...props}
          value={query}
          onChange={(e) => {
            onChange?.(e)
            onQueryChange(e.target.value)
          }}
        />
      </div>
    </div>
  )
}

/** The part that scrolls. */
function ContactPickerContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="contact-picker-content"
      className={cn("min-h-0 flex-1 overflow-y-auto pb-24", className)}
      {...props}
    />
  )
}

/** Heading of the whole list. */
function ContactPickerTitle({
  className,
  ...props
}: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="contact-picker-title"
      className={cn(
        "px-7 pt-5 pb-2 text-base text-wa-action-emphasized",
        className
      )}
      {...props}
    />
  )
}

/** Contacts that match the search, under their letter while there is none. */
function ContactPickerList() {
  const { contacts, query, groupByLetter } = useContactPickerContext()
  const groups = React.useMemo(() => {
    const filtered = contacts.filter((c) => matchesQuery(c, query))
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
  }, [contacts, groupByLetter, query])

  return groups.map(([letter, items]) => (
    <section key={letter || "all"}>
      {letter && (
        <h3 className="px-7 pt-5 pb-2 text-sm font-medium text-wa-action-emphasized">
          {letter}
        </h3>
      )}
      {items.map((c) => (
        <ContactPickerItem key={c.id} contact={c} />
      ))}
    </section>
  ))
}

/** One contact. `children` replace what is after the check. */
function ContactPickerItem({
  className,
  contact: c,
  onClick,
  children,
  ...props
}: React.ComponentProps<"button"> & { contact: PickerContact }) {
  const { selected, multiple, toggle } = useContactPickerContext()
  const isSelected = selected.includes(c.id)
  return (
    <button
      type="button"
      data-slot="contact-picker-item"
      role={multiple ? "checkbox" : "option"}
      aria-checked={multiple ? isSelected : undefined}
      disabled={c.disabled}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) toggle(c)
      }}
      className={cn(
        "mx-3 flex h-[72px] w-[calc(100%-1.5rem)] cursor-pointer items-center gap-3 rounded-xl px-3 text-left transition-colors hover:bg-wa-highlight disabled:cursor-default disabled:opacity-40",
        className
      )}
      {...props}
    >
      {multiple && (
        <span
          className={cn(
            "flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-wa-outline transition-colors",
            isSelected && "border-primary bg-primary text-primary-foreground"
          )}
        >
          {isSelected && <IcCheck className="size-[18px] shrink-0" />}
        </span>
      )}
      {children ?? (
        <>
          <span className="shrink-0">{c.avatar}</span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-base leading-[21px]">{c.name}</span>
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
        </>
      )}
    </button>
  )
}

/** Shown when the search matches nobody. */
function ContactPickerEmpty({ children }: { children?: React.ReactNode }) {
  const { contacts, query } = useContactPickerContext()
  if (contacts.some((c) => matchesQuery(c, query))) return null
  if (children !== undefined) return children
  return (
    <p className="p-8 text-center text-sm text-muted-foreground">
      No results found for “{query}”
    </p>
  )
}

/** Floating round button, once somebody is selected. */
function ContactPickerConfirm({
  className,
  children = <IcArrowForward className="size-6" />,
  "aria-label": label = "Next",
  ...props
}: React.ComponentProps<"button">) {
  const { multiple, selected } = useContactPickerContext()
  if (!multiple || selected.length === 0) return null
  return (
    <div className="absolute inset-x-0 bottom-0 flex justify-center bg-linear-to-t from-wa-wash via-wa-wash/80 to-transparent pt-8 pb-6 duration-200 animate-in fade-in-0 slide-in-from-bottom-4">
      <button
        type="button"
        data-slot="contact-picker-confirm"
        aria-label={label}
        className={cn(
          "flex size-[52px] cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-wa-floating transition-transform active:scale-95",
          className
        )}
        {...props}
      >
        {children}
      </button>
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

type PhoneFieldsContextValue = {
  id: string
  countries: Country[]
  country: string
  onCountryChange: (code: string) => void
  value: string
  onValueChange: (value: string) => void
  lookup?: PhoneLookup
}

const PhoneFieldsContext = React.createContext<PhoneFieldsContextValue | null>(
  null
)

function usePhoneFields() {
  const context = React.useContext(PhoneFieldsContext)
  if (!context)
    throw new Error("Phone fields must be used in <ContactPhoneNumberFields>")
  return context
}

/**
 * Country + phone number pair from the new / edit contact form, with the
 * WhatsApp lookup line under it.
 *
 * Pass `ContactCountrySelect`, `ContactPhoneInput` and `ContactPhoneStatus` as
 * children to arrange it yourself.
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
  children,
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
  const id = React.useId()
  return (
    <PhoneFieldsContext
      value={{
        id,
        countries,
        country,
        onCountryChange,
        value,
        onValueChange,
        lookup,
      }}
    >
      <div
        data-slot="contact-phone-number-fields"
        className={cn("flex flex-col gap-1.5", className)}
        {...props}
      >
        {children ?? (
          <>
            <div className="flex gap-3">
              <label className="flex w-32 shrink-0 flex-col gap-1">
                <span className="text-xs text-muted-foreground">Country</span>
                <ContactCountrySelect />
              </label>
              <label className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="text-xs text-muted-foreground">Phone</span>
                <ContactPhoneInput />
              </label>
            </div>
            <ContactPhoneStatus
              onViewContact={onViewContact}
              onInvite={onInvite}
            />
          </>
        )}
      </div>
    </PhoneFieldsContext>
  )
}

function ContactCountrySelect({
  className,
  onChange,
  ...props
}: Omit<
  React.ComponentProps<"select">,
  "value" | "defaultValue" | "children"
>) {
  const { countries, country, onCountryChange } = usePhoneFields()
  return (
    <select
      data-slot="contact-country-select"
      aria-label="Select country"
      className={cn(
        "h-9 cursor-pointer border-b-2 border-wa-outline bg-transparent text-[15px] outline-none focus:border-primary",
        className
      )}
      {...props}
      value={
        countries.some((x) => x.code === country) ? country : countries[0]?.code
      }
      onChange={(e) => {
        onChange?.(e)
        onCountryChange(e.target.value)
      }}
    >
      {countries.map((x) => (
        <option key={x.code} value={x.code}>
          {x.code} {x.dial}
        </option>
      ))}
    </select>
  )
}

/** National number: keeps digits, spaces, parentheses and dashes. */
function ContactPhoneInput({
  className,
  onChange,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue">) {
  const { id, value, onValueChange, lookup } = usePhoneFields()
  return (
    <input
      data-slot="contact-phone-input"
      inputMode="tel"
      aria-invalid={lookup === "invalid" || undefined}
      aria-describedby={lookup ? id : undefined}
      className={cn(
        "h-9 border-b-2 border-wa-outline bg-transparent text-[15px] outline-none focus:border-primary aria-invalid:border-destructive",
        className
      )}
      {...props}
      value={value}
      onChange={(e) => {
        onChange?.(e)
        onValueChange(e.target.value.replace(/[^\d ()-]/g, ""))
      }}
    />
  )
}

/** What `lookup` found, with a link when there is something to do about it. */
function ContactPhoneStatus({
  className,
  onViewContact,
  onInvite,
  ...props
}: Omit<React.ComponentProps<"p">, "children" | "id"> & {
  onViewContact?: () => void
  onInvite?: () => void
}) {
  const { id, lookup } = usePhoneFields()
  if (!lookup) return null
  return (
    <p
      data-slot="contact-phone-status"
      id={id}
      role="status"
      className={cn(
        "text-[13px]",
        lookup === "invalid" ? "text-destructive" : "text-muted-foreground",
        className
      )}
      {...props}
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
  useContactPickerContext,
  ContactPickerSelected,
  ContactPickerSearch,
  ContactPickerContent,
  ContactPickerTitle,
  ContactPickerList,
  ContactPickerItem,
  ContactPickerEmpty,
  ContactPickerConfirm,
  usePhoneFields,
  ContactCountrySelect,
  ContactPhoneInput,
  ContactPhoneStatus,
}
