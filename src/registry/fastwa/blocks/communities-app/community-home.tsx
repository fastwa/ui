"use client"

import { IcAdd } from "@/registry/fastwa/icons/ic-add"
import { IcCalendarMonth } from "@/registry/fastwa/icons/ic-calendar-month"
import { IcCampaignMegaphone } from "@/registry/fastwa/icons/ic-campaign-megaphone"
import { IcDelete } from "@/registry/fastwa/icons/ic-delete"
import { IcEdit } from "@/registry/fastwa/icons/ic-edit"
import { IcHistory } from "@/registry/fastwa/icons/ic-history"
import { IcLogout } from "@/registry/fastwa/icons/ic-logout"
import { IcMoreVert } from "@/registry/fastwa/icons/ic-more-vert"
import { IcPersonAdd } from "@/registry/fastwa/icons/ic-person-add"
import { IcPushPin } from "@/registry/fastwa/icons/ic-push-pin"
import { IcSchedule } from "@/registry/fastwa/icons/ic-schedule"
import { IcSettings } from "@/registry/fastwa/icons/ic-settings"
import { IcShare } from "@/registry/fastwa/icons/ic-share"
import { IcShieldPerson } from "@/registry/fastwa/icons/ic-shield-person"
import { IcShieldVerified } from "@/registry/fastwa/icons/ic-shield-verified"
import { IcThumbDown } from "@/registry/fastwa/icons/ic-thumb-down"
import { ActionTile, ActionTileGroup } from "@/registry/fastwa/ui/action-tile"
import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import { Button } from "@/registry/fastwa/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/fastwa/ui/dropdown-menu"
import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemTitle,
  ListItemTrailing,
  ListSection,
} from "@/registry/fastwa/ui/list"
import { toast } from "@/registry/fastwa/ui/toast"
import { GroupAvatar } from "./avatars"
import { type Community } from "./data"
import { useCommunities } from "./use-communities"

