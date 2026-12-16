"use client"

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
import { toast } from "@/registry/fastwa/ui/toast"
import { CommunityIllustration } from "./avatars"
import { useCommunities } from "./use-communities"

export function MemberDialogs() {
  const {
    dialog,
    setDialog,
    active,
    failing,
    setCommunities,
    activeId,
    setActiveId,
    phoneNux,
    setPhoneNux,
    welcome,
    setWelcome,
  } = useCommunities()
  return (
    <>
      {/* Report the community */}
      <Dialog
        open={dialog === "report"}
        onOpenChange={(o) => !o && setDialog(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Report this community to WhatsApp?</DialogTitle>
            <DialogDescription>
              No one in this community will be notified.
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
                toast("Thank you for reporting", {
                  description:
                    "Reports are sent to WhatsApp. This helps keep WhatsApp safe for everyone.",
                })
              }}
            >
              Report
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog
        open={dialog === "exit"}
        onOpenChange={(o) => !o && setDialog(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>
              {active ? `Exit community: “${active.name}”?` : "Exit community?"}
            </DialogTitle>
            <DialogDescription>
              You&apos;ll also leave all groups in this community. Only admins
              are notified when you leave a community.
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
                    "Couldn't leave this community. Please try again later."
                  )
                setCommunities((cs) => cs.filter((c) => c.id !== activeId))
                setActiveId(null)
                toast("You exited the community")
              }}
            >
              Exit community
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog
        open={dialog === "exitAnnouncements"}
        onOpenChange={(o) => !o && setDialog(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle className="sr-only">Exit announcements</DialogTitle>
            <DialogDescription className="text-base text-foreground">
              To exit this group, you&apos;ll need to exit the community. You
              can always archive it instead.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">OK</Button>
            </DialogClose>
            <Button
              onClick={() => {
                setDialog(null)
                toast("Chat archived")
              }}
            >
              Archive instead
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* Phone number privacy, as admins see it */}
      <Dialog
        open={phoneNux === "open"}
        onOpenChange={(o) => !o && setPhoneNux("seen")}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Your phone number is visible in this chat</DialogTitle>
            <DialogDescription>
              As a community admin, your phone number is visible to members
              unless you have a username.{" "}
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
              <Button>OK</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={welcome !== null}
        onOpenChange={(o) => !o && setWelcome(null)}
      >
        <DialogContent className="text-center" size="md">
          <CommunityIllustration className="mx-auto mt-6 h-[120px]" />
          <DialogHeader className="items-center text-center">
            <DialogTitle>Welcome to a community</DialogTitle>
            <DialogDescription className="max-w-[20em]">
              As a member, you can see and join groups in this community and
              stay updated with admin announcements.
            </DialogDescription>
          </DialogHeader>
          <p className="text-xs text-muted-foreground">
            Your profile is visible to community admins. Our{" "}
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="text-wa-link hover:underline"
            >
              Privacy Policy
            </a>{" "}
            includes details about Communities.
          </p>
          <DialogFooter className="mt-6 sm:justify-center">
            <DialogClose asChild>
              <Button variant="outline">Close</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button>View community</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
