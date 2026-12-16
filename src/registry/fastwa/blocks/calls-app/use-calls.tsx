"use client"

import * as React from "react"
import { type CallType } from "@/registry/fastwa/ui/call"
import { toast } from "@/registry/fastwa/ui/toast"
import { FAVORITE_CANDIDATES, log, type LogEntry } from "./data"

export function useTimer(running: boolean) {
  const [s, setS] = React.useState(0)
  React.useEffect(() => {
    if (!running) return
    const id = setInterval(() => setS((x) => x + 1), 1000)
    return () => {
      clearInterval(id)
      setS(0)
    }
  }, [running])
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
}

/** State and actions of the calls app, shared with every part through context. */
export function useCallsState() {
  const [active, setActive] = React.useState<LogEntry | null>(null)
  const [entries, setEntries] = React.useState(log)
  const [newCall, setNewCall] = React.useState(false)
  /** null = not selecting. */
  const [selected, setSelected] = React.useState<Set<string> | null>(null)
  const [confirm, setConfirm] = React.useState<null | "clear" | "delete">(null)
  const [linkOpen, setLinkOpen] = React.useState(false)
  const [approval, setApproval] = React.useState(false)
  const [dialer, setDialer] = React.useState<string | null>(null)
  /** Selected call log entry shown in the Call info panel. */
  const [info, setInfo] = React.useState<LogEntry | null>(null)
  const [notificationsOff, setNotificationsOff] = React.useState(true)
  const [permissionsOff, setPermissionsOff] = React.useState(true)
  const [promo, setPromo] = React.useState(true)
  const [schedule, setSchedule] = React.useState<null | {
    name: string
    date: string
    time: string
    type: CallType
  }>(null)
  const [scheduled, setScheduled] = React.useState<
    { name: string; when: string; type: CallType }[]
  >([])
  const [favorites, setFavorites] = React.useState<string[]>([])
  /** Draft order while "Edit favorites" is open. */
  const [favDraft, setFavDraft] = React.useState<string[] | null>(null)
  const [discardOpen, setDiscardOpen] = React.useState(false)
  const dragFrom = React.useRef<number | null>(null)
  const favList = React.useRef<HTMLDivElement>(null)
  /** Pointer-driven reorder (works with mouse, pen and touch). */
  const onHandleMove = (e: React.PointerEvent) => {
    const from = dragFrom.current
    if (from == null || !favDraft || !favList.current) return
    const rows = [
      ...favList.current.querySelectorAll<HTMLElement>("[data-fav-row]"),
    ]
    let to = rows.findIndex((r) => {
      const b = r.getBoundingClientRect()
      return e.clientY < b.top + b.height / 2
    })
    if (to === -1) to = rows.length - 1
    if (to === from) return
    const next = [...favDraft]
    const [moved] = next.splice(from, 1)
    next.splice(to, 0, moved)
    dragFrom.current = to
    setFavDraft(next)
  }
  const addFavorite = () => {
    const next = FAVORITE_CANDIDATES.find((n) => !favorites.includes(n))
    if (!next) return toast("All your contacts are in Favorites")
    setFavorites([...favorites, next])
    toast(`${next} added to Favorites`)
  }
  const openDialer = () => setDialer("")
  const openSchedule = () =>
    setSchedule({
      name: "",
      date: new Date().toISOString().slice(0, 10),
      time: "15:00",
      type: "video",
    })
  const [incoming, setIncoming] = React.useState(false)
  const [muted, setMuted] = React.useState(false)
  const [cameraOff, setCameraOff] = React.useState(false)
  const [sharing, setSharing] = React.useState(false)
  /**
   * Connection state: "Calling…", then the
   * the timer, which shows "Reconnecting..." while the network recovers.
   */
  const [phase, setPhase] = React.useState<
    "calling" | "connected" | "reconnecting"
  >("calling")
  /** The call moved to its own window. */
  const [poppedOut, setPoppedOut] = React.useState(false)
  /** Ongoing group call in Family: on another device ("elsewhere") or joined here. */
  const [ongoing, setOngoing] = React.useState<null | "elsewhere" | "here">(
    null
  )
  /** Demo triggers: camera turned off by itself, camera permission denied. */
  const [cameraNotice, setCameraNotice] = React.useState<
    null | "auto-off" | "unavailable"
  >(null)
  /** Shown before the first screen share. */
  const [shareNotice, setShareNotice] = React.useState<null | "open" | "seen">(
    null
  )
  const elapsed = useTimer(!!active && phase !== "calling")
  React.useEffect(() => {
    if (!active || phase === "connected") return
    const id = setTimeout(
      () => setPhase("connected"),
      phase === "calling" ? 2500 : 2000
    )
    return () => clearTimeout(id)
  }, [active, phase])

  const toggle = (id: string) =>
    setSelected((cur) => {
      if (!cur) return cur
      const next = new Set(cur)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const start = (entry: LogEntry) => {
    setActive(entry)
    setPhase("calling")
    setPoppedOut(false)
    setMuted(false)
    setCameraOff(entry.type === "voice")
  }

  const dial = (type: "voice" | "video") => {
    if (!dialer) return
    start({
      id: `dial-${dialer}`,
      name: dialer,
      direction: "outgoing",
      type,
      time: "",
    })
    setDialer(null)
  }

  return {
    dialer,
    setDialer,
    dial,
    favDraft,
    favorites,
    setFavDraft,
    setDiscardOpen,
    favList,
    dragFrom,
    onHandleMove,
    setFavorites,
    newCall,
    setNewCall,
    setLinkOpen,
    openDialer,
    openSchedule,
    entries,
    start,
    setIncoming,
    active,
    phase,
    setPhase,
    cameraOff,
    setCameraOff,
    setCameraNotice,
    poppedOut,
    setPoppedOut,
    ongoing,
    setOngoing,
    setSelected,
    setConfirm,
    selected,
    notificationsOff,
    setNotificationsOff,
    permissionsOff,
    setPermissionsOff,
    promo,
    setPromo,
    addFavorite,
    scheduled,
    toggle,
    setInfo,
    setEntries,
    setActive,
    elapsed,
    muted,
    sharing,
    setMuted,
    shareNotice,
    setShareNotice,
    setSharing,
    info,
    confirm,
    linkOpen,
    approval,
    setApproval,
    schedule,
    setSchedule,
    setScheduled,
    discardOpen,
    cameraNotice,
    incoming,
  }
}

export const CallsContext = React.createContext<ReturnType<
  typeof useCallsState
> | null>(null)

export function useCalls() {
  const state = React.use(CallsContext)
  if (!state) throw new Error("useCalls must be used inside CallsApp")
  return state
}
