"use client"

import * as React from "react"
import { IcAdd } from "@/registry/fastwa/icons/ic-add"
import { IcCall } from "@/registry/fastwa/icons/ic-call"
import { IcCallFilled } from "@/registry/fastwa/icons/ic-call-filled"
import { IcCheckBox } from "@/registry/fastwa/icons/ic-check-box"
import { IcDelete } from "@/registry/fastwa/icons/ic-delete"
import { IcDialpad } from "@/registry/fastwa/icons/ic-dialpad"
import { IcDoNotDisturbOn } from "@/registry/fastwa/icons/ic-do-not-disturb-on"
import { IcDragHandle } from "@/registry/fastwa/icons/ic-drag-handle"
import { IcGroup } from "@/registry/fastwa/icons/ic-group"
import { IcLink } from "@/registry/fastwa/icons/ic-link"
import { IcMoreVert } from "@/registry/fastwa/icons/ic-more-vert"
import { IcNotificationsOff } from "@/registry/fastwa/icons/ic-notifications-off"
import { IcOpenInNew } from "@/registry/fastwa/icons/ic-open-in-new"
import { IcPersonAdd } from "@/registry/fastwa/icons/ic-person-add"
import { IcRefresh } from "@/registry/fastwa/icons/ic-refresh"
import { IcSchedule } from "@/registry/fastwa/icons/ic-schedule"
import { IcVideocam } from "@/registry/fastwa/icons/ic-videocam"
import { IcWarning } from "@/registry/fastwa/icons/ic-warning"
import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertTitle,
} from "@/registry/fastwa/ui/alert"
import { Button } from "@/registry/fastwa/ui/button"
import {
  CallLogJoinOngoingCell,
  CallLogEntryCell,
} from "@/registry/fastwa/ui/call"
import {
  MultiSelectBarAction,
  MultiSelectBar,
} from "@/registry/fastwa/ui/chat-extras"
import { PanelTitle } from "@/registry/fastwa/ui/chat-header"
import { Dialpad, DialpadMatch } from "@/registry/fastwa/ui/dialpad"
import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemIcon,
  ListItemTitle,
} from "@/registry/fastwa/ui/list"
import { Checkbox } from "@/registry/fastwa/ui/checkbox"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/registry/fastwa/ui/context-menu"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/fastwa/ui/dropdown-menu"
import { SearchInput } from "@/registry/fastwa/ui/search-input"
import { SidePanel, SidePanelHeader } from "@/registry/fastwa/ui/side-panel"
import { toast } from "@/registry/fastwa/ui/toast"
import { ContactAvatar } from "./contact-avatar"
import { log } from "./data"
import { useCalls } from "./use-calls"

