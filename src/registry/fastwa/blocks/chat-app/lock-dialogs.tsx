"use client"

import { Button } from "@/registry/fastwa/ui/button"
import { Input } from "@/registry/fastwa/ui/input"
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
import { useChat } from "./use-chat"

export function LockDialogs() {
  const {
    lockCode,
    setLockCode,
    setLockError,
    setShowLocked,
    lockError,
    codeSetup,
    setCodeSetup,
  } = useChat()
  return (
    <>
      <Dialog
        open={lockCode !== null}
        onOpenChange={(o) => {
          if (!o) setLockCode(null)
          setLockError(false)
        }}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Enter your secret code</DialogTitle>
          </DialogHeader>
          <form
            className="flex flex-col gap-2"
            onSubmit={(e) => {
              e.preventDefault()
              if (lockCode === "1234") {
                setLockCode(null)
                setShowLocked(true)
              } else setLockError(true)
            }}
          >
            <Input
              type="password"
              aria-label="Secret code"
              placeholder="Secret code"
              aria-invalid={lockError || undefined}
              value={lockCode ?? ""}
              onChange={(e) => {
                setLockCode(e.target.value)
                setLockError(false)
              }}
            />
            {lockError && (
              <p className="text-sm text-wa-negative-emphasized">
                That&apos;s not the right secret code. Try again.
              </p>
            )}
            <DialogFooter className="pt-2">
              <Button type="submit" disabled={!lockCode}>
                Unlock chat
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <Dialog open={codeSetup} onOpenChange={setCodeSetup}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Set up your secret code</DialogTitle>
            <DialogDescription>
              Use a secret code to hide and open your locked chats. You can
              change it later in Settings &gt; Secret code.
            </DialogDescription>
          </DialogHeader>
          <Input
            type="password"
            aria-label="New secret code"
            placeholder="Secret code"
          />
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              onClick={() => {
                setCodeSetup(false)
                toast("Secret code updated")
              }}
            >
              Next
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
