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
import { useCommunities } from "./use-communities"

export function JoinDialogs() {
  const { joinForm, setDiscardJoin, setJoinForm, request, discardJoin } =
    useCommunities()
  return (
    <>
      <Dialog
        open={joinForm !== null}
        onOpenChange={(o) => {
          if (o) return
          if (joinForm && (joinForm.answer || joinForm.tag))
            setDiscardJoin(true)
          else setJoinForm(null)
        }}
      >
        <DialogContent size="md">
          {joinForm &&
            (() => {
              const badTag = /[<>{}\[\]\\]/.test(joinForm.tag)
              return (
                <>
                  <DialogHeader>
                    <DialogTitle>Membership questions</DialogTitle>
                    <DialogDescription>
                      Your answers are only visible to group admins. Admins
                      won&apos;t see your request until you submit.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-sm font-medium">
                      Questions from admins (required)
                    </span>
                    <span className="text-sm text-muted-foreground">
                      Answer this question
                    </span>
                    <p className="text-[15px]">
                      How long have you lived in the neighborhood?
                    </p>
                    <Input
                      aria-label="Write an answer"
                      placeholder="Write an answer"
                      value={joinForm.answer}
                      onChange={(e) =>
                        setJoinForm({ ...joinForm, answer: e.target.value })
                      }
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-sm font-medium">
                      Member tag (required)
                    </span>
                    <span className="text-sm text-muted-foreground">
                      Your member tag will appear under your name and is visible
                      to everyone in the group.
                    </span>
                    <Input
                      aria-label="Add your member tag"
                      placeholder="Add your member tag"
                      maxLength={30}
                      aria-invalid={badTag || undefined}
                      value={joinForm.tag}
                      onChange={(e) =>
                        setJoinForm({ ...joinForm, tag: e.target.value })
                      }
                    />
                    {badTag && (
                      <span className="text-[13px] text-destructive">
                        Tag includes an unsupported character.
                      </span>
                    )}
                  </div>
                  <DialogFooter>
                    <Button
                      variant="outline"
                      onClick={() =>
                        joinForm.answer || joinForm.tag
                          ? setDiscardJoin(true)
                          : setJoinForm(null)
                      }
                    >
                      Cancel request
                    </Button>
                    <Button
                      disabled={
                        !joinForm.answer.trim() ||
                        !joinForm.tag.trim() ||
                        badTag
                      }
                      onClick={() => {
                        request(joinForm.cid, joinForm.gid)
                        setJoinForm(null)
                      }}
                    >
                      Submit
                    </Button>
                  </DialogFooter>
                </>
              )
            })()}
        </DialogContent>
      </Dialog>
      <Dialog open={discardJoin} onOpenChange={setDiscardJoin}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Discard your answers?</DialogTitle>
            <DialogDescription>
              Your changes won&apos;t be saved.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Keep editing</Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                setDiscardJoin(false)
                setJoinForm(null)
              }}
            >
              Discard
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