export function Sidebar() {
  const [contactQuery, setContactQuery] = React.useState("")
  const [callQuery, setCallQuery] = React.useState("")
  const {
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
  } = useCalls()
  return (
    <aside className="flex w-[45%] max-w-[566px] @min-[901px]:w-[40%] @min-[1301px]:w-[30%] shrink-0 flex-col border-r">
      {dialer !== null ? (
        <Dialpad
          side="left"
          className="border-r-0"
          value={dialer}
          onValueChange={setDialer}
          onBack={() => setDialer(null)}
        >
          {dialer.replace(/\D/g, "").length >= 6 ? (
            <DialpadMatch
              number={dialer}
              onVoiceCall={() => dial("voice")}
              onVideoCall={() => dial("video")}
            />
          ) : undefined}
        </Dialpad>
      ) : favDraft ? (
        <SidePanel side="left" className="border-r-0">
          <SidePanelHeader
            title="Edit favorites"
            variant="back"
            onClose={() =>
              favDraft.join() === favorites.join()
                ? setFavDraft(null)
                : setDiscardOpen(true)
            }
          />
          <div
            ref={favList}
            className="min-h-0 flex-1 overflow-y-auto"
            role="list"
            aria-label="Favorites"
          >
            <button
              type="button"
              onClick={() => {
                const pick = log.find(
                  (e) => !favDraft.includes(e.name) && !e.name.startsWith("+")
                )
                if (pick) setFavDraft([...favDraft, pick.name])
                else toast("Everyone is already a favorite")
              }}
              className="mx-3 flex w-[calc(100%-1.5rem)] cursor-pointer items-center gap-3 rounded-xl p-3 text-left text-wa-action-emphasized hover:bg-wa-highlight"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <IcAdd className="size-6" />
              </span>
              Add to Favorites
            </button>
            {favDraft.map((name, i) => (
              <div
                key={name}
                role="listitem"
                data-fav-row
                className="mx-3 flex h-[72px] items-center gap-3 rounded-xl px-3 hover:bg-wa-highlight"
              >
                <button
                  type="button"
                  aria-label={`Remove ${name} from Favorites`}
                  onClick={() =>
                    setFavDraft(favDraft.filter((n) => n !== name))
                  }
                  className="cursor-pointer text-destructive"
                >
                  <IcDoNotDisturbOn className="size-5" />
                </button>
                <ContactAvatar name={name} group={name === "Product Team"} />
                <span className="min-w-0 flex-1 truncate text-base">
                  {name}
                </span>
                <button
                  type="button"
                  aria-label={`Reorder ${name}`}
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId)
                    dragFrom.current = i
                  }}
                  onPointerMove={onHandleMove}
                  onPointerUp={() => (dragFrom.current = null)}
                  onPointerCancel={() => (dragFrom.current = null)}
                  onKeyDown={(e) => {
                    const to =
                      e.key === "ArrowUp"
                        ? i - 1
                        : e.key === "ArrowDown"
                          ? i + 1
                          : -1
                    if (to < 0 || to >= favDraft.length) return
                    e.preventDefault()
                    const next = [...favDraft]
                    ;[next[i], next[to]] = [next[to], next[i]]
                    setFavDraft(next)
                  }}
                  className="flex size-8 cursor-grab touch-none items-center justify-center rounded-full text-muted-foreground hover:bg-wa-pressed active:cursor-grabbing"
                >
                  <IcDragHandle className="size-5" />
                </button>
              </div>
            ))}
            {favDraft.length === 0 && (
              <p className="px-6 py-8 text-center text-sm text-muted-foreground">
                Add as many people or groups as you want. Only you can see
                who&apos;s included on your lists.
              </p>
            )}
          </div>
          <div className="flex justify-end p-4">
            <Button
              onClick={() => {
                setFavorites(favDraft)
                setFavDraft(null)
              }}
            >
              Done
            </Button>
          </div>
        </SidePanel>
      ) : newCall ? (
        <SidePanel side="left" className="border-r-0">
          <SidePanelHeader
            title="New call"
            variant="back"
            onClose={() => setNewCall(false)}
          />
          <div className="px-4 pb-2">
            <SearchInput
              value={contactQuery}
              onValueChange={setContactQuery}
              placeholder="Search name or number"
            />
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto">
            <List>
              <ListItem onClick={() => setLinkOpen(true)}>
                <ListItemIcon variant="primary">
                  <IcLink />
                </ListItemIcon>
                <ListItemContent>
                  <ListItemTitle>New call link</ListItemTitle>
                  <ListItemDescription>
                    Invite anyone to a call, even if they don&apos;t have the
                    app
                  </ListItemDescription>
                </ListItemContent>
              </ListItem>
              <ListItem onClick={openDialer}>
                <ListItemIcon variant="primary">
                  <IcDialpad />
                </ListItemIcon>
                <ListItemContent>
                  <ListItemTitle>Call a number</ListItemTitle>
                </ListItemContent>
              </ListItem>
              <ListItem onClick={openSchedule}>
                <ListItemIcon variant="primary">
                  <IcSchedule />
                </ListItemIcon>
                <ListItemContent>
                  <ListItemTitle>Schedule call</ListItemTitle>
                </ListItemContent>
              </ListItem>
            </List>
            <h3 className="px-6 pt-5 pb-2 text-base font-medium">Contacts</h3>
            {entries
              .filter((e) => !e.group && !e.name.startsWith("+"))
              .map((e) => (
                <CallLogEntryCell
                  key={e.id}
                  avatar={<ContactAvatar name={e.name} />}
                  name={e.name}
                  direction="outgoing"
                  type="voice"
                  time=""
                  description="Available"
                  onCall={() => {
                    setNewCall(false)
                    start({ ...e, type: "voice" })
                  }}
                />
              ))}
          </div>
        </SidePanel>
      ) : (
        <>
          <div className="flex h-16 shrink-0 items-center gap-1 px-5">
            <PanelTitle>Calls</PanelTitle>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Menu">
                  <IcMoreVert />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onSelect={() => setIncoming(true)}>
                  <IcCallFilled /> Simulate incoming call
                </DropdownMenuItem>
                <DropdownMenuItem
                  disabled={!active || phase !== "connected"}
                  onSelect={() => setPhase("reconnecting")}
                >
                  <IcRefresh /> Simulate reconnecting
                </DropdownMenuItem>
                <DropdownMenuItem
                  disabled={!active || active.type !== "video" || cameraOff}
                  onSelect={() => {
                    setCameraOff(true)
                    setCameraNotice("auto-off")
                  }}
                >
                  <IcWarning /> Simulate poor connection
                </DropdownMenuItem>
                <DropdownMenuItem
                  disabled={!active || poppedOut}
                  onSelect={() => setPoppedOut(true)}
                >
                  <IcOpenInNew /> Open call in new window
                </DropdownMenuItem>
                <DropdownMenuItem
                  disabled={!!ongoing}
                  onSelect={() => setOngoing("elsewhere")}
                >
                  <IcGroup /> Simulate ongoing group call
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={openSchedule}>
                  <IcSchedule /> Schedule call
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setSelected(new Set())}>
                  <IcCheckBox /> Select calls
                </DropdownMenuItem>
                <DropdownMenuItem
                  variant="destructive"
                  onSelect={() => setConfirm("clear")}
                >
                  <IcDelete /> Clear call log
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button
              size="icon"
              aria-label="New call"
              className="ml-1"
              onClick={() => setNewCall(true)}
            >
              <span className="relative">
                <IcCall className="size-5" />
                <IcAdd className="absolute -top-1.5 -right-2 size-3" />
              </span>
            </Button>
          </div>
          <div className="px-4 pb-3">
            <SearchInput
              value={callQuery}
              onValueChange={setCallQuery}
              placeholder="Search name, number or @username"
            />
          </div>
          <CallLog />
          {selected && (
            <MultiSelectBar
              count={selected.size}
              onCancel={() => setSelected(null)}
            >
              <MultiSelectBarAction
                label="Delete"
                disabled={selected.size === 0}
                onClick={() => setConfirm("delete")}
              >
                <IcDelete />
              </MultiSelectBarAction>
            </MultiSelectBar>
          )}
        </>
      )}
    </aside>
  )
}

