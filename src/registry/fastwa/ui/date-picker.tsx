"use client"

import * as React from "react"
import {
  IcCalendarMonth,
  IcChevronLeft,
  IcChevronRight,
} from "@/registry/fastwa/lib/icons"

import { cn } from "@/lib/utils"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/fastwa/ui/popover"

const pad = (n: number) => String(n).padStart(2, "0")
/** dd/mm/yyyy, the format the text field accepts. */
export const formatDate = (d: Date) =>
  `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`

export function parseDate(text: string): Date | null {
  const m = text.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)
  if (!m) return null
  const d = new Date(+m[3], +m[2] - 1, +m[1])
  return d.getDate() === +m[1] && d.getMonth() === +m[2] - 1 ? d : null
}

const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString()

/** Month on screen and today's date, for a Calendar: `<DatePickerCalendar {...useDatePickerCalendar(value)} />`. */
function useDatePickerCalendar(value?: Date | null) {
  const [today] = React.useState(() => new Date())
  const [month, onMonthChange] = React.useState(value ?? today)
  return { month, onMonthChange, today }
}

/**
 * Month grid with the "Previous month" /
 * "Next month" header.
 */
function DatePickerCalendar({
  className,
  value,
  onValueChange,
  month,
  onMonthChange,
  today,
  min,
  disablePast,
  ...props
}: Omit<React.ComponentProps<"div">, "onChange"> & {
  value?: Date | null
  onValueChange: (d: Date) => void
  /** Any day of the month on screen. */
  month: Date
  onMonthChange: (month: Date) => void
  today: Date
  /** Days before this are disabled. */
  min?: Date
  /** Disable days before today. */
  disablePast?: boolean
}) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1).getDay()
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const cells = [
    ...Array.from({ length: first }, () => null),
    ...Array.from(
      { length: days },
      (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1)
    ),
  ]
  const shift = (n: number) =>
    onMonthChange(new Date(month.getFullYear(), month.getMonth() + n, 1))
  const lower = min ?? (disablePast ? today : undefined)
  const floor =
    lower && new Date(lower.getFullYear(), lower.getMonth(), lower.getDate())
  return (
    <div
      data-slot="date-picker-calendar"
      className={cn("w-[280px] p-3", className)}
      {...props}
    >
      <div className="flex items-center justify-between pb-2">
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => shift(-1)}
          className="flex size-8 cursor-pointer items-center justify-center rounded-full hover:bg-wa-highlight"
        >
          <IcChevronLeft className="size-4" />
        </button>
        <span className="text-sm font-medium">
          {month.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </span>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => shift(1)}
          className="flex size-8 cursor-pointer items-center justify-center rounded-full hover:bg-wa-highlight"
        >
          <IcChevronRight className="size-4" />
        </button>
      </div>
      <div role="grid" className="grid grid-cols-7 gap-0.5 text-center text-sm">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <span key={i} className="py-1 text-xs text-muted-foreground">
            {d}
          </span>
        ))}
        {cells.map((d, i) =>
          d ? (
            <button
              key={i}
              type="button"
              role="gridcell"
              aria-selected={value ? sameDay(d, value) : false}
              disabled={floor ? d < floor : false}
              onClick={() => onValueChange(d)}
              className={cn(
                "mx-auto flex size-9 cursor-pointer items-center justify-center rounded-full hover:bg-wa-highlight disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent",
                sameDay(d, today) && "font-semibold text-wa-action-emphasized",
                value &&
                  sameDay(d, value) &&
                  "bg-primary text-primary-foreground hover:bg-primary"
              )}
            >
              {d.getDate()}
            </button>
          ) : (
            <span key={i} />
          )
        )}
      </div>
    </div>
  )
}

/** Typed text, popover and month of a DatePicker. The date itself is yours. */
function useDatePicker({
  value,
  onValueChange,
}: {
  value: Date | null
  onValueChange: (d: Date | null) => void
}) {
  const [text, setText] = React.useState(value ? formatDate(value) : "")
  const [open, setOpen] = React.useState(false)
  return {
    value,
    onValueChange,
    text,
    setText,
    open,
    setOpen,
    calendar: useDatePickerCalendar(value),
  }
}

