"use client"

import { WifiOff } from "lucide-react"
import { IcFilterList } from "@/registry/fastwa/icons/ic-filter-list"
import { IcGrade } from "@/registry/fastwa/icons/ic-grade"
import { IcGroup } from "@/registry/fastwa/icons/ic-group"
import { IcKeyboard } from "@/registry/fastwa/icons/ic-keyboard"
import { IcLock } from "@/registry/fastwa/icons/ic-lock"
import { IcMoreVert } from "@/registry/fastwa/icons/ic-more-vert"
import { IcNewChat } from "@/registry/fastwa/icons/ic-new-chat"
import { IcRead } from "@/registry/fastwa/icons/ic-read"
import { Button } from "@/registry/fastwa/ui/button"
import { PanelTitle } from "@/registry/fastwa/ui/chat-header"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/registry/fastwa/ui/dropdown-menu"
import { BUTTER_DEMOS } from "./butterbar"
import { ChatFilters, ChatSelectionBar } from "./chat-filters"
import { ChatsPanel } from "./chats-panel"
import { useChat } from "./use-chat"

export function Sidebar() {
  const { listWidth, newChat, starredOpen } = useChat()
  return (
    <aside
      style={listWidth ? { width: listWidth } : undefined}
      className={`${newChat || starredOpen ? "hidden" : "flex"} relative w-[45%] max-w-[566px] @min-[901px]:w-[40%] @min-[1301px]:w-[30%] shrink-0 flex-col border-r bg-background`}
    >
      <ResizeHandle />
      <SidebarHeader />
      <ChatFilters />
      <ChatSelectionBar />
      <ChatsPanel />
    </aside>
  )
}

export function ResizeHandle() {
  const { setListWidth } = useChat()
  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label="Resize the chat list panel"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          const el = e.currentTarget.parentElement!
          setListWidth(
            Math.min(
              560,
              Math.max(
                280,
                el.offsetWidth + (e.key === "ArrowRight" ? 16 : -16)
              )
            )
          )
        }
      }}
      onPointerDown={(e) => {
        const el = e.currentTarget.parentElement!
        const start = e.clientX
        const w0 = el.offsetWidth
        const move = (ev: PointerEvent) =>
          setListWidth(Math.min(560, Math.max(280, w0 + ev.clientX - start)))
        const up = () => {
          window.removeEventListener("pointermove", move)
          window.removeEventListener("pointerup", up)
        }
        window.addEventListener("pointermove", move)
        window.addEventListener("pointerup", up)
      }}
      className="absolute inset-y-0 -right-1 z-10 w-2 cursor-col-resize outline-none hover:bg-primary/20 focus-visible:bg-primary/30"
    />
  )
}

export function SidebarHeader() {
  const {
    setNewChat,
    setNewGroup,
    setStarredOpen,
    setSelecting,
    setConfirm,
    setShortcutsOpen,
    setButter,
  } = useChat()
  return (
    <div className="flex h-16 shrink-0 items-center gap-1 px-5">
      <PanelTitle>Fastwa</PanelTitle>
      <Button
        variant="ghost"
        size="icon"
        aria-label="New chat"
        onClick={() => setNewChat(true)}
      >
        <IcNewChat />
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Menu">
            <IcMoreVert />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            onSelect={() => setNewGroup({ step: "pick", ids: [], name: "" })}
          >
            <IcGroup /> New group
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={() => {
              setNewChat(false)
              setStarredOpen(true)
            }}
          >
            <IcGrade /> Starred messages
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setSelecting([])}>
            <IcFilterList /> Select chats
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setConfirm({ kind: "markAll" })}>
            <IcRead /> Mark all as read
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setConfirm({ kind: "lockApp" })}>
            <IcLock /> Lock app
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setShortcutsOpen(true)}>
            <IcKeyboard /> Keyboard shortcuts
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <WifiOff /> Demo banners
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              {BUTTER_DEMOS.map(([k, label]) => (
                <DropdownMenuItem key={k} onSelect={() => setButter(k)}>
                  {label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
