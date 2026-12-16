"use client"

import * as React from "react"
import { IcAdd } from "@/registry/fastwa/icons/ic-add"
import { IcLock } from "@/registry/fastwa/icons/ic-lock"
import { IcMoreVert } from "@/registry/fastwa/icons/ic-more-vert"
import { IcStatus } from "@/registry/fastwa/icons/ic-status"

import {
  Avatar,
  AvatarFallback,
  getAvatarColor,
} from "@/registry/fastwa/ui/avatar"
import { PanelTitle } from "@/registry/fastwa/ui/chat-header"
import { Button } from "@/registry/fastwa/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/fastwa/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/fastwa/ui/dropdown-menu"
import { RadioGroup, RadioGroupItem } from "@/registry/fastwa/ui/radio-group"
import {
  StatusListItem,
  StatusImageRing,
  StatusViewer,
  useStatusViewer,
  type StatusUpdate,
} from "@/registry/fastwa/ui/status"

type Contact = {
  id: string
  name: string
  time: string
  updates: StatusUpdate[]
  seen: number
}

const contacts: Contact[] = [
  {
    id: "1",
    name: "Marina Costa",
    time: "Today at 10:02",
    seen: 0,
    updates: [
      {
        id: "a",
        type: "text",
        text: "Good morning! ☀️",
        background: "#1b8755",
      },
      {
        id: "b",
        type: "text",
        text: "Sprint review at 3pm",
        background: "#5e47de",
      },
    ],
  },
  {
    id: "2",
    name: "Lucas Almeida",
    time: "Today at 08:47",
    seen: 1,
    updates: [
      { id: "c", type: "text", text: "New setup 🖥️", background: "#0063cb" },
      { id: "d", type: "text", text: "Coffee time ☕", background: "#c4532d" },
      { id: "e", type: "text", text: "Let's go!", background: "#d42a66" },
    ],
  },
  {
    id: "3",
    name: "Rafael Souza",
    time: "Yesterday at 21:13",
    seen: 1,
    updates: [
      { id: "f", type: "text", text: "Weekend 🌊", background: "#027eb5" },
    ],
  },
]

function ContactAvatar({ name }: { name: string }) {
  return (
    <Avatar className="size-full">
      <AvatarFallback color={getAvatarColor(name)}>
        {name
          .split(" ")
          .map((p) => p[0])
          .slice(0, 2)
          .join("")}
      </AvatarFallback>
    </Avatar>
  )
}

/** Keyed by contact, so pause, sound and reply start over with each one. */
function ContactStatus(
  props: Omit<React.ComponentProps<typeof StatusViewer>, "state">
) {
  return <StatusViewer state={useStatusViewer()} {...props} />
}

