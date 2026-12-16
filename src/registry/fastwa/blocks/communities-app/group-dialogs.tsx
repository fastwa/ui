"use client"

import { IcGroupFilled } from "@/registry/fastwa/icons/ic-group-filled"
import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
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
import { SearchInput } from "@/registry/fastwa/ui/search-input"
import { Checkbox } from "@/registry/fastwa/ui/checkbox"
import { Input } from "@/registry/fastwa/ui/input"
import { cn } from "@/lib/utils"
import { ADDABLE_GROUPS, MAX_SUBGROUPS } from "./data"
import { useCommunities } from "./use-communities"

/** Add existing groups: picker, limit, confirm */
export function GroupDialogs() {
  const {
    adding,
    setAdding,
    active,
    picked,
    groupQuery,
    setGroupQuery,
    setPicked,
    setCommunities,
    activeId,
    renaming,
    setRenaming,
    rename,
    rejectAll,
    setRejectAll,
    setSuggestions,
    full,
    setFull,
    setPendingOpen,
    openCommunity,
  } = useCommunities()
  return (
    <>
      <Dialog
        open={adding === "pick"}
        onOpenChange={(o) => !o && setAdding(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Add existing groups</DialogTitle>
            <DialogDescription>
              {active &&
              active.groups.length + 1 + picked.length >= MAX_SUBGROUPS
                ? `Limit of ${MAX_SUBGROUPS} groups reached.`
                : "Choose groups you're an admin of."}
            </DialogDescription>
          </DialogHeader>
          {/* Group search */}
          <SearchInput
            aria-label="Search groups"
            placeholder="Search groups"
            value={groupQuery}
            onValueChange={setGroupQuery}
          />
          <div className="-mx-2 flex flex-col">
            {!ADDABLE_GROUPS.some(
              (g) =>
                !active?.groups.some((x) => x.name === g) &&
                g.toLowerCase().includes(groupQuery.toLowerCase())
            ) && (
              <p className="py-6 text-center text-sm text-muted-foreground">
                No groups found
              </p>
            )}
            {ADDABLE_GROUPS.filter(
              (g) =>
                !active?.groups.some((x) => x.name === g) &&
                g.toLowerCase().includes(groupQuery.toLowerCase())
            ).map((g) => {
              const on = picked.includes(g)
              const full =
                !!active &&
                active.groups.length + 1 + picked.length >= MAX_SUBGROUPS
              return (
                <label
                  key={g}
                  className={cn(
                    "flex h-14 cursor-pointer items-center gap-3 rounded-xl px-2 hover:bg-wa-highlight",
                    !on && full && "pointer-events-none opacity-50"
                  )}
                >
                  <Checkbox
                    checked={on}
                    disabled={!on && full}
                    onCheckedChange={(v) =>
                      setPicked((p) =>
                        v ? [...p, g] : p.filter((x) => x !== g)
                      )
                    }
                  />
                  <Avatar size="sm">
                    <AvatarFallback color="cobalt">
                      <IcGroupFilled />
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-base">{g}</span>
                </label>
              )
            })}
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              disabled={picked.length === 0}
              onClick={() => setAdding("confirm")}
            >
              Next
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog
        open={adding === "confirm"}
        onOpenChange={(o) => !o && setAdding(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>
              {picked.length === 1
                ? "Add 1 group to community?"
                : `Add ${picked.length} groups to community?`}
            </DialogTitle>
            <DialogDescription>
              {picked.length === 1
                ? "If the group is approved by an admin, the people in this group will be added to the community as members."
                : "If the groups are approved by an admin, the people in these groups will be added to the community as members."}{" "}
              They can join or request to join other groups in the community.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              onClick={() => {
                setCommunities((cs) =>
                  cs.map((c) =>
                    c.id === activeId
                      ? {
                          ...c,
                          groups: [
                            ...c.groups,
                            ...picked.map((name, i) => ({
                              id: `added-${Date.now()}-${i}`,
                              name,
                              members: 12,
                              joined: true,
                              preview: "You added this group",
                              time: "Now",
                            })),
                          ],
                        }
                      : c
                  )
                )
                setAdding(null)
              }}
            >
              Add
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={renaming !== null}
        onOpenChange={(o) => !o && setRenaming(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Community name</DialogTitle>
          </DialogHeader>
          <Input
            value={renaming ?? ""}
            maxLength={100}
            onChange={(e) => setRenaming(e.target.value)}
          />
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              disabled={!renaming?.trim()}
              onClick={() => {
                rename(renaming!.trim())
                setRenaming(null)
              }}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Confirms rejecting every suggestion */}
      <Dialog open={rejectAll} onOpenChange={setRejectAll}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Reject all group suggestions?</DialogTitle>
            <DialogDescription>
              The suggestions won&apos;t be added to the community.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                setSuggestions([])
                setRejectAll(false)
              }}
            >
              Reject all
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* "Community is full", and groups that could not be added */}
      <Dialog open={full !== null} onOpenChange={(o) => !o && setFull(null)}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Community is full</DialogTitle>
            <DialogDescription>
              {full?.kind === "partial"
                ? `${full.names.join(", ")} couldn't be added because the community is full.`
                : "You cannot add more groups because this community is full. To add more, you must remove groups."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            {full?.kind === "limit" ? (
              <>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button
                  onClick={() => {
                    setFull(null)
                    setPendingOpen(false)
                    openCommunity(activeId!)
                  }}
                >
                  Manage groups
                </Button>
              </>
            ) : (
              <DialogClose asChild>
                <Button>OK</Button>
              </DialogClose>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
