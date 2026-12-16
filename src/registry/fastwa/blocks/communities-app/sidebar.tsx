"use client"

import * as React from "react"
import { IcAdd } from "@/registry/fastwa/icons/ic-add"
import { IcCampaignMegaphone } from "@/registry/fastwa/icons/ic-campaign-megaphone"
import { IcCheck } from "@/registry/fastwa/icons/ic-check"
import { IcChevronRight } from "@/registry/fastwa/icons/ic-chevron-right"
import { IcCommunitiesFilled } from "@/registry/fastwa/icons/ic-communities-filled"
import { IcMoreVert } from "@/registry/fastwa/icons/ic-more-vert"
import { IcPhotoCamera } from "@/registry/fastwa/icons/ic-photo-camera"
import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import { Button } from "@/registry/fastwa/ui/button"
import { PanelTitle } from "@/registry/fastwa/ui/chat-header"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from "@/registry/fastwa/ui/dropdown-menu"
import { Input } from "@/registry/fastwa/ui/input"
import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemTitle,
} from "@/registry/fastwa/ui/list"
import { Separator } from "@/components/ui/separator"
import { SidePanelHeader } from "@/registry/fastwa/ui/side-panel"
import { toast } from "@/registry/fastwa/ui/toast"
import { CommunityAvatar, CommunityIllustration, GroupAvatar } from "./avatars"
import { useCommunities } from "./use-communities"