export function StatusApp() {
  const [open, setOpen] = React.useState<number | null>(null)
  const [seen, setSeen] = React.useState(() =>
    Object.fromEntries(contacts.map((c) => [c.id, c.seen]))
  )
  const [index, setIndex] = React.useState(0)
  /** Posting state of My status. */
  const [posting, setPosting] = React.useState<"idle" | "sending" | "posted">(
    "idle"
  )
  const [privacy, setPrivacy] = React.useState<null | string>(null)
  const [e2e, setE2e] = React.useState(false)
  const [audience, setAudience] = React.useState("My contacts")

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
      aria-label={`View status: ${c.name}`}
      ring={
        <StatusImageRing total={c.updates.length} seen={seen[c.id]}>
          <ContactAvatar name={c.name} />
        </StatusImageRing>
      }
      name={c.name}
      time={c.time}
    />
  )

  return (
    <div className="@container relative flex h-full min-h-[640px] w-full min-w-[748px] overflow-hidden bg-background">
      <aside
        aria-label="Status tab drawer"
        className="flex w-[45%] max-w-[566px] @min-[901px]:w-[40%] @min-[1301px]:w-[30%] shrink-0 flex-col border-r"
      >
        <div className="flex h-16 items-center px-5">
          <PanelTitle className="flex-1">Status</PanelTitle>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Status menu">
                <IcMoreVert />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={() => setPrivacy(audience)}>
                Status privacy
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <button
            type="button"
            onClick={() => {
              setPosting("sending")
              setTimeout(() => setPosting("posted"), 1500)
            }}
            className="mx-3 flex h-[72px] w-[calc(100%-1.5rem)] cursor-pointer items-center gap-3 rounded-xl px-3 text-left hover:bg-wa-highlight"
          >
            <span className="relative">
              <Avatar size="md">
                <AvatarFallback color="green">ME</AvatarFallback>
              </Avatar>
              <span className="absolute -right-0.5 -bottom-0.5 flex size-5 items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground">
                <IcAdd className="size-3" />
              </span>
            </span>
            <span className="flex flex-col">
              <span className="text-base">My status</span>
              <span className="text-sm text-muted-foreground">
                {posting === "sending"
                  ? "Sending..."
                  : posting === "posted"
                    ? "Just now"
                    : "Click to add status update"}
              </span>
            </span>
          </button>
          {recent.length > 0 && (
            <h3 className="px-6 pt-4 pb-1 text-sm font-medium text-wa-action-emphasized">
              Recent
            </h3>
          )}
          {recent.map(row)}
          {viewed.length > 0 && (
            <h3 className="px-6 pt-4 pb-1 text-sm font-medium text-muted-foreground">
              Viewed
            </h3>
          )}
          {viewed.map(row)}
        </div>
      </aside>
      <main className="flex flex-1 flex-col items-center justify-center gap-4 bg-wa-wash text-center">
        <IcStatus className="size-16 text-muted-foreground" />
        <h2 className="text-[32px] leading-10 font-light">Share statuses</h2>
        <p className="max-w-[420px] text-sm text-muted-foreground">
          Share photos, videos and text that disappear after 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setE2e(true)}
          className="mt-8 flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground hover:underline"
        >
          <IcLock className="size-3" /> Your statuses are end-to-end encrypted
        </button>
        <Dialog open={e2e} onOpenChange={setE2e}>
          <DialogContent size="md">
            <DialogHeader>
              <DialogTitle>Your status and chats are private</DialogTitle>
              <DialogDescription>
                End-to-end encryption keeps your statuses and personal messages
                between you and the people you choose. Not even WhatsApp can see
                them. This includes your:
              </DialogDescription>
            </DialogHeader>
            <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
              <li>Status updates</li>
              <li>Text and voice messages</li>
              <li>Photos, videos and documents</li>
            </ul>
            <DialogFooter>
              <DialogClose asChild>
                <Button>OK</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>

      {current && (
        <div className="absolute inset-0 z-20 animate-in fade-in-0">
          <ContactStatus
            key={current.id}
            updates={current.updates}
            index={index}
            onIndexChange={(i) => {
              setIndex(i)
              setSeen((s) => ({
                ...s,
                [current.id]: Math.max(s[current.id], i),
              }))
            }}
            onEnd={() => {
              setSeen((s) => ({ ...s, [current.id]: current.updates.length }))
              const next = contacts.findIndex(
                (c, i) => i > open! && seen[c.id] < c.updates.length
              )
              if (next >= 0) openContact(contacts[next])
              else setOpen(null)
            }}
            onClose={() => setOpen(null)}
            onReply={() => {}}
            author={
              <div className="flex items-center gap-3">
                <span className="size-10">
                  <ContactAvatar name={current.name} />
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-medium">{current.name}</span>
                  <span className="text-xs text-white/60">{current.time}</span>
                </span>
              </div>
            }
          />
        </div>
      )}
      {/* Status privacy, with Close friends */}
      <Dialog
        open={privacy !== null}
        onOpenChange={(o) => !o && setPrivacy(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Status privacy</DialogTitle>
            <DialogDescription>Who can see my status updates</DialogDescription>
          </DialogHeader>
          <RadioGroup
            value={privacy ?? audience}
            onValueChange={setPrivacy}
            className="gap-0"
          >
            {[
              "My contacts",
              "My contacts except...",
              "Only share with...",
              "Close friends",
            ].map((o) => (
              <label
                key={o}
                className="flex h-12 cursor-pointer items-center gap-4 px-1 text-base"
              >
                <RadioGroupItem value={o} /> {o}
              </label>
            ))}
          </RadioGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              onClick={() => {
                setAudience(privacy ?? audience)
                setPrivacy(null)
              }}
            >
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
