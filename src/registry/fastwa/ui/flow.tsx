"use client"

import * as React from "react"
import {
  RadioGroup as RadioGroupPrimitive,
  Checkbox as CheckboxPrimitive,
} from "radix-ui"
import { IcArrowBack } from "@/registry/fastwa/icons/ic-arrow-back"
import { IcCheck } from "@/registry/fastwa/icons/ic-check"
import { IcChevronRight } from "@/registry/fastwa/icons/ic-chevron-right"
import { IcClose } from "@/registry/fastwa/icons/ic-close"
import { IcDescription } from "@/registry/fastwa/icons/ic-description"
import { IcError } from "@/registry/fastwa/icons/ic-error"
import { IcMoreVert } from "@/registry/fastwa/icons/ic-more-vert"
import { IcPhotoCamera } from "@/registry/fastwa/icons/ic-photo-camera"
import { IcRefresh } from "@/registry/fastwa/icons/ic-refresh"
import { IcUpload } from "@/registry/fastwa/icons/ic-upload"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/fastwa/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/fastwa/ui/dropdown-menu"
import { MessageMeta } from "@/registry/fastwa/ui/message-bubble"
import type { MessageStatusValue } from "@/registry/fastwa/ui/message-status"
import { Spinner } from "@/registry/fastwa/ui/spinner"

/**
 * WhatsApp Flows: multi-screen forms a business opens from a message.
 * The web client shows them in the right-hand drawer, next
 * to the conversation, not over it. `FlowDrawer` is
 * that drawer, `FlowScreen` one step, and the rest are the form components.
 */