export function CommunityHome({ active }: { active: Community }) {
  const {
    setRenaming,
    setPicked,
    setAdding,
    suggestions,
    setPendingOpen,
    openAnnouncements,
    setDialog,
    setJoinForm,
    join,
    members,
    setSelfDemote,
    setRoleChange,
    setRemoving,
    setSuggestion,
    setNewOwner,
    setOwnerOpen,
  } = useCommunities()
  return (
    <div
      key={active.id}
      className="mx-auto flex max-w-[560px] flex-col gap-2 px-6 py-8 duration-200 animate-in fade-in-0"
    >
      <div className="flex flex-col items-center rounded-2xl bg-background px-6 pt-8 pb-5 text-center">
        <Avatar size="xl" shape="square" className="size-[120px] text-4xl">
          <AvatarFallback color={active.color}>
            {active.initials}
          </AvatarFallback>
        </Avatar>
        <h2 className="mt-3 mb-1.5 flex items-center gap-1 text-2xl break-words">
          {active.name}
          {active.id === "c1" && (
            <Button
              variant="ghost"
              size="icon"
              aria-label="Edit community name"
              onClick={() => setRenaming(active.name)}
            >
              <IcEdit />
            </Button>
          )}
        </h2>
        <p className="text-sm text-muted-foreground">
          Community · {active.groups.length + 1}{" "}
          {active.groups.length === 0 ? "group" : "groups"}
        </p>
        <ActionTileGroup className="mt-5">
          <ActionTile
            icon={<IcPersonAdd />}
            label="Add members"
            onClick={() => toast("Add members flow would open here")}
          />
          <ActionTile
            icon={<IcAdd />}
            label="Add groups"
            onClick={() => {
              setPicked([])
              setAdding("pick")
            }}
          />
          <ActionTile
            icon={<IcShare />}
            label="Invite"
            onClick={() => toast("Invite link copied")}
          />
        </ActionTileGroup>
      </div>
      <div className="rounded-2xl bg-background px-6 py-4 text-sm">
        {active.description || (
          <span className="text-muted-foreground">
            What&apos;s this community for? It&apos;s helpful to add rules for
            your members.
          </span>
        )}
      </div>
      <div className="rounded-2xl bg-background py-2">
        <List>
          {active.id === "c1" && suggestions.length > 0 && (
            <ListItem onClick={() => setPendingOpen(true)}>
              <Avatar>
                <AvatarFallback color="gray">
                  <IcSchedule className="size-5" />
                </AvatarFallback>
              </Avatar>
              <ListItemContent>
                <ListItemTitle>Pending groups</ListItemTitle>
                <ListItemDescription>
                  {suggestions.length} group suggestions need admin approval
                </ListItemDescription>
              </ListItemContent>
              <ListItemTrailing chevron />
            </ListItem>
          )}
          <ListSection title="Groups you're in">
            <ListItem onClick={() => openAnnouncements(active.id)}>
              <Avatar shape="square">
                <AvatarFallback color={active.color}>
                  <IcCampaignMegaphone />
                </AvatarFallback>
              </Avatar>
              <ListItemContent>
                <ListItemTitle>Announcements</ListItemTitle>
                <ListItemDescription>
                  {active.announcements.preview}
                </ListItemDescription>
              </ListItemContent>
              <ListItemTrailing chevron />
            </ListItem>
            {active.groups
              .filter((g) => g.joined)
              .map((g) => (
                <ListItem key={g.id} onClick={() => toast(`Open ${g.name}`)}>
                  <GroupAvatar />
                  <ListItemContent>
                    <ListItemTitle>{g.name}</ListItemTitle>
                    <ListItemDescription>
                      {g.members} members
                    </ListItemDescription>
                  </ListItemContent>
                  <ListItemTrailing chevron />
                </ListItem>
              ))}
          </ListSection>
        </List>
      </div>
      {active.groups.some((g) => !g.joined) && (
        <div className="rounded-2xl bg-background py-2">
          <List>
            <ListSection title="Groups you can join">
              {active.groups
                .filter((g) => !g.joined)
                .map((g) => (
                  <ListItem
                    key={g.id}
                    interactive={false}
                    className="min-h-[65px]"
                  >
                    <GroupAvatar />
                    <ListItemContent>
                      <ListItemTitle className="flex items-center gap-1">
                        {g.name}
                        {g.recent && (
                          <IcPushPin
                            className="size-3.5 text-muted-foreground"
                            aria-label="Recently added"
                          />
                        )}
                      </ListItemTitle>
                      <ListItemDescription>
                        {g.recent ? "Recently added" : `${g.members} members`}
                      </ListItemDescription>
                    </ListItemContent>
                    <ListItemTrailing>
                      {g.access === "invite" ? (
                        g.gone ? (
                          <Button
                            size="sm"
                            variant="tonal"
                            onClick={() => setDialog("unavailable")}
                          >
                            Join
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setDialog("selectAdmin")}
                          >
                            Invite required
                          </Button>
                        )
                      ) : g.access === "request" ? (
                        g.requested ? (
                          <span className="text-sm text-muted-foreground">
                            Request sent
                          </span>
                        ) : (
                          <Button
                            size="sm"
                            variant="tonal"
                            onClick={() =>
                              setJoinForm({
                                cid: active.id,
                                gid: g.id,
                                name: g.name,
                                answer: "",
                                tag: "",
                              })
                            }
                          >
                            Request to join
                          </Button>
                        )
                      ) : (
                        <Button
                          size="sm"
                          variant="tonal"
                          onClick={() => join(active.id, g.id)}
                        >
                          Join
                        </Button>
                      )}
                    </ListItemTrailing>
                  </ListItem>
                ))}
            </ListSection>
          </List>
        </div>
      )}
      <div className="rounded-2xl bg-background py-2">
        <List>
          <ListSection title={`${members.length} members`}>
            {members.map((m) => (
              <ListItem key={m.name} interactive={false}>
                <Avatar>
                  <AvatarFallback color={m.role === "owner" ? "green" : "gray"}>
                    {m.name
                      .split(" ")
                      .map((p) => p[0])
                      .slice(0, 2)
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <ListItemContent>
                  <ListItemTitle>
                    {m.role === "owner" ? "You" : m.name}
                  </ListItemTitle>
                  {m.role !== "member" && (
                    <ListItemDescription className="flex items-center gap-1">
                      {m.role === "owner" ? (
                        <IcShieldPerson className="size-3.5" />
                      ) : (
                        <IcShieldVerified className="size-3.5" />
                      )}
                      {m.role === "owner"
                        ? "Community owner"
                        : "Community admin"}
                    </ListItemDescription>
                  )}
                </ListItemContent>
                {m.role === "owner" && (
                  <ListItemTrailing>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Options for ${m.name}`}
                        >
                          <IcMoreVert />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => setSelfDemote(true)}>
                          Dismiss as community admin
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </ListItemTrailing>
                )}
                {m.role !== "owner" && (
                  <ListItemTrailing>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Options for ${m.name}`}
                        >
                          <IcMoreVert />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {m.role === "member" ? (
                          <DropdownMenuItem
                            onSelect={() =>
                              setRoleChange({ name: m.name, to: "admin" })
                            }
                          >
                            Make community admin
                          </DropdownMenuItem>
                        ) : (
                          <DropdownMenuItem
                            onSelect={() =>
                              setRoleChange({ name: m.name, to: "member" })
                            }
                          >
                            Dismiss as community admin
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem
                          variant="destructive"
                          onSelect={() => setRemoving(m.name)}
                        >
                          Remove from community
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </ListItemTrailing>
                )}
              </ListItem>
            ))}
          </ListSection>
        </List>
      </div>
      <div className="rounded-2xl bg-background py-2">
        <List>
          <ListSection title="Community events">
            <ListItem onClick={() => openAnnouncements(active.id)}>
              <IcCalendarMonth className="mx-2 size-6 text-muted-foreground" />
              <ListItemContent>
                <ListItemTitle>Events in announcements</ListItemTitle>
                <ListItemDescription>
                  Garden work day · Sat, 09:00 · Not responded
                </ListItemDescription>
              </ListItemContent>
              <ListItemTrailing chevron />
            </ListItem>
            <ListItem onClick={() => toast("Past and canceled events")}>
              <IcHistory className="mx-2 size-6 text-muted-foreground" />
              <ListItemContent>
                <ListItemTitle>Past and canceled events</ListItemTitle>
              </ListItemContent>
              <ListItemTrailing chevron />
            </ListItem>
          </ListSection>
        </List>
        <Button
          variant="borderless"
          className="ml-4"
          onClick={() => toast("See all community events")}
        >
          See all community events
        </Button>
      </div>
      {active.id !== "c1" && (
        /* Members can suggest a group */
        <div className="rounded-2xl bg-background py-2">
          <List>
            <ListItem
              onClick={() => {
                setSuggestion({ name: "", description: "" })
                setDialog("suggest")
              }}
            >
              <IcAdd className="mx-2 size-6 text-muted-foreground" />
              <ListItemContent>
                <ListItemTitle>Suggest group</ListItemTitle>
              </ListItemContent>
            </ListItem>
          </List>
        </div>
      )}
      <div className="rounded-2xl bg-background py-2">
        <List>
          <ListItem onClick={() => setDialog("settings")}>
            <IcSettings className="mx-2 size-6 text-muted-foreground" />
            <ListItemContent>
              <ListItemTitle>Community settings</ListItemTitle>
            </ListItemContent>
            <ListItemTrailing chevron />
          </ListItem>
          <ListItem
            onClick={() => {
              setNewOwner("")
              setOwnerOpen(true)
            }}
          >
            <IcShieldPerson className="mx-2 size-6 text-muted-foreground" />
            <ListItemContent>
              <ListItemTitle>Assign new owner</ListItemTitle>
            </ListItemContent>
          </ListItem>
          <ListItem
            onClick={() => setDialog("exit")}
            className="text-destructive"
          >
            <IcLogout className="mx-2 size-6" />
            <ListItemContent>
              <ListItemTitle className="text-destructive">
                Exit community
              </ListItemTitle>
            </ListItemContent>
          </ListItem>
          <ListItem
            onClick={() => setDialog("report")}
            className="text-destructive"
          >
            <IcThumbDown className="mx-2 size-6" />
            <ListItemContent>
              <ListItemTitle className="text-destructive">
                Report community
              </ListItemTitle>
            </ListItemContent>
          </ListItem>
          <ListItem
            onClick={() => setDialog("delete")}
            className="text-destructive"
          >
            <IcDelete className="mx-2 size-6" />
            <ListItemContent>
              <ListItemTitle className="text-destructive">
                Delete community
              </ListItemTitle>
            </ListItemContent>
          </ListItem>
        </List>
      </div>
    </div>
  )
}
