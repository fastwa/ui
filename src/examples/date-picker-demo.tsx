"use client"

import * as React from "react"

import {
  DatePickerCalendar,
  DatePicker,
  useDatePickerCalendar,
  useDatePicker,
} from "@/registry/fastwa/ui/date-picker"

export default function DatePickerDemo() {
  const [date, setDate] = React.useState<Date | null>(null)
  const calendar = useDatePickerCalendar(date)
  const picker = useDatePicker({ value: date, onValueChange: setDate })
  return (
    <div className="flex flex-wrap items-start justify-center gap-8">
      <div className="rounded-2xl border p-3">
        <DatePickerCalendar
          {...calendar}
          value={date}
          onValueChange={setDate}
        />
      </div>
      <DatePicker className="w-64" label="Date" state={picker} />
    </div>
  )
}
