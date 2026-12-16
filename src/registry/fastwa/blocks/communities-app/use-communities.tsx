"use client"

import * as React from "react"
import { toast } from "@/registry/fastwa/ui/toast"
import {
  COMMUNITIES,
  DEFAULT_DESCRIPTION,
  MAX_SUBGROUPS,
  SUGGESTIONS,
} from "./data"

/** State and actions of the communities app, shared with every part through context. */
export function useCommunitiesState() {
  const [communities, setCommunities] = React.useState(COMMUNITIES)
  const [activeId, setActiveId] = React.useState<string | null>("c1")
  const active = communities.find((c) => c.id === activeId)
  const [creating, setCreating] = React.useState(false)
  /** The introduction shows once before the first community form. */
  const [introSeen, setIntroSeen] = React.useState(false)
  /** Shown the first time a member opens a community. */
  const [welcome, setWelcome] = React.useState<string | null>(null)
  const welcomed = React.useRef(new Set<string>(["c1"]))
  const openCommunity = (id: string) => {
    setActiveId(id)
    setView("home")
    if (!welcomed.current.has(id)) {
      welcomed.current.add(id)
      setWelcome(id)
    }
  }
  const [draft, setDraft] = React.useState({
    name: "",
    description: DEFAULT_DESCRIPTION,
  })
  const [dialog, setDialog] = React.useState<
    | null
    | "settings"
    | "exit"
    | "delete"
    | "exitAnnouncements"
    | "report"
    | "suggest"
    | "selectAdmin"
    | "unavailable"
  >(null)
  const [suggestion, setSuggestion] = React.useState({
    name: "",
    description: "",
  })
  const [removing, setRemoving] = React.useState<string | null>(null)
  const [selfDemote, setSelfDemote] = React.useState(false)
  /** Demo switch that makes actions fail with the source error copy. */
  const [failing, setFailing] = React.useState(false)
  const [renaming, setRenaming] = React.useState<string | null>(null)
  const rename = (name: string) => {
    setCommunities((cs) =>
      cs.map((c) => (c.id === activeId ? { ...c, name } : c))
    )
    // The announcement group keeps its old name on failure.
    if (failing)
      toast.error("Announcement group name wasn't updated", {
        description:
          "The community name was updated, but the announcement group wasn't. Click to try again.",
        action: {
          label: "Try again",
          onClick: () => toast("Announcement group renamed"),
        },
      })
  }
  /** First visit to Announcements as an admin. */
  const [phoneNux, setPhoneNux] = React.useState<null | "open" | "seen">(null)
  /** Main area: community home or its Announcements chat. */
  const [view, setView] = React.useState<"home" | "announcements" | "group">(
    "home"
  )
  const [groupId, setGroupId] = React.useState<string | null>(null)
  const openGroup = (id: string) => {
    setGroupId(id)
    setView("group")
    setInfoTab(null)
  }
  /** Tab of the community info drawer, when open. */
  const [infoTab, setInfoTab] = React.useState<
    null | "community" | "announcements"
  >(null)
  const openAnnouncements = (id: string) => {
    setActiveId(id)
    setView("announcements")
    setInfoTab(null)
    if (id === "c1" && phoneNux === null) setPhoneNux("open")
  }
  const [pendingOpen, setPendingOpen] = React.useState(false)
  const [suggestions, setSuggestions] = React.useState(SUGGESTIONS)
  const [rejectAll, setRejectAll] = React.useState(false)
  const [full, setFull] = React.useState<
    null | { kind: "limit" } | { kind: "partial"; names: string[] }
  >(null)
  const approve = (ids: string[]) => {
    const c = communities.find((x) => x.id === activeId)
    if (!c) return
    const room = MAX_SUBGROUPS - (c.groups.length + 1)
    if (room <= 0) return setFull({ kind: "limit" })
    const picked = suggestions.filter((x) => ids.includes(x.id))
    const ok = picked.slice(0, room)
    const rest = picked.slice(room)
    setCommunities((cs) =>
      cs.map((x) =>
        x.id === c.id
          ? {
              ...x,
              groups: [
                ...x.groups,
                ...ok.map((g) => ({
                  id: g.id,
                  name: g.name,
                  members: 1,
                  joined: false,
                  access: "open" as const,
                  recent: true,
                })),
              ],
            }
          : x
      )
    )
    setSuggestions((ss) => ss.filter((x) => !ok.some((o) => o.id === x.id)))
    if (rest.length)
      setFull({ kind: "partial", names: rest.map((r) => r.name) })
  }
  /** Add groups flow: picker, then confirmation. */
  const [adding, setAdding] = React.useState<null | "pick" | "confirm">(null)
  const [picked, setPicked] = React.useState<string[]>([])
  const [groupQuery, setGroupQuery] = React.useState("")
  const [perms, setPerms] = React.useState({ members: "admins", groups: "all" })
  type Role = "owner" | "admin" | "member"
  const [members, setMembers] = React.useState<{ name: string; role: Role }[]>([
    { name: "Me", role: "owner" },
    { name: "Ana Ribeiro", role: "admin" },
    { name: "Pedro Martins", role: "member" },
    { name: "Carla Nunes", role: "member" },
  ])
  const [roleChange, setRoleChange] = React.useState<null | {
    name: string
    to: "admin" | "member"
  }>(null)
  const [ownerOpen, setOwnerOpen] = React.useState(false)
  const [newOwner, setNewOwner] = React.useState("")

  const create = () => {
    const name = draft.name.trim()
    if (!name) return
    const id = `c${Date.now()}`
    const initials = name
      .split(/\s+/)
      .map((p) => p[0])
      .slice(0, 2)
      .join("")
      .toUpperCase()
    setCommunities((cs) => [
      {
        id,
        name,
        initials,
        color: "cobalt",
        description: draft.description,
        announcements: { preview: "Welcome to the community!", time: "Now" },
        groups: [],
      },
      ...cs,
    ])
    setActiveId(id)
    setCreating(false)
    setDraft({ name: "", description: DEFAULT_DESCRIPTION })
  }

  const join = (cid: string, gid: string) => {
    setCommunities((cs) =>
      cs.map((c) =>
        c.id !== cid
          ? c
          : {
              ...c,
              groups: c.groups.map((g) =>
                g.id === gid
                  ? { ...g, joined: true, members: g.members + 1 }
                  : g
              ),
            }
      )
    )
    toast("You joined the group")
  }
  /** Questions + member tag before a join request. */
  const [joinForm, setJoinForm] = React.useState<null | {
    cid: string
    gid: string
    name: string
    answer: string
    tag: string
  }>(null)
  const [discardJoin, setDiscardJoin] = React.useState(false)
  const request = (cid: string, gid: string) => {
    setCommunities((cs) =>
      cs.map((c) =>
        c.id !== cid
          ? c
          : {
              ...c,
              groups: c.groups.map((g) =>
                g.id === gid ? { ...g, requested: true } : g
              ),
            }
      )
    )
    toast("Request sent to community admins")
  }

  return {
    pendingOpen,
    active,
    setPendingOpen,
    setDialog,
    suggestions,
    approve,
    setSuggestions,
    setRejectAll,
    creating,
    setCreating,
    introSeen,
    setIntroSeen,
    draft,
    setDraft,
    create,
    failing,
    setFailing,
    communities,
    openCommunity,
    activeId,
    openAnnouncements,
    setActiveId,
    view,
    groupId,
    setView,
    openGroup,
    setInfoTab,
    setPicked,
    setAdding,
    infoTab,
    members,
    setRenaming,
    setJoinForm,
    join,
    setSelfDemote,
    setRoleChange,
    setRemoving,
    setSuggestion,
    setNewOwner,
    setOwnerOpen,
    dialog,
    suggestion,
    perms,
    setPerms,
    roleChange,
    setMembers,
    ownerOpen,
    newOwner,
    removing,
    setCommunities,
    selfDemote,
    phoneNux,
    setPhoneNux,
    welcome,
    setWelcome,
    adding,
    picked,
    groupQuery,
    setGroupQuery,
    renaming,
    rename,
    rejectAll,
    full,
    setFull,
    joinForm,
    setDiscardJoin,
    request,
    discardJoin,
  }
}

export const CommunitiesContext = React.createContext<ReturnType<
  typeof useCommunitiesState
> | null>(null)

export function useCommunities() {
  const state = React.use(CommunitiesContext)
  if (!state)
    throw new Error("useCommunities must be used inside CommunitiesApp")
  return state
}
