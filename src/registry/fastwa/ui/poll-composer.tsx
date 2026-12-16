"use client"

import * as React from "react"
import { IcClose, IcDragHandle } from "@/registry/fastwa/lib/icons"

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

export type PollDraft = {
  question: string
  options: string[]
  multiple: boolean
  /** Quiz only: index of the correct option. */
  correct?: number
}

/** What the form holds while it is being filled. */
export type PollValue = {
  question: string
  options: string[]
  multiple: boolean
  correct: number | null
}
/** Starting `value`; the composer also goes back to it after sending or closing. */
export const EMPTY_POLL: PollValue = {
  question: "",
  options: ["", ""],
  multiple: true,
  correct: null,
}

type PollComposerContextValue = {
  value: PollValue
  set: (next: Partial<PollValue>) => void
  setOption: (index: number, text: string) => void
  removeOption: (index: number) => void
  quiz: boolean
  valid: boolean
  submit: () => void
}

const PollComposerContext =
  React.createContext<PollComposerContextValue | null>(null)

function usePollComposer() {
  const context = React.useContext(PollComposerContext)
  if (!context)
    throw new Error("PollComposer parts must be used in a <PollComposer>")
  return context
}

const pollInput =
  "h-10 border-b-2 border-input bg-transparent text-base outline-none placeholder:text-muted-foreground focus:border-primary"

/**
 * "Create poll" dialog: question, options that grow as you type (max 12),
 * remove buttons and the "Allow multiple answers" switch.
 *
 * Pass the parts as children to arrange it yourself.
 */
