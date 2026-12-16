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
import { Input } from "@/registry/fastwa/ui/input"
import { toast } from "@/registry/fastwa/ui/toast"
import { useSettings } from "./use-settings"

/** App lock: set up a password, turn the lock off, or recover it. */
export function LockDialog() {
  const {
    lockDialog,
    setLockDialog,
    setPw,
    setPwTouched,
    pw,
    setAppLock,
    pwTouched,
  } = useSettings()
  return (
    <Dialog
      open={lockDialog !== null}
      onOpenChange={(o) => {
        if (!o) setLockDialog(null)
        setPw({ a: "", b: "" })
        setPwTouched(false)
      }}
    >
      <DialogContent size="md">
        {lockDialog === "setup" &&
          (() => {
            const err =
              pw.a.length < 6 || pw.a.length > 128
                ? "Password must be 6-128 characters."
                : !/^[ -~]*$/.test(pw.a)
                  ? "Password can only contain letters, numbers and common punctuation."
                  : pw.a !== pw.b
                    ? "Passwords must match."
                    : null
            return (
              <form
                className="flex flex-col gap-3"
                onSubmit={(e) => {
                  e.preventDefault()
                  setPwTouched(true)
                  if (err) return
                  setAppLock(true)
                  setLockDialog("done")
                }}
              >
                <DialogHeader>
                  <DialogTitle>Set device password</DialogTitle>
                </DialogHeader>
                <Input
                  type="password"
                  aria-label="Enter password"
                  placeholder="Enter password"
                  value={pw.a}
                  onChange={(e) => setPw({ ...pw, a: e.target.value })}
                />
                <Input
                  type="password"
                  aria-label="Re-enter password"
                  placeholder="Re-enter password"
                  value={pw.b}
                  onChange={(e) => setPw({ ...pw, b: e.target.value })}
                />
                {pwTouched && err && (
                  <p className="text-sm text-wa-negative-emphasized">{err}</p>
                )}
                <DialogFooter>
                  <DialogClose asChild>
                    <Button type="button" variant="outline">
                      Cancel
                    </Button>
                  </DialogClose>
                  <Button type="submit" disabled={!pw.a || !pw.b}>
                    Set password
                  </Button>
                </DialogFooter>
              </form>
            )
          })()}
        {lockDialog === "remove" && (
          <form
            className="flex flex-col gap-3"
            onSubmit={(e) => {
              e.preventDefault()
              setAppLock(false)
              setLockDialog(null)
            }}
          >
            <DialogHeader>
              <DialogTitle>Enter existing password</DialogTitle>
              <DialogDescription>
                To turn off App lock, enter your existing password.
              </DialogDescription>
            </DialogHeader>
            <Input
              type="password"
              aria-label="Enter password"
              placeholder="Enter password"
              value={pw.a}
              onChange={(e) => setPw({ ...pw, a: e.target.value })}
            />
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit" disabled={!pw.a}>
                OK
              </Button>
            </DialogFooter>
          </form>
        )}
        {lockDialog === "done" && (
          <>
            <DialogHeader>
              <DialogTitle>Password set</DialogTitle>
              <DialogDescription>
                You can lock WhatsApp from the Chats menu. Update app lock
                anytime in Settings &gt; Privacy &gt; App lock.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setLockDialog(null)}>
                Done
              </Button>
              <Button
                onClick={() => {
                  setLockDialog(null)
                  toast("WhatsApp locked")
                }}
              >
                Lock now
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