export function CallLog() {
  const {
    notificationsOff,
    setNotificationsOff,
    permissionsOff,
    setPermissionsOff,
    promo,
    setPromo,
    setLinkOpen,
    favorites,
    setFavDraft,
    addFavorite,
    start,
    scheduled,
    ongoing,
    active,
    setPoppedOut,
    setOngoing,
    entries,
    selected,
    toggle,
    setInfo,
    setEntries,
  } = useCalls()
  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      {notificationsOff && (
        <Alert
          variant="accent"
          className="mx-3 my-2 w-auto shrink-0 text-foreground [&>svg]:text-wa-accent-emphasized"
          onDismiss={() => setNotificationsOff(false)}
        >
          <IcNotificationsOff />
          <p className="min-w-0 flex-1">
            Notifications are off.{" "}
            <button
              type="button"
              onClick={() => setNotificationsOff(false)}
              className="cursor-pointer font-medium text-wa-action-emphasized hover:underline"
            >
              Turn on
            </button>
          </p>
        </Alert>
      )}
      {!notificationsOff && permissionsOff && (
        <Alert variant="warning" className="mx-3 my-2 w-auto shrink-0">
          <AlertContent>
            <AlertTitle className="text-sm">
              Camera and mic permissions are off
            </AlertTitle>
            <AlertDescription className="text-xs">
              You won&apos;t be able to place a call without them.
            </AlertDescription>
          </AlertContent>
          <Button
            size="sm"
            variant="borderless"
            onClick={() => setPermissionsOff(false)}
          >
            Turn on
          </Button>
        </Alert>
      )}
      {!notificationsOff && !permissionsOff && promo && (
        <Alert
          variant="accent"
          className="mx-3 my-2 w-auto shrink-0"
          onDismiss={() => setPromo(false)}
        >
          <IcLink />
          <AlertContent>
            <AlertTitle className="text-sm">
              New: Call anyone with call links
            </AlertTitle>
            <button
              type="button"
              onClick={() => setLinkOpen(true)}
              className="self-start cursor-pointer text-sm font-medium text-wa-action-emphasized hover:underline"
            >
              Create call link
            </button>
          </AlertContent>
        </Alert>
      )}
      <div className="flex items-center justify-between px-6 pt-5 pb-2">
        <h3 className="text-base font-medium">Favorites</h3>
        {favorites.length > 0 && (
          <button
            type="button"
            onClick={() => setFavDraft(favorites)}
            className="cursor-pointer text-sm text-wa-action-emphasized hover:underline"
          >
            Edit
          </button>
        )}
      </div>
      <List>
        <ListItem className="py-2" onClick={addFavorite}>
          <ListItemIcon variant="primary" className="size-10 [&_svg]:size-5">
            <IcPersonAdd />
          </ListItemIcon>
          <ListItemContent>
            <ListItemTitle>Add favorite</ListItemTitle>
          </ListItemContent>
        </ListItem>
      </List>
      {favorites.map((name) => (
        <CallLogEntryCell
          key={name}
          avatar={<ContactAvatar name={name} group={name === "Product Team"} />}
          name={name}
          direction="outgoing"
          time=""
          description="Favorite"
          onCall={() =>
            start({
              id: `fav-${name}`,
              name,
              direction: "outgoing",
              type: "voice",
              time: "",
              group: name === "Product Team",
            })
          }
        />
      ))}
      {scheduled.length > 0 && (
        <>
          <h3 className="px-6 pt-5 pb-2 text-base font-medium">Upcoming</h3>
          {scheduled.map((c, i) => (
            <CallLogEntryCell
              key={i}
              avatar={
                <span className="flex size-12 items-center justify-center rounded-full bg-wa-accent-deemphasized text-wa-accent-emphasized">
                  <IcSchedule className="size-6" />
                </span>
              }
              name={c.name}
              direction="outgoing"
              type={c.type}
              time=""
              description={c.when}
            />
          ))}
        </>
      )}
      {ongoing && (
        <>
          <h3 className="px-6 pt-5 pb-2 text-base font-medium">Ongoing</h3>
          <CallLogJoinOngoingCell
            avatar={<ContactAvatar name="Family" group />}
            name="Family"
            participants={["Dad", "Mom"].map((n) => (
              <ContactAvatar key={n} name={n} />
            ))}
            state={
              active?.id === "ongoing"
                ? "return"
                : ongoing === "elsewhere"
                  ? "join-here"
                  : "join"
            }
            onAction={() => {
              if (active?.id === "ongoing") return setPoppedOut(false)
              setOngoing("here")
              start({
                id: "ongoing",
                name: "Family",
                direction: "incoming",
                type: "voice",
                time: "",
                group: true,
              })
            }}
          />
        </>
      )}
      <h3 className="px-6 pt-5 pb-2 text-base font-medium">Recent</h3>
      <div role="list">
        {entries.map((e) => (
          <ContextMenu key={e.id}>
            <ContextMenuTrigger asChild>
              <CallLogEntryCell
                avatar={
                  selected ? (
                    <span className="flex items-center gap-3">
                      <Checkbox
                        shape="circle"
                        aria-label={`Select ${e.name}`}
                        checked={selected.has(e.id)}
                        onClick={(ev) => ev.stopPropagation()}
                        onCheckedChange={() => toggle(e.id)}
                      />
                      <ContactAvatar name={e.name} group={e.group} />
                    </span>
                  ) : (
                    <ContactAvatar name={e.name} group={e.group} />
                  )
                }
                name={e.name}
                direction={e.direction}
                type={e.type}
                time={e.time}
                count={e.count}
                silenced={e.silenced}
                onClick={() => (selected ? toggle(e.id) : setInfo(e))}
                onCall={selected ? undefined : () => start(e)}
                className="cursor-pointer"
              />
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuItem onSelect={() => start({ ...e, type: "voice" })}>
                <IcCall /> Voice call
              </ContextMenuItem>
              <ContextMenuItem onSelect={() => start({ ...e, type: "video" })}>
                <IcVideocam /> Video call
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem
                variant="destructive"
                onSelect={() =>
                  setEntries((xs) => xs.filter((x) => x.id !== e.id))
                }
              >
                <IcDelete /> Delete call log
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        ))}
        {entries.length === 0 && (
          <p className="p-8 text-center text-sm text-muted-foreground">
            No recent calls
          </p>
        )}
      </div>
    </div>
  )
}
