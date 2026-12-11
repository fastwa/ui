"use client"

import * as React from "react"
import { CircleDashed, Plus, Lock } from "lucide-react"

import { Avatar, AvatarFallback, getAvatarColor } from "@/registry/fastwa/ui/avatar"
import { PanelTitle } from "@/registry/fastwa/ui/chat-header"
import {
  StatusListItem,
  StatusRing,
  StatusViewer,
  type StatusUpdate,
} from "@/registry/fastwa/ui/status"

type Contact = { id: string; name: string; time: string; updates: StatusUpdate[]; seen: number }

const contacts: Contact[] = [
  {
    id: "1",
    name: "Marina Costa",
    time: "Today at 10:02",
    seen: 0,
    updates: [
      { id: "a", type: "text", text: "Bom dia! ☀️", background: "#1b8755" },
      { id: "b", type: "text", text: "Sprint review às 15h", background: "#5e47de" },
    ],
  },
  {
    id: "2",
    name: "Lucas Almeida",
    time: "Today at 08:47",
    seen: 1,
    updates: [
      { id: "c", type: "text", text: "Novo setup 🖥️", background: "#0063cb" },
      { id: "d", type: "text", text: "Café ☕", background: "#c4532d" },
      { id: "e", type: "text", text: "Bora!", background: "#d42a66" },
    ],
  },
  {
    id: "3",
    name: "Rafael Souza",
    time: "Yesterday at 21:13",
    seen: 1,
    updates: [{ id: "f", type: "text", text: "Fim de semana 🌊", background: "#027eb5" }],
  },
]

function ContactAvatar({ name }: { name: string }) {
  return (
    <Avatar className="size-full">
      <AvatarFallback color={getAvatarColor(name)}>
        {name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
      </AvatarFallback>
    </Avatar>
  )
}

export function StatusApp() {
  const [open, setOpen] = React.useState<number | null>(null)
  const [seen, setSeen] = React.useState(() => Object.fromEntries(contacts.map((c) => [c.id, c.seen])))
  const [index, setIndex] = React.useState(0)

  const recent = contacts.filter((c) => seen[c.id] < c.updates.length)
  const viewed = contacts.filter((c) => seen[c.id] >= c.updates.length)
  const current = open != null ? contacts[open] : null

  const openContact = (c: Contact) => {
    setIndex(Math.min(seen[c.id], c.updates.length - 1))
    setOpen(contacts.indexOf(c))
  }

  const row = (c: Contact) => (
    <StatusListItem
      key={c.id}
      onClick={() => openContact(c)}
      ring={
        <StatusRing total={c.updates.length} seen={seen[c.id]}>
          <ContactAvatar name={c.name} />
        </StatusRing>
      }
      name={c.name}
      time={c.time}
    />
  )

  return (
    <div className="relative flex h-full min-h-[640px] w-full overflow-hidden bg-background">
      <aside className="flex w-[clamp(300px,32%,420px)] shrink-0 flex-col border-r">
        <div className="flex h-16 items-center px-5">
          <PanelTitle>Status</PanelTitle>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <button type="button" className="mx-3 flex h-[72px] w-[calc(100%-1.5rem)] cursor-pointer items-center gap-3 rounded-xl px-3 text-left hover:bg-wa-highlight">
            <span className="relative">
              <Avatar size="md"><AvatarFallback color="green">EU</AvatarFallback></Avatar>
              <span className="absolute -right-0.5 -bottom-0.5 flex size-5 items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground">
                <Plus className="size-3 stroke-[3]" />
              </span>
            </span>
            <span className="flex flex-col">
              <span className="text-base">My status</span>
              <span className="text-sm text-muted-foreground">Click to add status update</span>
            </span>
          </button>
          {recent.length > 0 && <h3 className="px-6 pt-4 pb-1 text-sm font-medium text-wa-action-emphasized">Recent</h3>}
          {recent.map(row)}
          {viewed.length > 0 && <h3 className="px-6 pt-4 pb-1 text-sm font-medium text-muted-foreground">Viewed</h3>}
          {viewed.map(row)}
        </div>
      </aside>
      <main className="flex flex-1 flex-col items-center justify-center gap-4 bg-wa-wash text-center">
        <CircleDashed className="size-16 text-muted-foreground" />
        {/* WAWebMidDrawerEmptyState */}
        <h2 className="text-[32px] leading-10 font-light">Share statuses</h2>
        <p className="max-w-[420px] text-sm text-muted-foreground">
          Share photos, videos and text that disappear after 24 hours.
        </p>
        <p className="mt-8 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Lock className="size-3" /> Your statuses are end-to-end encrypted
        </p>
      </main>

      {current && (
        <div className="absolute inset-0 z-20 animate-in fade-in-0">
          <StatusViewer
            key={current.id}
            updates={current.updates}
            index={index}
            onIndexChange={(i) => {
              setIndex(i)
              setSeen((s) => ({ ...s, [current.id]: Math.max(s[current.id], i) }))
            }}
            onEnd={() => {
              setSeen((s) => ({ ...s, [current.id]: current.updates.length }))
              const next = contacts.findIndex((c, i) => i > open! && seen[c.id] < c.updates.length)
              if (next >= 0) openContact(contacts[next])
              else setOpen(null)
            }}
            onClose={() => setOpen(null)}
            onReply={() => {}}
            author={
              <div className="flex items-center gap-3">
                <span className="size-10"><ContactAvatar name={current.name} /></span>
                <span className="flex flex-col">
                  <span className="text-sm font-medium">{current.name}</span>
                  <span className="text-xs text-white/60">{current.time}</span>
                </span>
              </div>
            }
          />
        </div>
      )}
    </div>
  )
}
