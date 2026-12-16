"use client"

import * as React from "react"

import {
  ChatSearchDrawer,
  type SearchHit,
} from "@/registry/fastwa/ui/chat-search-drawer"

const messages: SearchHit[] = [
  {
    id: "1",
    date: "Today",
    text: "Just pushed the new prototype 🚀",
    author: "Ana",
  },
  {
    id: "2",
    date: "Yesterday",
    text: "The prototype looks great",
    author: "Pedro",
  },
  { id: "3", date: "12/09/2026", text: "Sprint review at 3pm" },
]

export default function ChatSearchDrawerDemo() {
  const [query, setQuery] = React.useState("prototype")
  const results = query
    ? messages.filter((m) => m.text.toLowerCase().includes(query.toLowerCase()))
    : []
  return (
    <div className="h-[380px] w-full max-w-md overflow-hidden rounded-2xl border">
      <ChatSearchDrawer
        query={query}
        onQueryChange={setQuery}
        results={results}
        title="Product Team"
      />
    </div>
  )
}
