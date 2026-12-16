"use client"

import { IcGroupFilled } from "@/registry/fastwa/icons/ic-group-filled"
import { IcAdd } from "@/registry/fastwa/icons/ic-add"
import { IcArrowBack } from "@/registry/fastwa/icons/ic-arrow-back"
import { IcCampaignMegaphone } from "@/registry/fastwa/icons/ic-campaign-megaphone"
import { IcExpandMore } from "@/registry/fastwa/icons/ic-expand-more"
import { IcGroup } from "@/registry/fastwa/icons/ic-group"
import { IcLock } from "@/registry/fastwa/icons/ic-lock"
import { IcThumbDown } from "@/registry/fastwa/icons/ic-thumb-down"
import {
  Avatar,
  AvatarFallback,
  getAvatarColor,
} from "@/registry/fastwa/ui/avatar"
import { Button } from "@/registry/fastwa/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/fastwa/ui/dropdown-menu"
import {
  GroupNotificationContextCard,
  MessageNotification,
} from "@/registry/fastwa/ui/message-notification"
import { SidePanelHeader } from "@/registry/fastwa/ui/side-panel"
import { toast } from "@/registry/fastwa/ui/toast"
import { CommunityHome } from "./community-home"
import { useCommunities } from "./use-communities"

export function CommunityView() {
  const {
    active,
    view,
    groupId,
    setView,
    openGroup,
    setInfoTab,
    openCommunity,
    setPicked,
    setAdding,
    infoTab,
    members,
    setDialog,
  } = useCommunities()
  return (
    <main className="relative flex min-w-0 flex-1 overflow-hidden bg-wa-wash">
      {active && view === "group" && groupId ? (
        (() => {
          const g = active.groups.find((x) => x.id === groupId)
          if (!g) return null
          const general = active.groups.findIndex((x) => x.id === g.id) === 0
          return (
            <div className="flex min-w-0 flex-1 flex-col">
              <header className="flex h-16 shrink-0 items-center gap-3 border-b bg-background px-4">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Back"
                  onClick={() => setView("announcements")}
                >
                  <IcArrowBack />
                </Button>
                <Avatar>
                  <AvatarFallback color={getAvatarColor(g.name)}>
                    <IcGroupFilled />
                  </AvatarFallback>
                </Avatar>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-base">{g.name}</span>
                  <span className="truncate text-xs text-muted-foreground">
                    {active.name}
                  </span>
                </span>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Subgroup switcher"
                    >
                      <IcExpandMore />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {active.groups.map((x) => (
                      <DropdownMenuItem
                        key={x.id}
                        onSelect={() => openGroup(x.id)}
                      >
                        {x.name}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </header>
              <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-y-auto px-[6%] py-4">
                {general ? (
                  <>
                    <GroupNotificationContextCard
                      title="You were added to this group when you joined the community."
                      note="All community members can use this chat to talk with each other. Any new community members will automatically be added here."
                      actions={
                        <Button
                          variant="outline"
                          onClick={() => setView("home")}
                        >
                          Explore the community
                        </Button>
                      }
                    />
                    <MessageNotification>
                      New community members will no longer be automatically
                      added.
                    </MessageNotification>
                  </>
                ) : active.id === "c1" ? (
                  <>
                    <GroupNotificationContextCard
                      title="You added this group to a community"
                      note={
                        <>
                          Members in this group are now community members.{" "}
                          {g.access === "invite"
                            ? "Only people in the community who have been invited can see and join this group."
                            : g.access === "request"
                              ? "Anyone in the community can request to join this group."
                              : "Anyone in the community can join this group."}
                        </>
                      }
                      actions={
                        <Button
                          variant="outline"
                          onClick={() => setView("home")}
                        >
                          Explore the community
                        </Button>
                      }
                    />
                    <MessageNotification>
                      {g.name}: It was added to the community.
                    </MessageNotification>
                  </>
                ) : (
                  <GroupNotificationContextCard
                    title="You joined a group via invite in a community"
                    note="As a member, you can join groups in the community and get admin announcements. Your profile is visible to admins."
                    actions={
                      <Button variant="outline" onClick={() => setView("home")}>
                        Explore the community
                      </Button>
                    }
                  />
                )}
                {g.preview && (
                  <div className="max-w-[65%] self-start rounded-lg rounded-tl-none bg-background px-3 py-1.5 text-sm shadow-wa-bubble">
                    {g.preview}
                    <span className="ml-2 text-[11px] text-muted-foreground">
                      {g.time}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )
        })()
      ) : active && view === "announcements" ? (
        <>
          <div className="flex min-w-0 flex-1 flex-col">
            <header className="flex h-16 shrink-0 items-center gap-3 border-b bg-background px-4">
              {/* Speaker icon on the announcements avatar */}
              <Avatar shape="square">
                <AvatarFallback color={active.color}>
                  <IcCampaignMegaphone className="size-5" />
                </AvatarFallback>
              </Avatar>
              <button
                type="button"
                onClick={() => setInfoTab("announcements")}
                className="flex min-w-0 flex-1 cursor-pointer flex-col text-left"
              >
                <span className="truncate text-base">Announcements</span>
                <span className="truncate text-xs text-muted-foreground">
                  {active.name}
                </span>
              </button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Switch group">
                    <IcExpandMore />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-56">
                  <DropdownMenuItem onSelect={() => openCommunity(active.id)}>
                    <IcGroup /> View community
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={() => setInfoTab(null)}>
                    <IcCampaignMegaphone /> Announcements
                  </DropdownMenuItem>
                  {active.groups
                    .filter((g) => g.joined)
                    .map((g) => (
                      <DropdownMenuItem
                        key={g.id}
                        onSelect={() => openGroup(g.id)}
                      >
                        <IcGroup /> {g.name}
                      </DropdownMenuItem>
                    ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onSelect={() => {
                      setPicked([])
                      setAdding("pick")
                    }}
                  >
                    <IcAdd /> Add group
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </header>
            <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-y-auto px-[6%] py-4">
              {active.suspended ? (
                <GroupNotificationContextCard
                  className="mb-2"
                  title="This community no longer exists"
                />
              ) : active.id === "c1" ? (
                <GroupNotificationContextCard
                  className="mb-2"
                  avatar={
                    <Avatar shape="square">
                      <AvatarFallback color={active.color}>
                        <IcCampaignMegaphone className="size-7" />
                      </AvatarFallback>
                    </Avatar>
                  }
                  title="Welcome to your community!"
                  note="Send important admin updates to all your members at once."
                  actions={
                    <Button
                      variant="outline"
                      onClick={() => openCommunity(active.id)}
                    >
                      Manage community
                    </Button>
                  }
                />
              ) : (
                <GroupNotificationContextCard
                  className="mb-2"
                  title={
                    active.id === "c2"
                      ? "You joined this community."
                      : "You were added because one of your groups was added to this community."
                  }
                  note="Admins will send all members important community announcements here."
                  actions={
                    <Button
                      variant="outline"
                      onClick={() => setInfoTab("community")}
                    >
                      See community info
                    </Button>
                  }
                />
              )}
              <div className="max-w-[65%] self-start rounded-lg rounded-tl-none bg-background px-3 py-1.5 text-sm shadow-wa-bubble">
                {active.announcements.preview}
                <span className="ml-2 text-[11px] text-muted-foreground">
                  {active.announcements.time}
                </span>
              </div>
            </div>
            {active.id === "c1" ? (
              <div className="flex shrink-0 items-center gap-2 bg-background px-4 py-2.5">
                <input
                  placeholder="Type an announcement"
                  className="h-10 min-w-0 flex-1 rounded-full bg-wa-wash px-4 text-sm outline-none"
                />
              </div>
            ) : (
              <div className="flex shrink-0 flex-col items-center gap-2 bg-background px-4 py-3 text-center text-sm text-muted-foreground">
                <span>
                  Only{" "}
                  <button
                    type="button"
                    onClick={() => setInfoTab("community")}
                    className="cursor-pointer text-wa-action-emphasized hover:underline"
                  >
                    community admins
                  </button>{" "}
                  can send messages
                </span>
                <Button
                  variant="tonal"
                  size="sm"
                  onClick={() => toast("Choose an admin to message")}
                >
                  Message community admin
                </Button>
              </div>
            )}
          </div>
          {infoTab && (
            <aside className="flex absolute inset-y-0 end-0 z-30 w-[max(30%,320px)] max-w-[566px] shrink-0 @min-[1301px]:relative @min-[1301px]:z-auto flex-col border-l bg-background duration-200 animate-in slide-in-from-right-4">
              <SidePanelHeader
                title={
                  infoTab === "community" ? "Community info" : "Announcements"
                }
                onClose={() => setInfoTab(null)}
              />
              <div role="tablist" className="flex border-b px-4">
                {(["community", "announcements"] as const).map((t) => (
                  <button
                    key={t}
                    role="tab"
                    type="button"
                    aria-selected={infoTab === t}
                    onClick={() => setInfoTab(t)}
                    className="-mb-px cursor-pointer border-b-2 border-transparent px-4 py-3 text-sm text-muted-foreground aria-selected:border-primary aria-selected:text-foreground"
                  >
                    {t === "community" ? "Community" : "Announcements"}
                  </button>
                ))}
              </div>
              <div className="flex flex-col items-center gap-2 px-6 py-6 text-center">
                <Avatar size="xl" shape="square" className="size-24 text-3xl">
                  <AvatarFallback color={active.color}>
                    {infoTab === "community" ? (
                      active.initials
                    ) : (
                      <IcCampaignMegaphone className="size-10" />
                    )}
                  </AvatarFallback>
                </Avatar>
                <h3 className="text-xl">
                  {infoTab === "community" ? active.name : "Announcements"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {infoTab === "community"
                    ? `Community · ${active.groups.length + 1} groups`
                    : `Group · ${members.length} members`}
                </p>
                {infoTab === "community" && active.description && (
                  <p className="pt-2 text-sm">{active.description}</p>
                )}
                {infoTab === "announcements" && (
                  <Button
                    variant="destructive-tonal"
                    className="mt-4"
                    onClick={() =>
                      toast("Thank you for reporting", {
                        description:
                          "Reports are sent to WhatsApp. This helps keep WhatsApp safe for everyone.",
                      })
                    }
                  >
                    <IcThumbDown /> Report announcements
                  </Button>
                )}
              </div>
            </aside>
          )}
        </>
      ) : active?.suspended ? (
        <div
          key={active.id}
          className="flex min-w-0 flex-1 flex-col items-center justify-center gap-6 px-6 text-center"
        >
          <Avatar
            size="xl"
            shape="square"
            className="size-[120px] text-4xl opacity-60"
          >
            <AvatarFallback color={active.color}>
              {active.initials}
            </AvatarFallback>
          </Avatar>
          <h2 className="text-2xl">{active.name}</h2>
          <div className="flex w-full max-w-[480px] flex-col items-center gap-3 rounded-2xl bg-background px-6 py-5">
            <p className="text-sm text-muted-foreground">
              This community is suspended. A community admin has requested a
              review.{" "}
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="text-wa-link hover:underline"
              >
                See details
              </a>
            </p>
            <div className="flex gap-2">
              <Button
                variant="destructive-tonal"
                size="sm"
                onClick={() => setDialog("exit")}
              >
                Exit community
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setDialog("delete")}
              >
                Deactivate community
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="min-w-0 flex-1 overflow-y-auto">
          {active ? (
            <CommunityHome active={active} />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <IcGroup className="size-16 text-muted-foreground" />
              <h2 className="text-[32px] leading-10 font-light">
                Create communities
              </h2>
              <p className="max-w-[420px] text-sm text-muted-foreground">
                Bring members together in topic-based groups and easily send
                them admin announcements.
              </p>
              <p className="mt-8 flex items-center gap-1.5 text-xs text-muted-foreground">
                <IcLock className="size-3" /> Your personal messages in
                communities are end-to-end encrypted
              </p>
            </div>
          )}
        </div>
      )}
    </main>
  )
}
