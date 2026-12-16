"use client"

import * as React from "react"
import { IcChat } from "@/registry/fastwa/icons/ic-chat"
import { IcNotifications } from "@/registry/fastwa/icons/ic-notifications"
import { IcPhoneCallbackFilled } from "@/registry/fastwa/icons/ic-phone-callback-filled"
import {
  Avatar,
  AvatarFallback,
  getAvatarColor,
} from "@/registry/fastwa/ui/avatar"
import {
  ContactPicker,
  useContactPicker,
} from "@/registry/fastwa/ui/contact-picker"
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
import { Progress } from "@/registry/fastwa/ui/progress"
import { toast } from "@/registry/fastwa/ui/toast"
import { EXCEPT_CONTACTS } from "./data"
import { useSettings } from "./use-settings"

type ExceptContactsProps = Omit<
  React.ComponentProps<typeof ContactPicker>,
  keyof ReturnType<typeof useContactPicker>
>

/** Owns the selection while the dialog is open. */
function ExceptContacts({
  defaultSelected,
  ...props
}: ExceptContactsProps & { defaultSelected: string[] }) {
  return <ContactPicker {...useContactPicker(defaultSelected)} {...props} />
}

export function SettingsDialogs() {
  const {
    ephemeralNux,
    setEphemeralNux,
    notice,
    setNotice,
    dialog,
    setDialog,
    syncOpen,
    setSyncOpen,
    syncProgress,
    except,
    setExcept,
    excluded,
    setExcluded,
  } = useSettings()
  return (
    <>
      <Dialog open={ephemeralNux} onOpenChange={setEphemeralNux}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Get started with disappearing messages</DialogTitle>
            <DialogDescription>
              This setting doesn&apos;t affect your existing chats or any
              messages already saved to your device. Remember, people may find
              other ways to save messages.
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
        open={notice === "offline"}
        onOpenChange={(o) => !o && setNotice(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>No internet</DialogTitle>
            <DialogDescription>
              To chat with WhatsApp Support, check your internet connection and
              try again.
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
        open={dialog === "screening"}
        onOpenChange={(o) => !o && setDialog(null)}
      >
        <DialogContent size="md">
          <div className="flex items-center justify-center px-6 py-4">
            <div className="flex size-20 items-center justify-center rounded-full bg-wa-accent-deemphasized text-wa-accent-emphasized">
              <IcPhoneCallbackFilled className="size-10" />
            </div>
          </div>
          <DialogHeader className="items-center text-center">
            <DialogTitle>Know why someone&apos;s calling</DialogTitle>
            <DialogDescription>
              Screening is available on your{" "}
              <strong className="font-medium text-foreground">
                mobile device
              </strong>
              .
            </DialogDescription>
          </DialogHeader>
          <ul className="flex flex-col gap-4 py-2 text-sm">
            <li className="flex gap-3">
              <IcChat className="size-5 shrink-0 text-muted-foreground" />
              Unknown callers say who they are and why they&apos;re calling
            </li>
            <li className="flex gap-3">
              <IcNotifications className="size-5 shrink-0 text-muted-foreground" />
              Read what they say while your phone rings
            </li>
          </ul>
          <DialogFooter>
            <DialogClose asChild>
              <Button className="w-full">OK</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={syncOpen} onOpenChange={setSyncOpen}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Syncing older messages</DialogTitle>
            <DialogDescription>
              Keep WhatsApp open on your phone while syncing older messages. To
              see your full chat history, check your phone.
            </DialogDescription>
          </DialogHeader>
          <Progress value={syncProgress} />
          <p className="text-sm text-muted-foreground">
            {syncProgress}% complete
          </p>
          <DialogFooter>
            <DialogClose asChild>
              <Button>OK</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog
        open={dialog === "logout"}
        onOpenChange={(o) => !o && setDialog(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Log out?</DialogTitle>
            <DialogDescription>
              Are you sure you want to log out?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button variant="destructive" onClick={() => toast("Logged out")}>
                Log out
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog
        open={except !== null}
        onOpenChange={(o) => !o && setExcept(null)}
      >
        <DialogContent className="flex h-[560px] flex-col gap-0 p-0" size="md">
          <DialogHeader className="px-6 pt-5 pb-2">
            <DialogTitle>
              {except === "lastSeen"
                ? "Hide last seen from..."
                : except === "photo"
                  ? "Hide profile picture from..."
                  : except === "aboutVis"
                    ? "Hide About from..."
                    : except === "groups"
                      ? "Who can't add me to groups"
                      : "Hide status from..."}
            </DialogTitle>
          </DialogHeader>
          <ExceptContacts
            key={except ?? ""}
            className="min-h-0 flex-1"
            searchPlaceholder="Search contacts"
            confirmLabel="Done"
            renderEmpty={() => (
              <p className="p-8 text-center text-sm text-muted-foreground">
                No contacts found
              </p>
            )}
            defaultSelected={except ? (excluded[except] ?? []) : []}
            contacts={EXCEPT_CONTACTS.map((n, i) => ({
              id: String(i),
              name: n,
              avatar: (
                <Avatar size="md">
                  <AvatarFallback color={getAvatarColor(n)}>
                    {n
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
              ),
            }))}
            onConfirm={(ids) => {
              const k = except!
              setExcept(null)
              // Demo: excluding more than 4 contacts fails to save.
              if (ids.length > 4)
                return toast.error(
                  "Couldn't update privacy settings. Please try again."
                )
              setExcluded((x) => ({ ...x, [k]: ids }))
              toast(
                `${ids.length} contact${ids.length === 1 ? "" : "s"} excluded`
              )
            }}
          />
        </DialogContent>
      </Dialog>
    </>
  )
}