type DatePickerContextValue = ReturnType<typeof useDatePicker> & {
  invalid: boolean
  min?: Date
  disablePast?: boolean
}

const DatePickerContext = React.createContext<DatePickerContextValue | null>(
  null
)

function useDatePickerContext() {
  const context = React.useContext(DatePickerContext)
  if (!context)
    throw new Error("DatePicker parts must be used in a <DatePicker>")
  return context
}

/**
 * Text field with a calendar popover: typed dates are validated and show "Invalid date".
 *
 * Pass the parts as children to arrange it yourself.
 */
function DatePicker({
  className,
  state,
  min,
  disablePast,
  label = "Date",
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  /** From `useDatePicker({ value, onValueChange })`. */
  state: ReturnType<typeof useDatePicker>
  min?: Date
  disablePast?: boolean
  label?: string
}) {
  const invalid = state.text !== "" && !parseDate(state.text)
  return (
    <DatePickerContext value={{ ...state, invalid, min, disablePast }}>
      <div
        data-slot="date-picker"
        className={cn("flex flex-col gap-1", className)}
        {...props}
      >
        {children ?? (
          <>
            <span className="text-xs text-muted-foreground">{label}</span>
            <DatePickerField>
              <DatePickerInput aria-label={label} />
              <DatePickerTrigger />
            </DatePickerField>
            <DatePickerError />
          </>
        )}
      </div>
    </DatePickerContext>
  )
}

/** The underlined row with the input and the calendar button. */
function DatePickerField({ className, ...props }: React.ComponentProps<"div">) {
  const { invalid } = useDatePickerContext()
  return (
    <div
      data-slot="date-picker-field"
      className={cn(
        "flex items-center gap-1 border-b-2 border-wa-outline focus-within:border-primary aria-invalid:border-destructive",
        className
      )}
      aria-invalid={invalid || undefined}
      {...props}
    />
  )
}

function DatePickerInput({
  className,
  onChange,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue">) {
  const { text, setText, onValueChange, invalid } = useDatePickerContext()
  return (
    <input
      data-slot="date-picker-input"
      placeholder="dd/mm/yyyy"
      aria-invalid={invalid || undefined}
      className={cn(
        "h-9 min-w-0 flex-1 bg-transparent text-[15px] outline-none",
        className
      )}
      {...props}
      value={text}
      onChange={(e) => {
        onChange?.(e)
        setText(e.target.value)
        onValueChange(parseDate(e.target.value))
      }}
    />
  )
}

/** Button that opens the calendar. `children` replace it with your own. */
function DatePickerTrigger({ children }: { children?: React.ReactElement }) {
  const {
    open,
    setOpen,
    calendar,
    value,
    onValueChange,
    setText,
    min,
    disablePast,
  } = useDatePickerContext()
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        {children ?? (
          <button
            type="button"
            aria-label="Open calendar"
            className="flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-wa-highlight"
          >
            <IcCalendarMonth className="size-5" />
          </button>
        )}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-auto p-0">
        <DatePickerCalendar
          {...calendar}
          value={value}
          min={min}
          disablePast={disablePast}
          onValueChange={(d) => {
            setText(formatDate(d))
            onValueChange(d)
            setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

/** Shown while the typed date doesn't exist. */
function DatePickerError({
  className,
  children = "Invalid date",
  ...props
}: React.ComponentProps<"span">) {
  const { invalid } = useDatePickerContext()
  if (!invalid) return null
  return (
    <span
      data-slot="date-picker-error"
      role="alert"
      className={cn("text-[13px] text-destructive", className)}
      {...props}
    >
      {children}
    </span>
  )
}

export {
  DatePickerCalendar,
  DatePicker,
  useDatePickerCalendar,
  useDatePicker,
  useDatePickerContext,
  DatePickerField,
  DatePickerInput,
  DatePickerTrigger,
  DatePickerError,
}
