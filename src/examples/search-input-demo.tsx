"use client"

import * as React from "react"

import { SearchInput } from "@/registry/fastwa/ui/search-input"

export default function SearchInputDemo() {
  const [query, setQuery] = React.useState("")
  return (
    <div className="w-full max-w-sm">
      <SearchInput value={query} onValueChange={setQuery} />
    </div>
  )
}
