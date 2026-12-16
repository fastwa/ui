"use client"

import { IcCall } from "@/registry/fastwa/icons/ic-call"
import { IcDelete } from "@/registry/fastwa/icons/ic-delete"
import { IcImage } from "@/registry/fastwa/icons/ic-image"
import { IcLock } from "@/registry/fastwa/icons/ic-lock"
import { IcPalette } from "@/registry/fastwa/icons/ic-palette"
import { IcPhotoCamera } from "@/registry/fastwa/icons/ic-photo-camera"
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
import {
  List,
  ListItem,
  ListItemContent,
  ListItemIcon,
  ListItemTitle,
} from "@/registry/fastwa/ui/list"
import { toast } from "@/registry/fastwa/ui/toast"
import { useSettings } from "./use-settings"

export function HelpDialog() {
  const {
    helpDialog,
    setHelpDialog,
    feedback,
    setFeedback,
    offline,
    hasPhoto,
    setHasPhoto,
    wallpaper,
    setWallpaper,
  } = useSettings()
  return (
    <Dialog
      open={helpDialog !== null}
      onOpenChange={(o) => !o && setHelpDialog(null)}
    >
      <DialogContent size="md">
        {helpDialog === "feedback" && (
          <>
            <DialogHeader>
              <DialogTitle>Send feedback</DialogTitle>
              <DialogDescription>
                It helps make WhatsApp better for everyone. While we don&apos;t
                share updates on your feedback, it tells us what to improve
                next.
              </DialogDescription>
            </DialogHeader>
            <textarea
              aria-label="Feedback"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Describe the technical issue or suggestion..."
              className="min-h-28 resize-none rounded-lg border bg-transparent p-3 text-sm outline-none focus:border-primary"
            />
            <p className="text-xs text-muted-foreground">
              By sending, you allow WhatsApp to review related technical info to
              help address your feedback.
            </p>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button
                disabled={!feedback.trim()}
                onClick={() => {
                  if (offline)
                    toast.error(
                      "Couldn't send your feedback. Please try again."
                    )
                  else toast("Thanks for your feedback")
                  setFeedback("")
                  setHelpDialog(null)
                }}
              >
                Send
              </Button>
            </DialogFooter>
          </>
        )}
        {helpDialog === "whatsNew" && (
          <>
            <DialogHeader>
              <DialogTitle>What&apos;s new on WhatsApp Web</DialogTitle>
            </DialogHeader>
            <ul className="flex flex-col gap-4 text-sm">
              {[
                [
                  IcPalette,
                  "Chat themes",
                  "Pick colours and wallpapers for each chat.",
                ],
                [
                  IcLock,
                  "App lock",
                  "Keep your chats private with a password on this computer.",
                ],
                [
                  IcCall,
                  "Calls on the web",
                  "Make and join voice and video calls from your browser.",
                ],
              ].map(([I, t, d]) => {
                const Icon = I as typeof IcLock
                return (
                  <li key={t as string} className="flex gap-3">
                    <Icon className="size-5 shrink-0 text-wa-action-emphasized" />
                    <span>
                      <span className="block font-medium">{t as string}</span>
                      <span className="text-muted-foreground">
                        {d as string}
                      </span>
                    </span>
                  </li>
                )
              })}
            </ul>
            <DialogFooter>
              <DialogClose asChild>
                <Button className="w-full">OK</Button>
              </DialogClose>
            </DialogFooter>
          </>
        )}
        {helpDialog === "support" && (
          <>
            <DialogHeader>
              <DialogTitle>Contact us</DialogTitle>
              <DialogDescription>
                WhatsApp Support has received your request and will start a chat
                with you shortly.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button>OK</Button>
              </DialogClose>
            </DialogFooter>
          </>
        )}
        {helpDialog === "photo" && (
          <>
            <DialogHeader>
              <DialogTitle>{hasPhoto ? "Edit photo" : "Add photo"}</DialogTitle>
            </DialogHeader>
            <List>
              <ListItem
                onClick={() => {
                  setHasPhoto(true)
                  setHelpDialog(null)
                }}
              >
                <ListItemIcon>
                  <IcImage />
                </ListItemIcon>
                <ListItemContent>
                  <ListItemTitle>Upload photo</ListItemTitle>
                </ListItemContent>
              </ListItem>
              <ListItem
                onClick={() => {
                  setHasPhoto(true)
                  setHelpDialog(null)
                }}
              >
                <ListItemIcon>
                  <IcPhotoCamera />
                </ListItemIcon>
                <ListItemContent>
                  <ListItemTitle>Take photo</ListItemTitle>
                </ListItemContent>
              </ListItem>
              {hasPhoto && (
                <ListItem
                  destructive
                  onClick={() => {
                    setHasPhoto(false)
                    setHelpDialog(null)
                  }}
                >
                  <ListItemIcon>
                    <IcDelete />
                  </ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>Remove photo</ListItemTitle>
                  </ListItemContent>
                </ListItem>
              )}
            </List>
          </>
        )}
        {helpDialog === "wallpaper" && (
          <>
            <DialogHeader>
              <DialogTitle>Set chat wallpaper</DialogTitle>
            </DialogHeader>
            <div
              role="radiogroup"
              aria-label="Wallpaper"
              className="grid grid-cols-5 gap-2"
            >
              {[
                "#efeae2",
                "#d9fdd3",
                "#cfe9ff",
                "#fde2e4",
                "#e8dcff",
                "#fff3c4",
                "#dff4ee",
                "#e9edef",
                "#0b141a",
                "#1f2c34",
              ].map((c) => (
                <button
                  key={c}
                  type="button"
                  role="radio"
                  aria-checked={wallpaper === c}
                  aria-label={c}
                  onClick={() => setWallpaper(c)}
                  style={{ background: c }}
                  className="aspect-square cursor-pointer rounded-lg border aria-checked:ring-2 aria-checked:ring-primary aria-checked:ring-offset-2"
                />
              ))}
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button>Done</Button>
              </DialogClose>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
