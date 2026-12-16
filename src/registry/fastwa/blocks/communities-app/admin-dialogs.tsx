"use client"

import {
  Avatar,
  AvatarFallback,
  getAvatarColor,
} from "@/registry/fastwa/ui/avatar"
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
import { Input } from "@/registry/fastwa/ui/input"
import {
  List,
  ListItem,
  ListItemContent,
  ListItemTitle,
} from "@/registry/fastwa/ui/list"
import {
  RadioGroup,
  PrivacyVisibilityOption,
} from "@/registry/fastwa/ui/radio-group"
import { toast } from "@/registry/fastwa/ui/toast"
import { useCommunities } from "./use-communities"

export function AdminDialogs() {
  const {
    dialog,
    setDialog,
    members,
    suggestion,
    setSuggestion,
    perms,
    setPerms,
    roleChange,
    setRoleChange,
    setMembers,
    ownerOpen,
    setOwnerOpen,
    newOwner,
    setNewOwner,
    removing,
    setRemoving,
    active,
    failing,
    setCommunities,
    activeId,
    setActiveId,
    selfDemote,
    setSelfDemote,
  } = useCommunities()
  return (
    <>
      <Dialog
        open={dialog === "selectAdmin" || dialog === "unavailable"}
        onOpenChange={(o) => !o && setDialog(null)}
      >
        <DialogContent size="md">
          {dialog === "unavailable" ? (
            <>
              <DialogHeader>
                <DialogTitle>Join group</DialogTitle>
                <DialogDescription>
                  You can&apos;t join this group. This group is no longer
                  available.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button>OK</Button>
                </DialogClose>
              </DialogFooter>
            </>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle>Select a group admin</DialogTitle>
                <DialogDescription>
                  This group is invite-only. Message an admin to ask for an
                  invite.
                </DialogDescription>
              </DialogHeader>
              <List>
                {members
                  .filter((m) => m.role !== "member")
                  .map((m) => (
                    <ListItem
                      key={m.name}
                      onClick={() => {
                        setDialog(null)
                        toast(`Opening chat with ${m.name}`)
                      }}
                    >
                      <Avatar>
                        <AvatarFallback color={getAvatarColor(m.name)}>
                          {m.name[0]}
                        </AvatarFallback>
                      </Avatar>
                      <ListItemContent>
                        <ListItemTitle>{m.name}</ListItemTitle>
                      </ListItemContent>
                    </ListItem>
                  ))}
              </List>
            </>
          )}
        </DialogContent>
      </Dialog>
      <Dialog
        open={dialog === "suggest"}
        onOpenChange={(o) => !o && setDialog(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Suggest group</DialogTitle>
          </DialogHeader>
          <Input
            aria-label="What's this group's name?"
            placeholder="What's this group's name?"
            maxLength={100}
            value={suggestion.name}
            onChange={(e) =>
              setSuggestion({ ...suggestion, name: e.target.value })
            }
          />
          <Input
            aria-label="Group description (optional)"
            placeholder="Group description (optional)"
            value={suggestion.description}
            onChange={(e) =>
              setSuggestion({ ...suggestion, description: e.target.value })
            }
          />
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              disabled={!suggestion.name.trim()}
              onClick={() => {
                setDialog(null)
                toast("Group suggestion sent to community admins")
              }}
            >
              Create group suggestion
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog
        open={dialog === "settings"}
        onOpenChange={(o) => !o && setDialog(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Community settings</DialogTitle>
            <DialogDescription>Community permissions</DialogDescription>
          </DialogHeader>
          <div className="-mx-4 flex flex-col gap-2">
            <p className="px-4 text-sm font-medium text-muted-foreground">
              Who can add new members
            </p>
            <RadioGroup
              value={perms.members}
              onValueChange={(v) => setPerms((p) => ({ ...p, members: v }))}
              className="gap-0"
            >
              <PrivacyVisibilityOption
                value="all"
                title="All community members"
                description="All community members can directly add other members."
              />
              <PrivacyVisibilityOption
                value="admins"
                title="Only admins"
                description="Only group and community admins can add new members."
              />
            </RadioGroup>
            <p className="px-4 pt-2 text-sm font-medium text-muted-foreground">
              Who can add new groups
            </p>
            <RadioGroup
              value={perms.groups}
              onValueChange={(v) => setPerms((p) => ({ ...p, groups: v }))}
              className="gap-0"
            >
              <PrivacyVisibilityOption
                value="all"
                title="All community members"
                description="All community members can add new groups directly."
              />
              <PrivacyVisibilityOption
                value="admins"
                title="Only community admins"
                description="Only community admins can add new groups directly."
              />
            </RadioGroup>
            <p className="px-4 text-xs text-muted-foreground">
              Members can always suggest groups for admin approval. Community
              admins can remove any group.
            </p>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog
        open={roleChange !== null}
        onOpenChange={(o) => !o && setRoleChange(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>
              {roleChange?.to === "admin"
                ? "Make community admin?"
                : "Dismiss as community admin?"}
            </DialogTitle>
            <DialogDescription>
              {roleChange?.to === "admin"
                ? "Community admins can send announcements, manage groups, edit community information, and use other admin tools."
                : "They won't be able to send announcements, manage the community, or use other admin tools."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              variant={roleChange?.to === "admin" ? "filled" : "destructive"}
              onClick={() => {
                if (roleChange)
                  setMembers((ms) =>
                    ms.map((m) =>
                      m.name === roleChange.name
                        ? { ...m, role: roleChange.to }
                        : m
                    )
                  )
                setRoleChange(null)
              }}
            >
              {roleChange?.to === "admin" ? "Make admin" : "Dismiss"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Assign new owner */}
      <Dialog open={ownerOpen} onOpenChange={setOwnerOpen}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Assign new owner</DialogTitle>
            <DialogDescription>
              The new owner will be able to manage the community. You&apos;ll
              stay as a community admin.
            </DialogDescription>
          </DialogHeader>
          <RadioGroup
            value={newOwner}
            onValueChange={setNewOwner}
            className="-mx-4 gap-0"
          >
            {members
              .filter((m) => m.role !== "owner")
              .map((m) => (
                <PrivacyVisibilityOption
                  key={m.name}
                  value={m.name}
                  title={m.name}
                  description={
                    m.role === "admin" ? "Community admin" : undefined
                  }
                />
              ))}
          </RadioGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              disabled={!newOwner}
              onClick={() => {
                setMembers((ms) =>
                  ms.map((m) =>
                    m.name === newOwner
                      ? { ...m, role: "owner" }
                      : m.role === "owner"
                        ? { ...m, role: "admin" }
                        : m
                  )
                )
                setOwnerOpen(false)
                toast(`${newOwner} is now the community owner`)
              }}
            >
              Assign
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* Owner stepping down as admin */}
      <Dialog open={selfDemote} onOpenChange={setSelfDemote}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Dismiss yourself as community admin?</DialogTitle>
            <DialogDescription>
              As the owner, you&apos;ll need to assign a new owner to dismiss
              yourself as an admin.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              onClick={() => {
                setSelfDemote(false)
                setNewOwner("")
                setOwnerOpen(true)
              }}
            >
              Assign new owner
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog
        open={removing !== null}
        onOpenChange={(o) => !o && setRemoving(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>
              Remove {removing} from community and groups?
            </DialogTitle>
            <DialogDescription>
              By removing {removing} from &ldquo;{active?.name}&rdquo;,
              they&apos;ll leave and lose access to all groups they belong to in
              this community, including those they created.{" "}
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="text-wa-link hover:underline"
              >
                Learn more
              </a>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                setRemoving(null)
                if (failing)
                  return void toast.error(
                    "Failed to remove member from community"
                  )
                setMembers((ms) => ms.filter((m) => m.name !== removing))
              }}
            >
              Remove
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={dialog === "delete"}
        onOpenChange={(o) => !o && setDialog(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>
              {(active ? active.groups.length + 1 : 1) === 1
                ? "Delete community with 1 group?"
                : `Delete community with ${active ? active.groups.length + 1 : 1} groups?`}
            </DialogTitle>
            <DialogDescription>
              Messages will be removed from all devices.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                setDialog(null)
                if (failing)
                  return void toast.error(
                    "Couldn't delete community. Please try again."
                  )
                setCommunities((cs) => cs.filter((c) => c.id !== activeId))
                setActiveId(null)
                toast("Community deleted")
              }}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
