"use client"

import * as React from "react"
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/fastwa/ui/popover"

const pad = (n: number) => String(n).padStart(2, "0")
/** dd/mm/yyyy, the format the text field accepts. */
export const formatDate = (d: Date) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`

export function parseDate(text: string): Date | null {
  const m = text.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)
  if (!m) return null
  const d = new Date(+m[3], +m[2] - 1, +m[1])
  return d.getDate() === +m[1] && d.getMonth() === +m[2] - 1 ? d : null
}

const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString()

/**
 * Month grid (WDSDatePickerCalendar) with the "Previous month" /
 * "Next month" header.
 */
function Calendar({
  className,
  value,
  onValueChange,
  min,
  disablePast,
  ...props
}: Omit<React.ComponentProps<"div">, "onChange"> & {
  value?: Date | null
  onValueChange: (d: Date) => void
  /** Days before this are disabled. */
  min?: Date
  /** Disable days before today (read on the client when the grid mounts). */
  disablePast?: boolean
}) {
  const [today] = React.useState(() => new Date())
  const [month, setMonth] = React.useState(() => {
    const d = value ?? new Date()
    return new Date(d.getFullYear(), d.getMonth(), 1)
  })
  const first = month.getDay()
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const cells = [...Array.from({ length: first }, () => null), ...Array.from({ length: days }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))]
  const shift = (n: number) => setMonth((m) => new Date(m.getFullYear(), m.getMonth() + n, 1))
  const lower = min ?? (disablePast ? today : undefined)
  const floor = lower && new Date(lower.getFullYear(), lower.getMonth(), lower.getDate())
  return (
    <div data-slot="calendar" className={cn("w-[280px] p-3", className)} {...props}>
      <div className="flex items-center justify-between pb-2">
        <button type="button" aria-label="Previous month" onClick={() => shift(-1)} className="flex size-8 cursor-pointer items-center justify-center rounded-full hover:bg-wa-highlight">
          <ChevronLeft className="size-4" />
        </button>
        <span className="text-sm font-medium">{month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
        <button type="button" aria-label="Next month" onClick={() => shift(1)} className="flex size-8 cursor-pointer items-center justify-center rounded-full hover:bg-wa-highlight">
          <ChevronRight className="size-4" />
        </button>
      </div>
      <div role="grid" className="grid grid-cols-7 gap-0.5 text-center text-sm">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <span key={i} className="py-1 text-xs text-muted-foreground">{d}</span>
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
                value && sameDay(d, value) && "bg-primary text-primary-foreground hover:bg-primary"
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

/**
 * Text field with a calendar popover (WDSDatePickerTextFieldTrigger):
 * typed dates are validated and show "Invalid date".
 */
function DatePicker({
  className,
  value,
  onValueChange,
  min,
  disablePast,
  label = "Date",
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  value: Date | null
  onValueChange: (d: Date | null) => void
  min?: Date
  disablePast?: boolean
  label?: string
}) {
  const [text, setText] = React.useState(value ? formatDate(value) : "")
  const [open, setOpen] = React.useState(false)
  const invalid = text !== "" && !parseDate(text)
  return (
    <div data-slot="date-picker" className={cn("flex flex-col gap-1", className)} {...props}>
      <span className="text-xs text-muted-foreground">{label}</span>
      <div className="flex items-center gap-1 border-b-2 border-wa-outline focus-within:border-primary aria-invalid:border-destructive" aria-invalid={invalid || undefined}>
        <input
          aria-label={label}
          placeholder="dd/mm/yyyy"
          value={text}
          aria-invalid={invalid || undefined}
          onChange={(e) => {
            setText(e.target.value)
            onValueChange(parseDate(e.target.value))
          }}
          className="h-9 min-w-0 flex-1 bg-transparent text-[15px] outline-none"
        />
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <button type="button" aria-label="Open calendar" className="flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-wa-highlight">
              <CalendarDays className="size-5" />
            </button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-auto p-0">
            <Calendar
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
      </div>
      {invalid && <span role="alert" className="text-[13px] text-destructive">Invalid date</span>}
    </div>
  )
}

export { Calendar, DatePicker }
