"use client"

import * as React from "react"
import { IcAi } from "@/registry/fastwa/icons/ic-ai"
import { IcChevronRight } from "@/registry/fastwa/icons/ic-chevron-right"
import { IcClose } from "@/registry/fastwa/icons/ic-close"
import { IcDescription } from "@/registry/fastwa/icons/ic-description"
import { IcDownload } from "@/registry/fastwa/icons/ic-download"
import { IcLanguage } from "@/registry/fastwa/icons/ic-language"
import { IcThumbDown } from "@/registry/fastwa/icons/ic-thumb-down"
import { IcThumbUp } from "@/registry/fastwa/icons/ic-thumb-up"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/fastwa/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/fastwa/ui/dialog"
import { RadioGroup, RadioGroupItem } from "@/registry/fastwa/ui/radio-group"
import { Spinner } from "@/registry/fastwa/ui/spinner"

/** Table inside an assistant reply; scrolls sideways when it does not fit. */
function AITable({
  className,
  columns,
  rows,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  columns: React.ReactNode[]
  rows: React.ReactNode[][]
}) {
  return (
    <div
      data-slot="ai-table"
      tabIndex={0}
      role="region"
      aria-label="Table"
      className={cn(
        "w-full overflow-x-auto rounded-lg border bg-background outline-none focus-visible:outline-2 focus-visible:outline-ring",
        className
      )}
      {...props}
    >
      <table className="w-full border-collapse text-sm leading-5">
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th
                key={i}
                scope="col"
                className="min-w-24 border-b bg-wa-surface-emphasized px-2 py-3 text-start font-normal not-last:border-e"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, y) => (
            <tr key={y} className="not-last:border-b">
              {r.map((c, x) => (
                <td
                  key={x}
                  className="px-2 py-3 text-start align-top not-last:border-e"
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Follow-up prompts under the last reply. */
function AISuggestions({
  className,
  suggestions,
  onSelect,
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  suggestions: string[]
  onSelect: (text: string) => void
}) {
  return (
    <div
      role="group"
      aria-label="Suggested prompts"
      data-slot="ai-suggestions"
      className={cn("flex flex-wrap gap-2", className)}
      {...props}
    >
      {suggestions.map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onSelect(s)}
          className="cursor-pointer rounded-full bg-wa-bubble-incoming px-3 py-1.5 text-start text-sm leading-5 text-wa-action-emphasized shadow-wa-bubble outline-none hover:bg-wa-elevated-emphasized focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {s}
        </button>
      ))}
    </div>
  )
}

type AITaskState = "running" | "done" | "failed" | "stopped"
const taskCopy: Record<AITaskState, string> = {
  running: "",
  done: "Done",
  failed: "Failed",
  stopped: "Stopped · You stopped the task",
}

/** Progress of something the assistant is doing (browser task). */
function AITaskCard({
  className,
  icon = <IcLanguage />,
  title,
  detail,
  state,
  action,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  icon?: React.ReactNode
  title: React.ReactNode
  detail?: React.ReactNode
  state: AITaskState
  action?: React.ReactNode
}) {
  return (
    <div
      data-slot="ai-task-card"
      data-state={state}
      className={cn(
        "flex items-center gap-3 overflow-hidden rounded-lg bg-wa-highlight p-3",
        className
      )}
      {...props}
    >
      <span className="flex size-6 shrink-0 items-center justify-center text-muted-foreground [&_svg]:size-6">
        {state === "running" ? (
          <Spinner size={22} aria-label="In progress" />
        ) : (
          icon
        )}
      </span>
      <div role="status" className="min-w-0 flex-1">
        <div className="truncate text-sm leading-5 font-medium">{title}</div>
        <div
          className={cn(
            "truncate text-xs leading-4",
            state === "failed" ? "text-destructive" : "text-muted-foreground"
          )}
        >
          {[taskCopy[state], detail].filter(Boolean).map((part, i) => (
            <React.Fragment key={i}>
              {i > 0 && " · "}
              {part}
            </React.Fragment>
          ))}
        </div>
      </div>
      {action}
    </div>
  )
}

/** File produced by the assistant, with a cancellable download. */
function AIFileCard({
  className,
  name,
  meta,
  progress,
  onDownload,
  onCancel,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  name: string
  meta?: React.ReactNode
  /** 0-100 while downloading. */ progress?: number
  onDownload: () => void
  onCancel?: () => void
}) {
  const busy = progress != null && progress < 100
  return (
    <div
      data-slot="ai-file-card"
      className={cn(
        "flex items-center gap-3 rounded-lg bg-wa-highlight p-3",
        className
      )}
      {...props}
    >
      <IcDescription
        aria-hidden
        className="size-8 shrink-0 text-muted-foreground"
      />
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-medium">{name}</div>
        {meta && (
          <div className="truncate text-xs text-muted-foreground">{meta}</div>
        )}
      </div>
      <Button
        size="icon-sm"
        variant="ghost"
        aria-label={busy ? "Cancel download" : "Download file"}
        onClick={busy ? onCancel : onDownload}
      >
        {busy ? (
          <span className="relative flex items-center justify-center">
            <Spinner size={26} progress={progress} aria-hidden />
            <IcClose className="absolute !size-3" />
          </span>
        ) : (
          <IcDownload />
        )}
      </Button>
    </div>
  )
}

type AISource = { title: string; url: string; host?: string }

/** Web results a reply is based on. */
function AISources({
  className,
  sources,
  ...props
}: Omit<React.ComponentProps<"ul">, "children"> & { sources: AISource[] }) {
  return (
    <ul
      data-slot="ai-sources"
      aria-label="Sources"
      className={cn(
        "flex flex-col divide-y divide-border overflow-hidden rounded-lg bg-wa-highlight",
        className
      )}
      {...props}
    >
      {sources.map((s, i) => (
        <li key={s.url}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-3 py-2 outline-none hover:bg-wa-highlight focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
          >
            <span
              aria-hidden
              className="flex size-5 shrink-0 items-center justify-center rounded-full bg-wa-highlight text-[11px]"
            >
              {i + 1}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm">{s.title}</span>
              <span className="block truncate text-xs text-muted-foreground">
                {s.host ??
                  s.url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0]}
              </span>
            </span>
            <IcChevronRight
              aria-hidden
              className="size-4 shrink-0 text-muted-foreground rtl:-scale-x-100"
            />
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Thumbs under a reply. The bad one usually opens `AIFeedbackDialog`. */
function AIFeedback({
  className,
  value,
  onValueChange,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  value?: "good" | "bad"
  onValueChange: (value: "good" | "bad") => void
}) {
  return (
    <div
      role="group"
      aria-label="Rate this response"
      data-slot="ai-feedback"
      className={cn("flex gap-1", className)}
      {...props}
    >
      <Button
        size="icon-sm"
        variant="ghost"
        aria-label="Good response"
        aria-pressed={value === "good"}
        onClick={() => onValueChange("good")}
        className="text-muted-foreground aria-pressed:text-primary"
      >
        <IcThumbUp />
      </Button>
      <Button
        size="icon-sm"
        variant="ghost"
        aria-label="Bad response"
        aria-pressed={value === "bad"}
        onClick={() => onValueChange("bad")}
        className="text-muted-foreground aria-pressed:text-primary"
      >
        <IcThumbDown />
      </Button>
    </div>
  )
}

const feedbackReasons = [
  "Not relevant",
  "Too repetitive",
  "Didn't provide an answer",
  "Not correct",
  "Harmful or offensive",
  "Other",
]

/** "Add a reason". */
function AIFeedbackDialog({
  open,
  onOpenChange,
  reason,
  onReasonChange,
  reasons = feedbackReasons,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  reason: string
  onReasonChange: (reason: string) => void
  reasons?: string[]
  onSubmit: (reason: string) => void
}) {
  const id = React.useId()
  const change = (next: boolean) => {
    if (!next) onReasonChange("")
    onOpenChange(next)
  }
  return (
    <Dialog open={open} onOpenChange={change}>
      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle>Add a reason</DialogTitle>
          <DialogDescription>
            Thanks for your feedback. Tell us what happened so we can improve AI
            chats.
          </DialogDescription>
        </DialogHeader>
        <RadioGroup
          value={reason}
          onValueChange={onReasonChange}
          aria-label="Reason"
        >
          {reasons.map((r) => (
            <label
              key={r}
              htmlFor={`${id}-${r}`}
              className="flex cursor-pointer items-center gap-4 text-base"
            >
              <RadioGroupItem id={`${id}-${r}`} value={r} />
              {r}
            </label>
          ))}
        </RadioGroup>
        <DialogFooter>
          <Button variant="borderless" onClick={() => change(false)}>
            Cancel
          </Button>
          <Button
            disabled={!reason}
            onClick={() => {
              onSubmit(reason)
              change(false)
            }}
          >
            Submit
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/** "Messages are generated by AI" line at the top of an assistant chat. */
function AIDisclaimer({
  className,
  onLearnMore,
  children = "Messages are generated by AI. Some may be inaccurate or inappropriate.",
  ...props
}: React.ComponentProps<"div"> & { onLearnMore?: () => void }) {
  return (
    <div
      data-slot="ai-disclaimer"
      className={cn(
        "mx-auto max-w-[85%] rounded-lg bg-wa-bubble-system px-3 py-1.5 text-center text-xs leading-[21px] text-wa-bubble-meta shadow-wa-bubble",
        className
      )}
      {...props}
    >
      <IcAi aria-hidden className="me-1 inline size-3 align-[-1px]" />
      {children}{" "}
      {onLearnMore && (
        <button
          type="button"
          onClick={onLearnMore}
          className="cursor-pointer text-wa-link hover:underline"
        >
          Learn more
        </button>
      )}
    </div>
  )
}

export {
  AITable,
  AISuggestions,
  AITaskCard,
  AIFileCard,
  AISources,
  AIFeedback,
  AIFeedbackDialog,
  AIDisclaimer,
  type AISource,
  type AITaskState,
}
