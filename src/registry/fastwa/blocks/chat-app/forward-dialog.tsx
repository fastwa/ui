"use client"

import { IcGroupFilled } from "@/registry/fastwa/icons/ic-group-filled"
import {
  Avatar,
  AvatarFallback,
  getAvatarColor,
} from "@/registry/fastwa/ui/avatar"
import { Button } from "@/registry/fastwa/ui/button"
import { Checkbox } from "@/registry/fastwa/ui/checkbox"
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
import { initials } from "./data"
import { useChat } from "./use-chat"

/** Picks the chats to forward to. */
export function ForwardDialog() {
  const { forwarding, setForwarding, chats } = useChat()
  return (
    <Dialog
      open={forwarding !== null}
      onOpenChange={(o) => !o && setForwarding(null)}
    >
      <DialogContent className="flex max-h-[600px] flex-col" size="md">
        <DialogHeader>
          <DialogTitle>Forward message to</DialogTitle>
          {forwarding && forwarding.message.kind === "image" && (
            <DialogDescription>
              Can&apos;t send messages that have been forwarded many times
            </DialogDescription>
          )}
        </DialogHeader>
        <div className="-mx-2 min-h-0 flex-1 overflow-y-auto">
          {(
            [
              ["Recent chats", chats.slice(0, 4)],
              ["Other chats", chats.slice(4).filter((c) => c.group)],
              ["Other contacts", chats.slice(4).filter((c) => !c.group)],
            ] as const
          ).map(
            ([title, list]) =>
              list.length > 0 && (
                <section key={title}>
                  <h3 className="px-4 pt-3 pb-1 text-sm text-wa-action-emphasized">
                    {title}
                  </h3>
                  {title === "Recent chats" && (
                    <button
                      type="button"
                      onClick={() => {
                        toast("Forwarded to yourself")
                        setForwarding(null)
                      }}
                      className="flex h-14 w-full cursor-pointer items-center gap-3 rounded-xl px-4 text-left hover:bg-wa-highlight"
                    >
                      <Avatar size="md">
                        <AvatarFallback color="green">ME</AvatarFallback>
                      </Avatar>
                      <span className="flex flex-col">
                        <span>Me</span>
                        <span className="text-xs text-muted-foreground">
                          Message yourself
                        </span>
                      </span>
                    </button>
                  )}
                  {list.map((c) => {
                    const on = forwarding?.ids.includes(c.id) ?? false
                    return (
                      <label
                        key={c.id}
                        className="flex h-14 w-full cursor-pointer items-center gap-3 rounded-xl px-4 hover:bg-wa-highlight"
                      >
                        <Checkbox
                          checked={on}
                          onCheckedChange={(v) =>
                            setForwarding((f) => {
                              if (!f) return f
                              const next = v
                                ? [...f.ids, c.id]
                                : f.ids.filter((x) => x !== c.id)
                              if (
                                v &&
                                c.group &&
                                f.ids.some(
                                  (x) => chats.find((y) => y.id === x)?.group
                                )
                              ) {
                                toast.error(
                                  "Forwarded messages can only be sent to one group chat at a time."
                                )
                                return f
                              }
                              return { ...f, ids: next }
                            })
                          }
                        />
                        <Avatar size="md">
                          <AvatarFallback color={getAvatarColor(c.name)}>
                            {c.group ? <IcGroupFilled /> : initials(c.name)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="truncate">{c.name}</span>
                      </label>
                    )
                  })}
                </section>
              )
          )}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button
            disabled={!forwarding?.ids.length}
            onClick={() => {
              const n = forwarding ? forwarding.ids.length : 0
              toast(`Forwarded to ${n} chat${n === 1 ? "" : "s"}`)
              setForwarding(null)
            }}
          >
            Forward
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