function FlowDrawer({
  className,
  autoFocus = false,
  onClose,
  onKeyDown,
  ...props
}: React.ComponentProps<"aside"> & {
  /** Moves focus in on mount and back to the opener on unmount. */
  autoFocus?: boolean
  /** Called on Escape. */
  onClose?: () => void
}) {
  const ref = React.useRef<HTMLElement>(null)
  React.useEffect(() => {
    if (!autoFocus) return
    const opener = document.activeElement as HTMLElement | null
    ref.current?.focus({ preventScroll: true })
    return () => {
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [autoFocus])
  return (
    <aside
      ref={ref}
      tabIndex={-1}
      data-slot="flow-drawer"
      className={cn(
        "flex h-full min-h-0 w-full flex-col overflow-hidden bg-background text-foreground outline-none",
        className
      )}
      onKeyDown={(e) => {
        onKeyDown?.(e)
        if (e.key === "Escape" && !e.defaultPrevented) onClose?.()
      }}
      {...props}
    />
  )
}

/** Optional back arrow, title, overflow menu and close. */
function FlowNavbar({
  className,
  title,
  onBack,
  onClose,
  onHelp,
  onReport,
  ...props
}: Omit<React.ComponentProps<"header">, "title"> & {
  title: React.ReactNode
  /** Shown from the second screen on. */
  onBack?: () => void
  onClose?: () => void
  onHelp?: () => void
  onReport?: () => void
}) {
  return (
    <header
      data-slot="flow-navbar"
      className={cn(
        "flex h-16 shrink-0 items-center gap-2 pe-2 ps-4",
        className
      )}
      {...props}
    >
      {onBack && (
        <Button
          variant="ghost"
          size="icon"
          aria-label="Back"
          onClick={onBack}
          className="-ms-2"
        >
          <IcArrowBack className="rtl:-scale-x-100" />
        </Button>
      )}
      <h2 className="min-w-0 flex-1 truncate text-base leading-6 font-medium">
        {title}
      </h2>
      {(onHelp || onReport) && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="More options">
              <IcMoreVert />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {onHelp && (
              <DropdownMenuItem onSelect={onHelp}>Help</DropdownMenuItem>
            )}
            {onReport && (
              <DropdownMenuItem onSelect={onReport}>Report</DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
      {onClose && (
        <Button
          variant="ghost"
          size="icon"
          aria-label="Close"
          onClick={onClose}
        >
          <IcClose />
        </Button>
      )}
    </header>
  )
}

/** 4px step bar under the navbar: done and remaining split by a 3px gap. */
function FlowProgress({
  className,
  step,
  total,
  ...props
}: React.ComponentProps<"div"> & { step: number; total: number }) {
  const value = Math.min(100, Math.max(0, (step / total) * 100))
  return (
    <div
      role="progressbar"
      data-slot="flow-progress"
      aria-label="Flow progress"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={step}
      className={cn("mx-4 flex h-1 shrink-0 gap-[3px]", className)}
      {...props}
    >
      <span
        className="h-full rounded-full bg-primary transition-[width] duration-300 ease-in-out motion-reduce:transition-none"
        style={{ width: `${value}%` }}
      />
      <span className="h-full flex-1 rounded-full bg-wa-highlight" />
    </div>
  )
}

/**
 * One step: a form with a scrolling body and a fixed footer. The footer gets a
 * divider while content is hidden behind it.
 */
function FlowScreen({
  className,
  children,
  footer,
  ...props
}: React.ComponentProps<"form"> & { footer?: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const measure = React.useCallback(() => {
    const el = ref.current
    if (el)
      el.parentElement!.toggleAttribute(
        "data-overflowing",
        el.scrollTop + el.clientHeight < el.scrollHeight - 1
      )
  }, [])
  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    for (const child of el.children) observer.observe(child)
    return () => observer.disconnect()
  }, [measure, children])

  return (
    <form
      data-slot="flow-screen"
      noValidate
      className={cn(
        "group/flow-screen flex min-h-0 flex-1 flex-col animate-in duration-300 fade-in-0 motion-reduce:animate-none",
        className
      )}
      {...props}
    >
      <div
        ref={ref}
        onScroll={measure}
        className="min-h-0 flex-1 overflow-y-auto"
      >
        <div className="flex flex-col gap-4 p-4">{children}</div>
      </div>
      {footer && (
        <div className="shrink-0 border-t border-transparent transition-colors duration-300 group-data-overflowing/flow-screen:border-border">
          {footer}
        </div>
      )}
    </form>
  )
}

/** Optional captions, the CTA and "Managed by the business". */
function FlowFooter({
  className,
  label,
  leftCaption,
  centerCaption,
  rightCaption,
  disabled,
  loading,
  business,
  logo,
  learnMoreHref,
  ...props
}: React.ComponentProps<"div"> & {
  label: React.ReactNode
  leftCaption?: React.ReactNode
  centerCaption?: React.ReactNode
  rightCaption?: React.ReactNode
  disabled?: boolean
  loading?: boolean
  business?: string
  /** Business photo, drawn at 16px. */
  logo?: React.ReactNode
  learnMoreHref?: string
}) {
  return (
    <div
      data-slot="flow-footer"
      className={cn("flex flex-col gap-3 px-4 py-3", className)}
      {...props}
    >
      {(leftCaption || centerCaption || rightCaption) && (
        <div
          className={cn(
            "flex items-center gap-2 text-sm",
            centerCaption ? "justify-center" : "justify-between"
          )}
        >
          {centerCaption ?? (
            <>
              <span>{leftCaption}</span>
              <span className="font-medium">{rightCaption}</span>
            </>
          )}
        </div>
      )}
      <Button
        type="submit"
        disabled={disabled}
        loading={loading}
        className="w-full"
      >
        {label}
      </Button>
      <div className="flex items-center justify-center gap-1.5 text-xs leading-4 text-muted-foreground">
        {logo && (
          <span className="flex size-4 shrink-0 overflow-hidden rounded-full [&>*]:!size-full [&>*]:!text-[8px]">
            {logo}
          </span>
        )}
        <span className="min-w-0 truncate">
          {business ? `Managed by ${business}.` : "Managed by the business."}
        </span>
        {learnMoreHref && (
          <a
            href={learnMoreHref}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 font-bold text-wa-link hover:underline"
          >
            Learn more
          </a>
        )}
      </div>
    </div>
  )
}

const textVariants = {
  heading: "text-2xl leading-8",
  subheading: "text-xl leading-6",
  body: "text-base leading-6",
  caption: "text-sm leading-[1.35rem] text-muted-foreground",
}

function FlowText({
  className,
  variant = "body",
  ...props
}: React.ComponentProps<"p"> & { variant?: keyof typeof textVariants }) {
  const Comp =
    variant === "heading" ? "h3" : variant === "subheading" ? "h4" : "p"
  return (
    <Comp
      data-slot="flow-text"
      className={cn(
        "wrap-anywhere whitespace-pre-wrap",
        textVariants[variant],
        className
      )}
      {...props}
    />
  )
}

function FlowImage({
  className,
  alt = "",
  ...props
}: React.ComponentProps<"img">) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      data-slot="flow-image"
      alt={alt}
      className={cn("w-full rounded-lg object-cover", className)}
      {...props}
    />
  )
}

/** Helper text, or the error that replaces it. */
function FieldHint({
  id,
  error,
  children,
}: {
  id: string
  error?: React.ReactNode
  children?: React.ReactNode
}) {
  if (!error && !children) return null
  return (
    <p
      id={id}
      className={cn(
        "px-4 text-xs leading-4",
        error ? "text-destructive" : "text-muted-foreground"
      )}
    >
      {error ?? children}
    </p>
  )
}

const fieldFrame =
  "group/field relative flex rounded-lg bg-background ring-1 ring-wa-outline ring-inset hover:not-focus-within:bg-wa-highlight focus-within:ring-2 focus-within:ring-ring data-[invalid]:ring-2 data-[invalid]:ring-destructive has-disabled:opacity-[0.38] has-disabled:hover:bg-background"
/** Sits inside the empty field, then shrinks onto the outline. */
const floatingLabel =
  "pointer-events-none absolute start-3 max-w-[calc(100%-1.5rem)] origin-top-left truncate rounded-[4px] px-1 text-sm leading-5 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none rtl:origin-top-right"
const floatedLabel = "-translate-y-[26px] scale-[0.85] bg-background"

function FlowTextInput({
  className,
  label,
  helperText,
  error,
  id: idProp,
  required,
  ...props
}: Omit<React.ComponentProps<"input">, "placeholder"> & {
  label: string
  helperText?: React.ReactNode
  error?: React.ReactNode
}) {
  const auto = React.useId()
  const id = idProp ?? auto
  // Native pickers always draw their own text, so the label starts floated.
  const pinned = props.type === "date" || props.type === "time"
  return (
    <div
      data-slot="flow-text-input"
      className={cn("flex flex-col gap-1.5 pt-2", className)}
    >
      <div
        data-invalid={error ? "" : undefined}
        className={cn(fieldFrame, "h-14 items-center")}
      >
        <input
          id={id}
          required={required}
          placeholder=" "
          aria-invalid={error ? true : undefined}
          aria-describedby={error || helperText ? `${id}-hint` : undefined}
          className="peer h-full w-full min-w-0 rounded-[inherit] bg-transparent px-3 text-sm caret-primary outline-none scheme-light dark:scheme-dark"
          {...props}
        />
        <label
          htmlFor={id}
          className={cn(
            floatingLabel,
            "top-[18px]",
            pinned
              ? floatedLabel
              : "peer-focus:-translate-y-[26px] peer-focus:scale-[0.85] peer-focus:bg-background peer-not-placeholder-shown:-translate-y-[26px] peer-not-placeholder-shown:scale-[0.85] peer-not-placeholder-shown:bg-background",
            "peer-focus:text-primary",
            error && "text-destructive peer-focus:text-destructive"
          )}
        >
          {label}
          {!required && " (optional)"}
        </label>
        {error && (
          <IcError
            aria-hidden
            className="me-3 size-6 shrink-0 text-destructive"
          />
        )}
      </div>
      <FieldHint id={`${id}-hint`} error={error}>
        {helperText}
      </FieldHint>
    </div>
  )
}

function FlowTextArea({
  className,
  label,
  helperText,
  error,
  id: idProp,
  required,
  maxLength = 600,
  value,
  onChange,
  ...props
}: Omit<
  React.ComponentProps<"textarea">,
  "placeholder" | "value" | "defaultValue"
> & {
  value: string
  label: string
  helperText?: React.ReactNode
  error?: React.ReactNode
}) {
  const auto = React.useId()
  const id = idProp ?? auto
  return (
    <div
      data-slot="flow-text-area"
      className={cn("flex flex-col gap-1.5 pt-2", className)}
    >
      <div
        data-invalid={error ? "" : undefined}
        className={cn(fieldFrame, "h-[118px]")}
      >
        <textarea
          id={id}
          required={required}
          placeholder=" "
          maxLength={maxLength}
          value={value}
          onChange={onChange}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${id}-hint ${id}-count`}
          className="peer h-full w-full resize-none rounded-[inherit] bg-transparent p-3 pt-4 text-sm caret-primary outline-none"
          {...props}
        />
        <label
          htmlFor={id}
          className={cn(
            floatingLabel,
            "top-4 peer-focus:-translate-y-6 peer-focus:scale-[0.85] peer-focus:bg-background peer-focus:text-primary peer-not-placeholder-shown:-translate-y-6 peer-not-placeholder-shown:scale-[0.85] peer-not-placeholder-shown:bg-background",
            error && "text-destructive peer-focus:text-destructive"
          )}
        >
          {label}
          {!required && " (optional)"}
        </label>
      </div>
      <div className="flex justify-between gap-3">
        <FieldHint id={`${id}-hint`} error={error}>
          {helperText}
        </FieldHint>
        <span
          id={`${id}-count`}
          className="ms-auto px-3 text-xs text-muted-foreground tabular-nums"
        >
          {value.length} / {maxLength}
        </span>
      </div>
    </div>
  )
}

type FlowOption = {
  id: string
  title: string
  description?: React.ReactNode
  /** Right column: price, duration… */
  metadata?: React.ReactNode
  image?: string
  disabled?: boolean
}

function FlowDropdown({
  className,
  label,
  options,
  helperText,
  error,
  id: idProp,
  required,
  value,
  onValueChange,
  ...props
}: Omit<
  React.ComponentProps<"select">,
  "onChange" | "value" | "defaultValue" | "children"
> & {
  label: string
  options: FlowOption[]
  helperText?: React.ReactNode
  error?: React.ReactNode
  value: string
  onValueChange: (id: string) => void
}) {
  const auto = React.useId()
  const id = idProp ?? auto
  return (
    <div
      data-slot="flow-dropdown"
      className={cn("flex flex-col gap-1.5 pt-2", className)}
    >
      <div
        data-invalid={error ? "" : undefined}
        className={cn(fieldFrame, "h-14 items-center")}
      >
        <select
          id={id}
          required={required}
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || helperText ? `${id}-hint` : undefined}
          className="peer h-full w-full cursor-pointer appearance-none rounded-[inherit] bg-transparent ps-3 pe-11 text-sm outline-none [&>option]:bg-popover"
          {...props}
        >
          <option value="" disabled hidden />
          {options.map((o) => (
            <option key={o.id} value={o.id} disabled={o.disabled}>
              {o.title}
            </option>
          ))}
        </select>
        <label
          htmlFor={id}
          className={cn(
            floatingLabel,
            "top-[18px] peer-focus:text-primary",
            value && floatedLabel,
            error && "text-destructive peer-focus:text-destructive"
          )}
        >
          {label}
          {!required && " (optional)"}
        </label>
        <IcChevronRight
          aria-hidden
          className="pointer-events-none absolute end-3 size-5 rotate-90 text-muted-foreground"
        />
      </div>
      <FieldHint id={`${id}-hint`} error={error}>
        {helperText}
      </FieldHint>
    </div>
  )
}

/** Group heading with the selection limit: "Choose up to 2 options". */
function GroupLabel({
  id,
  label,
  description,
  error,
  min,
  max,
}: {
  id: string
  label: React.ReactNode
  description?: React.ReactNode
  error?: React.ReactNode
  min?: number
  max?: number
}) {
  const plural = (n: number) => `${n} option${n === 1 ? "" : "s"}`
  const limit =
    min && max && min !== max
      ? `Choose between ${min} and ${plural(max)}`
      : min && max
        ? `Choose ${plural(max)}`
        : max
          ? `Choose up to ${plural(max)}`
          : min
            ? `Choose at least ${plural(min)}`
            : null
  return (
    <div className="pb-2">
      <div id={id} className="text-base leading-6">
        {label}
      </div>
      {(description || limit) && (
        <div className="text-sm text-muted-foreground">
          {description ?? limit}
        </div>
      )}
      {error && (
        <div role="alert" className="pt-1 text-sm text-destructive">
          {error}
        </div>
      )}
    </div>
  )
}

function OptionBody({ option }: { option: FlowOption }) {
  return (
    <>
      {option.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={option.image}
          alt=""
          className="size-12 shrink-0 rounded-lg object-cover"
        />
      )}
      <span className="flex min-w-0 flex-1 flex-col text-start">
        <span className="text-base leading-6">{option.title}</span>
        {option.description && (
          <span className="text-sm text-muted-foreground">
            {option.description}
          </span>
        )}
      </span>
      {option.metadata && (
        <span className="shrink-0 text-sm text-muted-foreground">
          {option.metadata}
        </span>
      )}
    </>
  )
}

const optionRow =
  "group/option -mx-2 flex min-h-11 w-[calc(100%+1rem)] cursor-pointer items-center gap-3 rounded-lg px-2 py-3.5 outline-none hover:bg-wa-highlight focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:cursor-default disabled:opacity-[0.38] disabled:hover:bg-transparent"

/** Single choice. */
function FlowRadioButtonsGroup({
  className,
  label,
  description,
  error,
  options,
  ...props
}: Omit<React.ComponentProps<typeof RadioGroupPrimitive.Root>, "children"> & {
  label: React.ReactNode
  description?: React.ReactNode
  error?: React.ReactNode
  options: FlowOption[]
}) {
  const id = React.useId()
  return (
    <div data-slot="flow-radio-buttons-group" className={className}>
      <GroupLabel
        id={id}
        label={label}
        description={description}
        error={error}
      />
      <RadioGroupPrimitive.Root
        aria-labelledby={id}
        className="flex flex-col"
        {...props}
      >
        {options.map((o) => (
          <RadioGroupPrimitive.Item
            key={o.id}
            value={o.id}
            disabled={o.disabled}
            className={optionRow}
          >
            <OptionBody option={o} />
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-wa-outline group-data-[state=checked]/option:border-primary">
              <span className="size-2.5 scale-0 rounded-full bg-primary transition-transform group-data-[state=checked]/option:scale-100" />
            </span>
          </RadioGroupPrimitive.Item>
        ))}
      </RadioGroupPrimitive.Root>
    </div>
  )
}

type MultiProps = {
  label: React.ReactNode
  description?: React.ReactNode
  error?: React.ReactNode
  options: FlowOption[]
  value: string[]
  onValueChange: (value: string[]) => void
  min?: number
  max?: number
}

/** Multiple choice. Once `max` is reached the unchecked rows are disabled. */
function FlowCheckboxGroup({
  className,
  label,
  description,
  error,
  options,
  value,
  onValueChange,
  min,
  max,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & MultiProps) {
  const id = React.useId()
  const full = max != null && value.length >= max
  return (
    <div
      role="group"
      data-slot="flow-checkbox-group"
      aria-labelledby={id}
      className={className}
      {...props}
    >
      <GroupLabel
        id={id}
        label={label}
        description={description}
        error={error}
        min={min}
        max={max}
      />
      {options.map((o) => {
        const checked = value.includes(o.id)
        return (
          <CheckboxPrimitive.Root
            key={o.id}
            checked={checked}
            disabled={o.disabled || (full && !checked)}
            onCheckedChange={(c) =>
              onValueChange(
                c ? [...value, o.id] : value.filter((v) => v !== o.id)
              )
            }
            className={optionRow}
          >
            <OptionBody option={o} />
            <span className="flex size-[18px] shrink-0 items-center justify-center rounded-[4px] border-2 border-wa-outline group-data-[state=checked]/option:border-primary group-data-[state=checked]/option:bg-primary">
              <IcCheck className="size-[18px] shrink-0 text-primary-foreground opacity-0 group-data-[state=checked]/option:opacity-100" />
            </span>
          </CheckboxPrimitive.Root>
        )
      })}
    </div>
  )
}

/** Multiple choice as wrapping chips. */
function FlowChipsSelector({
  className,
  label,
  description,
  error,
  options,
  value,
  onValueChange,
  min,
  max,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & MultiProps) {
  const id = React.useId()
  const full = max != null && value.length >= max
  return (
    <div
      role="group"
      data-slot="flow-chips-selector"
      aria-labelledby={id}
      className={className}
      {...props}
    >
      <GroupLabel
        id={id}
        label={label}
        description={description}
        error={error}
        min={min}
        max={max}
      />
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value.includes(o.id)
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={on}
              disabled={o.disabled || (full && !on)}
              onClick={() =>
                onValueChange(
                  on ? value.filter((v) => v !== o.id) : [...value, o.id]
                )
              }
              className="cursor-pointer rounded-full bg-background px-3.5 py-[7px] text-sm leading-5 ring-1 ring-wa-outline outline-none ring-inset hover:bg-wa-highlight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-default disabled:text-wa-disabled disabled:ring-wa-disabled disabled:hover:bg-background aria-pressed:bg-wa-accent-deemphasized aria-pressed:text-wa-accent-emphasized aria-pressed:ring-2 aria-pressed:ring-primary"
            >
              {o.title}
            </button>
          )
        })}
      </div>
    </div>
  )
}

/** Consent checkbox with an optional "Read more". */
function FlowOptIn({
  className,
  children,
  onReadMore,
  error,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root> & {
  onReadMore?: () => void
  error?: React.ReactNode
}) {
  const auto = React.useId()
  const id = props.id ?? auto
  return (
    <div
      data-slot="flow-opt-in"
      className={cn("flex flex-col gap-1", className)}
    >
      <div className="flex items-start gap-3 text-sm text-muted-foreground">
        <CheckboxPrimitive.Root
          {...props}
          id={id}
          aria-invalid={error ? true : undefined}
          className="mt-px flex size-[18px] shrink-0 cursor-pointer items-center justify-center rounded-[4px] border-2 border-wa-outline outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-[0.38] aria-invalid:border-destructive data-[state=checked]:border-primary data-[state=checked]:bg-primary"
        >
          <CheckboxPrimitive.Indicator>
            <IcCheck className="size-[18px] shrink-0 text-primary-foreground" />
          </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
        <span>
          <label htmlFor={id} className="cursor-pointer">
            {children}
          </label>{" "}
          {onReadMore && (
            <button
              type="button"
              onClick={onReadMore}
              className="cursor-pointer text-wa-link hover:underline"
            >
              Read more
            </button>
          )}
        </span>
      </div>
      {error && (
        <p role="alert" className="ps-8 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

/** Rows that jump to another screen. */
function FlowNavigationList({
  className,
  label,
  items,
  onSelect,
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  label?: React.ReactNode
  items: (FlowOption & { badge?: string; tags?: string[] })[]
  onSelect: (id: string) => void
}) {
  return (
    <div data-slot="flow-navigation-list" className={className} {...props}>
      {label && (
        <div className="pb-1 text-sm text-muted-foreground">{label}</div>
      )}
      <ul className="flex flex-col divide-y divide-border">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              disabled={item.disabled}
              onClick={() => onSelect(item.id)}
              className={cn(optionRow, "gap-4 py-4")}
            >
              {item.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.image}
                  alt=""
                  className="size-12 shrink-0 rounded-lg object-cover"
                />
              )}
              <span className="flex min-w-0 flex-1 flex-col gap-0.5 text-start">
                <span className="flex items-center gap-2">
                  <span className="truncate text-base leading-6">
                    {item.title}
                  </span>
                  {item.badge && (
                    <span className="shrink-0 rounded-[4px] bg-wa-accent-deemphasized px-1.5 py-0.5 text-xs leading-4 text-wa-accent-emphasized">
                      {item.badge}
                    </span>
                  )}
                </span>
                {item.description && (
                  <span className="text-sm text-muted-foreground">
                    {item.description}
                  </span>
                )}
                {item.tags && (
                  <span className="truncate text-xs text-muted-foreground">
                    {item.tags.join(" · ")}
                  </span>
                )}
              </span>
              {item.metadata && (
                <span className="shrink-0 text-sm">{item.metadata}</span>
              )}
              <IcChevronRight
                aria-hidden
                className="size-5 shrink-0 text-muted-foreground rtl:-scale-x-100"
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

type FlowUpload = {
  id: string
  name: string
  /** "1.2 MB" */
  size?: string
  preview?: string
  /** 0-100 while uploading. */
  progress?: number
  error?: string
}

/** Photo or document upload: CTA, rows with progress, retry and remove. */
function FlowMediaPicker({
  className,
  kind = "photo",
  label,
  description,
  error,
  files,
  onPick,
  onRemove,
  onRetry,
  max = 10,
  accept = kind === "photo" ? "image/*" : undefined,
  ...props
}: React.ComponentProps<"div"> & {
  kind?: "photo" | "document"
  label: React.ReactNode
  description?: React.ReactNode
  error?: React.ReactNode
  files: FlowUpload[]
  onPick: (files: File[]) => void
  onRemove: (id: string) => void
  onRetry?: (id: string) => void
  max?: number
  accept?: string
}) {
  const input = React.useRef<HTMLInputElement>(null)
  const id = React.useId()
  const left = max - files.length
  return (
    <div
      role="group"
      data-slot="flow-media-picker"
      aria-labelledby={id}
      className={cn("flex flex-col gap-2", className)}
      {...props}
    >
      <div>
        <div id={id} className="text-base leading-6">
          {label}
        </div>
        {description && (
          <div className="text-sm text-muted-foreground">{description}</div>
        )}
      </div>
      {files.map((f) => {
        const uploading = f.progress != null && f.progress < 100 && !f.error
        return (
          <div
            key={f.id}
            className="flex items-center gap-4 rounded-lg p-3 ring-1 ring-input ring-inset"
          >
            <span className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-wa-surface-emphasized text-muted-foreground">
              {f.preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={f.preview}
                  alt=""
                  className="size-full object-cover"
                />
              ) : (
                <IcDescription className="size-6" />
              )}
              {uploading && (
                <span className="absolute inset-0 flex items-center justify-center bg-black/40">
                  <Spinner
                    size={28}
                    progress={f.progress}
                    aria-label={`Uploading ${f.name}`}
                    className="text-white"
                  />
                </span>
              )}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-base leading-6">
                {f.name}
              </span>
              <span
                className={cn(
                  "block truncate text-sm",
                  f.error ? "text-destructive" : "text-muted-foreground"
                )}
              >
                {f.error ?? (uploading ? "Uploading…" : f.size)}
              </span>
            </span>
            {f.error && onRetry && (
              <Button
                size="icon-sm"
                variant="ghost"
                aria-label={`Try uploading ${f.name} again`}
                onClick={() => onRetry(f.id)}
              >
                <IcRefresh />
              </Button>
            )}
            <Button
              size="icon-sm"
              variant="ghost"
              aria-label={`Remove ${f.name}`}
              onClick={() => onRemove(f.id)}
            >
              <IcClose />
            </Button>
          </div>
        )
      })}
      <Button
        variant="outline"
        disabled={left <= 0}
        onClick={() => input.current?.click()}
        type="button"
        className="w-full"
      >
        {kind === "photo" ? <IcPhotoCamera /> : <IcUpload />}
        {kind === "photo" ? "Upload photo" : "Upload document"}
      </Button>
      <input
        ref={input}
        type="file"
        hidden
        accept={accept}
        multiple={left > 1}
        onChange={(e) => {
          onPick(Array.from(e.target.files ?? []).slice(0, left))
          e.target.value = ""
        }}
      />
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

/** Loading and error states that take over a screen. */
function FlowState({
  className,
  loading = false,
  title = "Something went wrong.",
  description,
  onRetry,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  loading?: boolean
  title?: React.ReactNode
  description?: React.ReactNode
  onRetry?: () => void
}) {
  return (
    <div
      role={loading ? "status" : "alert"}
      data-slot="flow-state"
      className={cn(
        "flex flex-1 flex-col items-center justify-center gap-2 p-8 text-center",
        className
      )}
      {...props}
    >
      {loading ? (
        <Spinner size={40} />
      ) : (
        <>
          <IcError aria-hidden className="mb-2 size-10 text-destructive" />
          <div className="text-base font-medium">{title}</div>
          {description && (
            <div className="text-sm text-muted-foreground">{description}</div>
          )}
          {onRetry && (
            <Button variant="outline" onClick={onRetry} className="mt-4">
              Try again
            </Button>
          )}
        </>
      )}
    </div>
  )
}

/**
 * The answer in the chat: one tinted
 * 75px card with the time inside it. It carries no quote of the flow message.
 * Put it directly in a 336px bubble.
 */
function FlowResponseMessage({
  className,
  title,
  subtitle = "Response sent",
  time,
  status,
  ...props
}: Omit<React.ComponentProps<"button">, "title" | "children"> & {
  title: React.ReactNode
  subtitle?: React.ReactNode
  time?: React.ReactNode
  status?: MessageStatusValue
}) {
  return (
    <div className="p-[5px] pb-[7px]">
      <button
        type="button"
        data-slot="flow-response-message"
        className={cn(
          "relative flex h-[75px] w-full cursor-pointer items-center gap-3 rounded-[7.5px] bg-wa-bubble-overlay p-2 text-start outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
          className
        )}
        {...props}
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-wa-bubble-system text-primary">
          <IcDescription className="size-6" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-base leading-6">{title}</span>
          <span
            className={cn(
              "truncate text-sm leading-5 text-wa-bubble-meta",
              time != null && "pe-20"
            )}
          >
            {subtitle}
          </span>
        </span>
        {time != null && (
          <MessageMeta
            className="absolute end-1.5 bottom-1.5"
            time={time}
            status={status}
          />
        )}
      </button>
    </div>
  )
}

/** Read-only list of submitted answers ("Your response"). */
function FlowResponseView({
  className,
  answers,
  ...props
}: React.ComponentProps<"dl"> & {
  answers: { label: string; value: React.ReactNode }[]
}) {
  return (
    <dl
      data-slot="flow-response-view"
      className={cn("flex flex-col divide-y divide-border", className)}
      {...props}
    >
      {answers.map((a, i) => (
        <div key={`${a.label}-${i}`} className="py-3">
          <dt className="text-sm text-muted-foreground">{a.label}</dt>
          <dd className="text-base leading-6 wrap-anywhere">{a.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export {
  FlowDrawer,
  FlowNavbar,
  FlowProgress,
  FlowScreen,
  FlowFooter,
  FlowText,
  FlowImage,
  FlowTextInput,
  FlowTextArea,
  FlowDropdown,
  FlowRadioButtonsGroup,
  FlowCheckboxGroup,
  FlowChipsSelector,
  FlowOptIn,
  FlowNavigationList,
  FlowMediaPicker,
  FlowState,
  FlowResponseMessage,
  FlowResponseView,
  type FlowOption,
  type FlowUpload,
}
