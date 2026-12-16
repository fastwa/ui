"use client"

import { IcGroupFilled } from "@/registry/fastwa/icons/ic-group-filled"
import { IcAdd } from "@/registry/fastwa/icons/ic-add"
import {
  Avatar,
  AvatarFallback,
  getAvatarColor,
} from "@/registry/fastwa/ui/avatar"
import { Button } from "@/registry/fastwa/ui/button"
import { Input } from "@/registry/fastwa/ui/input"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/fastwa/ui/dialog"
import { toast } from "@/registry/fastwa/ui/toast"
import { initials } from "./data"
import { ContactSelect } from "./pickers"
import { useChat } from "./use-chat"

export function ListDialogs() {
  const {
    listEdit,
    setListEdit,
    lists,
    listItems,
    chats,
    setLists,
    setListItems,
    setListPicker,
    listPicker,
  } = useChat()
  return (
    <>
      {/* New / edit list */}
      <Dialog
        open={listEdit !== null}
        onOpenChange={(o) => !o && setListEdit(null)}
      >
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>
              {listEdit?.id ? "Edit list" : "Create new list"}
            </DialogTitle>
          </DialogHeader>
          <Input
            aria-label="List name"
            placeholder="List name"
            value={listEdit?.name ?? ""}
            onChange={(e) =>
              setListEdit((l) => l && { ...l, name: e.target.value })
            }
          />
          {(() => {
            const ids = listEdit?.id
              ? (lists.find((l) => l.id === listEdit.id)?.chatIds ?? [])
              : listItems
            return (
              <div className="flex flex-col gap-1">
                <span className="text-sm text-muted-foreground">
                  {ids.length
                    ? `${ids.length} chats`
                    : "Some chats are automatically added."}
                </span>
                {ids.map((id) => {
                  const c = chats.find((x) => x.id === id)
                  return (
                    c && (
                      <div
                        key={id}
                        className="flex h-10 items-center gap-3 text-sm"
                      >
                        <span className="flex-1 truncate">{c.name}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            listEdit?.id
                              ? setLists((ls) =>
                                  ls.map((l) =>
                                    l.id === listEdit.id
                                      ? {
                                          ...l,
                                          chatIds: l.chatIds.filter(
                                            (x) => x !== id
                                          ),
                                        }
                                      : l
                                  )
                                )
                              : setListItems((xs) => xs.filter((x) => x !== id))
                          }
                        >
                          Remove from list
                        </Button>
                      </div>
                    )
                  )
                })}
                <Button
                  variant="borderless"
                  className="self-start"
                  onClick={() => setListPicker(true)}
                >
                  <IcAdd />{" "}
                  {ids.length
                    ? "Edit people or groups"
                    : "Add people or groups"}
                </Button>
              </div>
            )
          })()}
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              disabled={!listEdit?.name.trim()}
              onClick={() => {
                const l = listEdit!
                if (l.id)
                  setLists((ls) =>
                    ls.map((x) =>
                      x.id === l.id ? { ...x, name: l.name.trim() } : x
                    )
                  )
                else
                  setLists((ls) => [
                    ...ls,
                    {
                      id: `l${ls.length + 1}`,
                      name: l.name.trim(),
                      chatIds: listItems,
                    },
                  ])
                setListItems([])
                toast(l.id ? "List saved" : "List created")
                setListEdit(null)
              }}
            >
              {listEdit?.id ? "Save list" : "Create list"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={listPicker} onOpenChange={setListPicker}>
        <DialogContent className="flex h-[520px] flex-col gap-0 p-0" size="md">
          <DialogHeader className="px-6 pt-5 pb-2">
            <DialogTitle>Edit list items</DialogTitle>
          </DialogHeader>
          <ContactSelect
            className="min-h-0 flex-1"
            groupByLetter={false}
            confirmLabel="Done"
            defaultSelected={
              listEdit?.id
                ? (lists.find((l) => l.id === listEdit.id)?.chatIds ?? [])
                : listItems
            }
            contacts={chats.map((c) => ({
              id: c.id,
              name: c.name,
              avatar: (
                <Avatar size="md">
                  <AvatarFallback color={getAvatarColor(c.name)}>
                    {c.group ? <IcGroupFilled /> : initials(c.name)}
                  </AvatarFallback>
                </Avatar>
              ),
            }))}
            onConfirm={(ids) => {
              if (listEdit?.id)
                setLists((ls) =>
                  ls.map((l) =>
                    l.id === listEdit.id ? { ...l, chatIds: ids } : l
                  )
                )
              else setListItems(ids)
              setListPicker(false)
            }}
          />
        </DialogContent>
      </Dialog>
    </>
  )
}