export function Sidebar() {
  const {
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
  } = useCommunities()
  return (
    <aside className="flex w-[45%] max-w-[566px] @min-[901px]:w-[40%] @min-[1301px]:w-[30%] shrink-0 flex-col border-r">
      {pendingOpen && active ? (
        <>
          <SidePanelHeader
            title="Pending groups"
            variant="back"
            onClose={() => setPendingOpen(false)}
          />
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
            <p className="px-6 pt-2 pb-3 text-sm text-muted-foreground">
              Group suggestions from members need admin approval. Change in{" "}
              <button
                type="button"
                onClick={() => setDialog("settings")}
                className="cursor-pointer text-wa-link hover:underline"
              >
                community settings
              </button>
            </p>
            <List>
              {suggestions.map((g) => (
                <ListItem
                  key={g.id}
                  interactive={false}
                  className="items-start py-3"
                >
                  <GroupAvatar />
                  <ListItemContent>
                    <ListItemTitle>{g.name}</ListItemTitle>
                    <ListItemDescription>
                      Suggested by {g.by}
                    </ListItemDescription>
                    {g.description && (
                      <ListItemDescription className="pt-1 text-foreground">
                        {g.description}
                      </ListItemDescription>
                    )}
                    <div className="flex gap-2 pt-2">
                      <Button
                        size="sm"
                        variant="tonal"
                        onClick={() => approve([g.id])}
                      >
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          setSuggestions((ss) =>
                            ss.filter((x) => x.id !== g.id)
                          )
                        }
                      >
                        Reject
                      </Button>
                      <Button
                        size="sm"
                        variant="borderless"
                        onClick={() => toast(`Message ${g.by}`)}
                      >
                        Message {g.by.split(" ")[0]}
                      </Button>
                    </div>
                  </ListItemContent>
                </ListItem>
              ))}
              {suggestions.length === 0 && (
                <p className="px-6 py-8 text-center text-sm text-muted-foreground">
                  No pending groups
                </p>
              )}
            </List>
          </div>
          {suggestions.length > 0 && (
            <div className="flex shrink-0 justify-end gap-2 border-t px-6 py-3">
              <Button variant="outline" onClick={() => setRejectAll(true)}>
                Reject all
              </Button>
              <Button onClick={() => approve(suggestions.map((g) => g.id))}>
                Approve all
              </Button>
            </div>
          )}
        </>
      ) : creating ? (
        <>
          <SidePanelHeader
            title="New community"
            variant="back"
            onClose={() => setCreating(false)}
          />
          {!introSeen ? (
            <div className="flex min-h-0 flex-1 flex-col items-center overflow-y-auto px-8 pb-6 text-center duration-200 animate-in fade-in-0">
              <CommunityIllustration className="mt-10 h-[120px]" />
              <h2 className="mt-4 text-xl">Create a new community</h2>
              <p className="mx-auto mt-4 max-w-[20em] text-sm text-muted-foreground">
                Bring together a neighborhood, school or more. Create
                topic-based groups for members and easily send them admin
                announcements.
              </p>
              <p className="mx-auto mt-4 max-w-[20em] text-xs text-muted-foreground">
                Our{" "}
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="text-wa-link hover:underline"
                >
                  privacy policy
                </a>{" "}
                includes details about Communities.
              </p>
              <Button className="mt-10" onClick={() => setIntroSeen(true)}>
                Get started
              </Button>
            </div>
          ) : (
            <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-6 pt-4 pb-6 duration-200 animate-in fade-in-0 slide-in-from-left-4">
              <button
                type="button"
                onClick={() => toast("Photo picker would open here")}
                className="mx-auto flex size-[120px] cursor-pointer flex-col items-center justify-center gap-1 rounded-[28%] bg-wa-highlight text-xs text-muted-foreground uppercase hover:bg-wa-pressed"
              >
                <IcPhotoCamera className="size-7" />
                Add icon
              </button>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm text-muted-foreground">
                  Community name
                </span>
                <Input
                  value={draft.name}
                  maxLength={100}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, name: e.target.value }))
                  }
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm text-muted-foreground">
                  Community description
                </span>
                <textarea
                  rows={4}
                  value={draft.description}
                  placeholder="What's this community for? It's helpful to add rules for your members."
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, description: e.target.value }))
                  }
                  className="w-full resize-none rounded-lg border border-input bg-transparent px-3 py-2 text-base outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary"
                />
              </label>
              <button
                type="button"
                onClick={() => toast("Example communities would open here")}
                className="self-start cursor-pointer text-sm text-wa-link hover:underline"
              >
                See examples of different communities.
              </button>
              <Button
                className="self-end"
                size="icon-lg"
                aria-label="Create community"
                disabled={!draft.name.trim()}
                onClick={create}
              >
                <IcCheck />
              </Button>
            </div>
          )}
        </>
      ) : (
        <>
          <div className="flex h-16 shrink-0 items-center justify-between px-5">
            <PanelTitle>Communities</PanelTitle>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Menu">
                  <IcMoreVert />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuCheckboxItem
                  checked={failing}
                  onCheckedChange={(v) => setFailing(!!v)}
                >
                  Simulate network errors
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto pb-4">
            <List>
              <ListItem onClick={() => setCreating(true)} className="py-3">
                <span className="relative">
                  <Avatar size="md" shape="square">
                    <AvatarFallback color="gray">
                      <IcCommunitiesFilled className="size-6" />
                    </AvatarFallback>
                  </Avatar>
                  <span className="absolute -right-1 -bottom-1 flex size-5 items-center justify-center rounded-full border-2 border-background bg-primary text-primary-foreground">
                    <IcAdd className="size-3" />
                  </span>
                </span>
                <ListItemContent>
                  <ListItemTitle>New community</ListItemTitle>
                </ListItemContent>
              </ListItem>
            </List>
            {communities.length === 0 && (
              <div className="flex flex-col items-center px-8 py-8 text-center">
                <CommunityIllustration className="h-[152px]" />
                <h2 className="mt-8 text-xl">
                  Stay connected with a community
                </h2>
                <p className="mx-auto mt-4 max-w-[20em] text-sm text-muted-foreground">
                  Communities bring members together in topic-based groups and
                  make it easy to get admin announcements. Any community
                  you&apos;re added to will appear here.
                </p>
                <Button className="mt-8" onClick={() => setCreating(true)}>
                  Start your community
                </Button>
              </div>
            )}
            {communities.map((c) => (
              <React.Fragment key={c.id}>
                <Separator className="my-2 h-2 bg-wa-wash" />
                <List>
                  <ListItem
                    onClick={() => openCommunity(c.id)}
                    className={
                      c.id === activeId ? "bg-wa-highlight" : undefined
                    }
                  >
                    <CommunityAvatar c={c} />
                    <ListItemContent>
                      <ListItemTitle className="text-[17px] font-medium">
                        {c.name}
                      </ListItemTitle>
                    </ListItemContent>
                  </ListItem>
                  {c.suspended ? (
                    <ListItem onClick={() => openCommunity(c.id)}>
                      <ListItemContent>
                        <ListItemDescription className="italic">
                          This community is no longer available
                        </ListItemDescription>
                      </ListItemContent>
                    </ListItem>
                  ) : (
                    <>
                      <ListItem
                        onClick={() => openAnnouncements(c.id)}
                        onContextMenu={(e) => {
                          e.preventDefault()
                          setActiveId(c.id)
                          setDialog("exitAnnouncements")
                        }}
                      >
                        <Avatar shape="square" className="ml-1.5">
                          <AvatarFallback color={c.color}>
                            <IcCampaignMegaphone className="size-5" />
                          </AvatarFallback>
                        </Avatar>
                        <ListItemContent>
                          <ListItemTitle className="flex items-center justify-between gap-2">
                            Announcements
                            <span
                              className={
                                c.announcements.unread
                                  ? "text-xs text-primary"
                                  : "text-xs text-muted-foreground"
                              }
                            >
                              {c.announcements.time}
                            </span>
                          </ListItemTitle>
                          <ListItemDescription className="flex items-center justify-between gap-2">
                            <span className="truncate">
                              {c.announcements.preview}
                            </span>
                            {c.announcements.unread && (
                              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-semibold text-primary-foreground">
                                {c.announcements.unread}
                              </span>
                            )}
                          </ListItemDescription>
                        </ListItemContent>
                      </ListItem>
                      {c.groups
                        .filter((g) => g.joined)
                        .map((g) => (
                          <ListItem
                            key={g.id}
                            onClick={() => toast(`Open ${g.name}`)}
                          >
                            <span className="ml-1.5">
                              <GroupAvatar />
                            </span>
                            <ListItemContent>
                              <ListItemTitle className="flex items-center justify-between gap-2">
                                {g.name}
                                <span className="text-xs text-muted-foreground">
                                  {g.time}
                                </span>
                              </ListItemTitle>
                              <ListItemDescription>
                                {g.preview}
                              </ListItemDescription>
                            </ListItemContent>
                          </ListItem>
                        ))}
                      <ListItem
                        onClick={() => openCommunity(c.id)}
                        className="text-muted-foreground"
                      >
                        <IcChevronRight className="ml-3 size-5" />
                        <ListItemContent>
                          <ListItemTitle className="text-muted-foreground">
                            View all
                          </ListItemTitle>
                        </ListItemContent>
                      </ListItem>
                    </>
                  )}
                </List>
              </React.Fragment>
            ))}
          </div>
        </>
      )}
    </aside>
  )
}
