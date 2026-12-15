"use client"

import * as React from "react"

import { Calendar, DatePicker } from "@/registry/fastwa/ui/date-picker"

export default function DatePickerDemo() {
  const [date, setDate] = React.useState<Date | null>(null)
  return (
    <div className="flex flex-wrap items-start justify-center gap-8">
      <div className="rounded-2xl border p-3">
        <Calendar value={date} onValueChange={setDate} />
      </div>
      <DatePicker className="w-64" label="Date" value={date} onValueChange={setDate} />
    </div>
  )
}
