"use client"

import * as React from "react"
import { GripVertical, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/fastwa/ui/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/fastwa/ui/dialog"
import { Switch } from "@/registry/fastwa/ui/switch"

export type PollDraft = { question: string; options: string[]; multiple: boolean }

/**
 * "Create poll" dialog: question, options that grow as you type (max 12),
 * remove buttons and the "Allow multiple answers" switch.
 */
function PollComposer({
  open,
  onOpenChange,
  onSubmit,
  maxOptions = 12,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (poll: PollDraft) => void
  maxOptions?: number
}) {
  const [question, setQuestion] = React.useState("")
  const [options, setOptions] = React.useState<string[]>(["", ""])
  const [multiple, setMultiple] = React.useState(true)

  const filled = options.map((o) => o.trim()).filter(Boolean)
  const valid = question.trim().length > 0 && filled.length >= 2

  const setOption = (i: number, v: string) => {
    const next = [...options]
    next[i] = v
    // Always keep one empty slot at the end.
    if (i === next.length - 1 && v && next.length < maxOptions) next.push("")
    setOptions(next)
  }

  const reset = () => {
    setQuestion("")
    setOptions(["", ""])
    setMultiple(true)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) reset()
        onOpenChange(o)
      }}
    >
      <DialogContent showCloseButton className="sm:max-w-[440px]">
        <DialogHeader>
          <DialogTitle>Create poll</DialogTitle>
        </DialogHeader>
        <div className="flex max-h-[60vh] flex-col gap-5 overflow-y-auto">
          <label className="flex flex-col gap-2">
            <span className="text-sm text-muted-foreground">Question</span>
            <input
              autoFocus
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask question"
              maxLength={255}
              className="h-10 border-b-2 border-input bg-transparent text-base outline-none placeholder:text-muted-foreground focus:border-primary"
            />
          </label>
          <div className="flex flex-col gap-2">
            <span className="text-sm text-muted-foreground">Options</span>
            {options.map((o, i) => (
              <div key={i} className="group/opt flex items-center gap-2">
                <input
                  value={o}
                  onChange={(e) => setOption(i, e.target.value)}
                  placeholder="+ Add"
                  maxLength={100}
                  className="h-10 min-w-0 flex-1 border-b-2 border-input bg-transparent text-base outline-none placeholder:text-muted-foreground focus:border-primary"
                />
                {o && options.length > 2 ? (
                  <button
                    type="button"
                    aria-label="Remove option"
                    onClick={() => setOptions(options.filter((_, j) => j !== i))}
                    className="flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-wa-highlight"
                  >
                    <X className="size-4" />
                  </button>
                ) : (
                  <GripVertical className={cn("size-4 text-muted-foreground", !o && "invisible")} />
                )}
              </div>
            ))}
          </div>
          <label className="flex items-center justify-between gap-4 text-base">
            Allow multiple answers
            <Switch checked={multiple} onCheckedChange={setMultiple} />
          </label>
        </div>
        <DialogFooter>
          <Button
            disabled={!valid}
            onClick={() => {
              onSubmit({ question: question.trim(), options: filled, multiple })
              reset()
              onOpenChange(false)
            }}
          >
            Send
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export { PollComposer }