function PollComposer({
  open,
  onOpenChange,
  value,
  onValueChange,
  onSubmit,
  maxOptions = 12,
  variant = "poll",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof DialogContent>, "onSubmit"> & {
  /** "quiz": one answer, marked correct. */
  variant?: "poll" | "quiz"
  open: boolean
  onOpenChange: (open: boolean) => void
  value: PollValue
  onValueChange: (value: PollValue) => void
  onSubmit: (poll: PollDraft) => void
  maxOptions?: number
}) {
  const { question, options, multiple, correct } = value
  const set = (next: Partial<PollValue>) => onValueChange({ ...value, ...next })
  const quiz = variant === "quiz"

  const filled = options.map((o) => o.trim()).filter(Boolean)
  const valid =
    question.trim().length > 0 &&
    filled.length >= 2 &&
    (!quiz || (correct != null && !!options[correct]?.trim()))

  const setOption = (i: number, v: string) => {
    const next = [...options]
    next[i] = v
    // Always keep one empty slot at the end.
    if (i === next.length - 1 && v && next.length < maxOptions) next.push("")
    set({ options: next })
  }

  const removeOption = (i: number) =>
    set({
      options: options.filter((_, j) => j !== i),
      correct:
        correct === null || correct === i
          ? null
          : correct - (correct > i ? 1 : 0),
    })

  const submit = () => {
    if (!valid) return
    onSubmit(
      quiz
        ? {
            question: question.trim(),
            options: filled,
            multiple: false,
            correct: filled.indexOf(options[correct!].trim()),
          }
        : { question: question.trim(), options: filled, multiple }
    )
    onValueChange(EMPTY_POLL)
    onOpenChange(false)
  }

  return (
    <PollComposerContext
      value={{ value, set, setOption, removeOption, quiz, valid, submit }}
    >
      <Dialog
        open={open}
        onOpenChange={(o) => {
          if (!o) onValueChange(EMPTY_POLL)
          onOpenChange(o)
        }}
      >
        <DialogContent
          data-slot="poll-composer"
          showCloseButton
          className={cn("sm:max-w-[440px]", className)}
          {...props}
        >
          {children ?? (
            <>
              <DialogHeader>
                <DialogTitle>{quiz ? "Quiz" : "Create poll"}</DialogTitle>
              </DialogHeader>
              <PollComposerFields>
                <label className="flex flex-col gap-2">
                  <span className="text-sm text-muted-foreground">
                    Question
                  </span>
                  <PollComposerQuestion autoFocus />
                </label>
                <div className="flex flex-col gap-2">
                  <span className="text-sm text-muted-foreground">Options</span>
                  <PollComposerOptions />
                </div>
                {quiz ? (
                  <p className="text-sm text-muted-foreground">
                    Select the correct answer. For quizzes with photos, add a
                    photo and text to each option.
                  </p>
                ) : (
                  <label className="flex items-center justify-between gap-4 text-base">
                    Allow multiple answers
                    <PollComposerMultiple />
                  </label>
                )}
              </PollComposerFields>
              <DialogFooter>
                <PollComposerSubmit />
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </PollComposerContext>
  )
}

/** The part that scrolls, between the title and the buttons. */
function PollComposerFields({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="poll-composer-fields"
      className={cn(
        "flex max-h-[60vh] flex-col gap-5 overflow-y-auto",
        className
      )}
      {...props}
    />
  )
}

function PollComposerQuestion({
  className,
  onChange,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue">) {
  const { value, set } = usePollComposer()
  return (
    <input
      data-slot="poll-composer-question"
      placeholder="Ask question"
      maxLength={255}
      className={cn(pollInput, className)}
      {...props}
      value={value.question}
      onChange={(e) => {
        onChange?.(e)
        set({ question: e.target.value })
      }}
    />
  )
}

/** Every option, with an empty one at the end. Use `PollComposerOption` to draw them yourself. */
function PollComposerOptions() {
  const { value } = usePollComposer()
  return value.options.map((_, i) => <PollComposerOption key={i} index={i} />)
}

/** Row of one option. `className` goes to the row, everything else to the input. */
function PollComposerOption({
  className,
  index: i,
  onChange,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue"> & {
  index: number
}) {
  const {
    value: { options, correct },
    set,
    setOption,
    removeOption,
    quiz,
  } = usePollComposer()
  const o = options[i]
  return (
    <div
      data-slot="poll-composer-option"
      className={cn("group/opt flex items-center gap-2", className)}
    >
      {quiz && (
        <button
          type="button"
          role="radio"
          aria-checked={correct === i}
          aria-label="Correct answer"
          disabled={!o}
          onClick={() => set({ correct: i })}
          className={cn(
            "flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 disabled:cursor-default disabled:opacity-30",
            correct === i
              ? "border-primary bg-primary"
              : "border-muted-foreground"
          )}
        >
          {correct === i && (
            <span className="size-2 rounded-full bg-primary-foreground" />
          )}
        </button>
      )}
      <input
        placeholder="+ Add"
        maxLength={100}
        className={cn(pollInput, "min-w-0 flex-1")}
        {...props}
        value={o}
        onChange={(e) => {
          onChange?.(e)
          setOption(i, e.target.value)
        }}
      />
      {o && options.length > 2 ? (
        <button
          type="button"
          aria-label="Remove option"
          onClick={() => removeOption(i)}
          className="flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-wa-highlight"
        >
          <IcClose className="size-4" />
        </button>
      ) : (
        <IcDragHandle
          className={cn("size-4 text-muted-foreground", !o && "invisible")}
        />
      )}
    </div>
  )
}

function PollComposerMultiple(
  props: Omit<React.ComponentProps<typeof Switch>, "checked">
) {
  const { value, set } = usePollComposer()
  return (
    <Switch
      {...props}
      checked={value.multiple}
      onCheckedChange={(multiple) => {
        props.onCheckedChange?.(multiple)
        set({ multiple })
      }}
    />
  )
}

/** Sends the poll and closes. Disabled until there is a question and two options. */
function PollComposerSubmit({
  children = "Send",
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { valid, submit } = usePollComposer()
  return (
    <Button
      disabled={!valid}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) submit()
      }}
      {...props}
    >
      {children}
    </Button>
  )
}

export {
  PollComposer,
  usePollComposer,
  PollComposerFields,
  PollComposerQuestion,
  PollComposerOptions,
  PollComposerOption,
  PollComposerMultiple,
  PollComposerSubmit,
}
