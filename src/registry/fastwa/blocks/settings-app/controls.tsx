"use client"

import * as React from "react"
import { IcEdit } from "@/registry/fastwa/icons/ic-edit"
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
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemTitle,
  ListItemTrailing,
} from "@/registry/fastwa/ui/list"
import { RadioGroup, RadioGroupItem } from "@/registry/fastwa/ui/radio-group"
import { Switch } from "@/registry/fastwa/ui/switch"

/** Radio choice dialog used by "Last seen", "Theme", etc. (radio list + Confirm). */
export function ChoiceDialog({
  open,
  onOpenChange,
  title,
  description,
  options,
  value,
  onChange,
}: {
  open: boolean
  onOpenChange: (o: boolean) => void
  title: string
  description?: string
  options: string[]
  value: string
  onChange: (v: string) => void
}) {
  const [draft, setDraft] = React.useState(value)
  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (o) setDraft(value)
        onOpenChange(o)
      }}
    >
      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <RadioGroup value={draft} onValueChange={setDraft} className="gap-4">
          {options.map((o) => (
            <label
              key={o}
              className="flex cursor-pointer items-center gap-4 text-base"
            >
              <RadioGroupItem value={o} />
              {o}
            </label>
          ))}
        </RadioGroup>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button
            onClick={() => {
              onChange(draft)
              onOpenChange(false)
            }}
          >
            Confirm
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/**
 * ArrowUp/ArrowDown move focus between the rows and
 * switches of a settings drawer.
 */
export function onSettingsGridKeyDown(e: React.KeyboardEvent<HTMLElement>) {
  if (
    (e.key !== "ArrowDown" && e.key !== "ArrowUp") ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey ||
    e.shiftKey
  )
    return
  const items = [
    ...e.currentTarget.querySelectorAll<HTMLElement>(
      '[data-slot=list-item]:not(label), [role="switch"]:not([disabled]), [role="checkbox"]:not([disabled])'
    ),
  ]
  const at = items.findIndex(
    (el) => el === document.activeElement || el.contains(document.activeElement)
  )
  const next =
    items[
      at === -1
        ? 0
        : Math.min(
            items.length - 1,
            Math.max(0, at + (e.key === "ArrowDown" ? 1 : -1))
          )
    ]
  if (!next) return
  e.preventDefault()
  next.focus()
}

export function Toggle({
  title,
  description,
  checked,
  onCheckedChange,
  disabled,
}: {
  title: string
  description?: string
  checked: boolean
  onCheckedChange: (v: boolean) => void
  disabled?: boolean
}) {
  return (
    <ListItem asChild>
      <label
        className={disabled ? "pointer-events-none opacity-60" : undefined}
      >
        <ListItemContent>
          <ListItemTitle>{title}</ListItemTitle>
          {description && (
            <ListItemDescription>{description}</ListItemDescription>
          )}
        </ListItemContent>
        <ListItemTrailing>
          <Switch
            checked={checked}
            disabled={disabled}
            onCheckedChange={onCheckedChange}
          />
        </ListItemTrailing>
      </label>
    </ListItem>
  )
}

export function Choice({
  title,
  value,
  onClick,
}: {
  title: string
  value: string
  onClick: () => void
}) {
  return (
    <ListItem onClick={onClick}>
      <ListItemContent>
        <ListItemTitle>{title}</ListItemTitle>
        <ListItemDescription>{value}</ListItemDescription>
      </ListItemContent>
      <ListItemTrailing chevron />
    </ListItem>
  )
}

/** Profile field: read-only text with a pencil, switching to an underlined input. */
export function EditableField({
  label,
  value,
  onChange,
  hint,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  hint?: string
}) {
  const [editing, setEditing] = React.useState(false)
  const [draft, setDraft] = React.useState(value)
  return (
    <div className="flex flex-col gap-3 px-7 py-4">
      <span className="text-sm text-wa-action-emphasized">{label}</span>
      {editing ? (
        <input
          autoFocus
          value={draft}
          maxLength={25 * 6}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={() => {
            onChange(draft.trim() || value)
            setEditing(false)
          }}
          onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
          className="h-8 border-b-2 border-primary bg-transparent text-base outline-none"
        />
      ) : (
        <div className="flex h-8 items-center justify-between">
          <span className="text-base">{value}</span>
          <button
            type="button"
            aria-label={`Edit ${label}`}
            onClick={() => {
              setDraft(value)
              setEditing(true)
            }}
            className="flex size-8 cursor-pointer items-center justify-center rounded-full text-wa-action hover:bg-wa-highlight"
          >
            <IcEdit className="size-5" />
          </button>
        </div>
      )}
      {hint && <p className="text-sm text-muted-foreground">{hint}</p>}
    </div>
  )
}
