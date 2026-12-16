"use client"

import * as React from "react"
import { Slot } from "radix-ui"
import { WifiOff } from "lucide-react"
import {
  IcArrowForward,
  IcChevronRight,
  IcInfo,
  IcLock,
  IcRefresh,
} from "@/registry/fastwa/lib/icons"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/fastwa/ui/button"
import { Checkbox } from "@/registry/fastwa/ui/checkbox"
import { Spinner } from "@/registry/fastwa/ui/spinner"

/**
 * Sign-in screens. The web client keeps
 * them on a fixed light palette in both themes, so colours here are literals.
 */
function LinkDeviceScreen({
  className,
  logo,
  children,
  footer = (
    <>
      <IcLock aria-hidden className="size-3.5" /> Your personal messages are
      end-to-end encrypted
    </>
  ),
  ...props
}: React.ComponentProps<"div"> & {
  logo?: React.ReactNode
  footer?: React.ReactNode
}) {
  return (
    <div
      data-slot="link-device-screen"
      className={cn(
        "flex min-h-dvh w-full flex-col items-center bg-[#fcf5eb] px-4 py-3.5 text-[#1d1f1f] [color-scheme:light] sm:px-10",
        className
      )}
      {...props}
    >
      <div className="flex h-20 w-full shrink-0 items-center text-[22px] font-medium text-[#25d366]">
        {logo}
      </div>
      <div className="flex flex-1 flex-col items-center justify-center">
        {children}
      </div>
      <div className="flex h-20 shrink-0 items-center gap-1.5 text-center text-sm text-black/60">
        {footer}
      </div>
    </div>
  )
}

function LinkDeviceCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="link-device-card"
      className={cn(
        "flex w-full max-w-[774px] flex-col gap-6 rounded-[25px] border border-black bg-white p-8 md:p-12",
        className
      )}
      {...props}
    />
  )
}

function LinkDeviceTitle({ className, ...props }: React.ComponentProps<"h1">) {
  return (
    <h1
      data-slot="link-device-title"
      className={cn("text-2xl leading-8 font-normal text-black", className)}
      {...props}
    />
  )
}

/** Numbered steps: 24px outlined counters joined by a hairline. */
function LinkDeviceInstructions({
  className,
  steps,
  ...props
}: Omit<React.ComponentProps<"ol">, "children"> & {
  steps: React.ReactNode[]
}) {
  return (
    <ol
      data-slot="link-device-instructions"
      className={cn("flex flex-col", className)}
      {...props}
    >
      {steps.map((step, i) => (
        <li
          key={i}
          className="relative flex gap-3 pb-5 text-base leading-6 last:pb-0 not-last:before:absolute not-last:before:start-3 not-last:before:top-6 not-last:before:bottom-0 not-last:before:w-px not-last:before:bg-black"
        >
          <span
            aria-hidden
            className="relative flex size-6 shrink-0 items-center justify-center rounded-full border border-black bg-white text-sm"
          >
            {i + 1}
          </span>
          <span className="min-w-0">{step}</span>
        </li>
      ))}
    </ol>
  )
}

/** QR slot: loading, expired (click to reload) and offline states. */
function LinkDeviceQrcode({
  className,
  state = "ready",
  onReload,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  state?: "ready" | "loading" | "expired" | "offline"
  onReload?: () => void
}) {
  return (
    <div
      data-slot="link-device-qrcode"
      className={cn(
        "relative flex size-[228px] shrink-0 items-center justify-center [&>svg]:size-full",
        className
      )}
      {...props}
    >
      {state === "loading" ? (
        <div className="flex size-full items-center justify-center rounded-[10px] bg-[#f4f4f4]">
          <Spinner
            size={40}
            aria-label="Loading QR code"
            className="text-[#1daa61]"
          />
        </div>
      ) : (
        <>
          {children}
          {state === "expired" && (
            <button
              type="button"
              onClick={onReload}
              className="absolute inset-0 m-auto flex size-[200px] cursor-pointer flex-col items-center justify-center gap-2.5 rounded-[15px] bg-[#0a0a0a] px-[30px] text-sm font-medium text-[#fafafa] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1daa61]"
            >
              <IcRefresh aria-hidden className="size-8" />
              Select to reload QR code
            </button>
          )}
          {state === "offline" && (
            <div
              role="status"
              className="absolute inset-0 m-auto flex size-[200px] flex-col items-center justify-center gap-2.5 rounded-[15px] bg-[#0a0a0a] px-[30px] text-center text-sm text-[#fafafa]"
            >
              <WifiOff aria-hidden className="size-8" />
              No internet connection.
            </div>
          )}
        </>
      )}
    </div>
  )
}

function LinkDeviceAutoLogoutToggle({
  className,
  ...props
}: React.ComponentProps<typeof Checkbox>) {
  const id = React.useId()
  return (
    <div className={cn("flex items-center gap-2 text-sm", className)}>
      <Checkbox
        id={id}
        defaultChecked
        className="border-[#959393] data-[state=checked]:border-[#1daa61] data-[state=checked]:bg-[#1daa61] data-[state=checked]:text-white"
        {...props}
      />
      <label htmlFor={id} className="cursor-pointer">
        Stay logged in on this browser
      </label>
      <span title="When selected, your account stays logged in even after you close the browser.">
        <IcInfo aria-hidden className="size-4" />
      </span>
    </div>
  )
}

/** "Log in with phone number ›" and the other text links of the screen. */
function LinkDeviceLink({
  className,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      {...(!asChild && { type: "button" as const })}
      data-slot="link-device-link"
      className={cn(
        "inline-flex cursor-pointer items-center gap-0.5 rounded-sm text-sm font-medium underline decoration-[#25d366] decoration-2 underline-offset-4 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1daa61]",
        className
      )}
      {...props}
    >
      <Slot.Slottable>{children}</Slot.Slottable>
      <IcChevronRight aria-hidden className="size-4 rtl:-scale-x-100" />
    </Comp>
  )
}

type Country = { code: string; name: string; dial: string; flag?: string }

type LinkDevicePhoneContextValue = {
  id: string
  countries: Country[]
  country?: Country
  code: string
  onCountryChange: (code: string) => void
  number: string
  onNumberChange: (number: string) => void
  error?: React.ReactNode
}

const LinkDevicePhoneContext =
  React.createContext<LinkDevicePhoneContextValue | null>(null)

function useLinkDevicePhone() {
  const context = React.useContext(LinkDevicePhoneContext)
  if (!context)
    throw new Error(
      "LinkDevice phone fields must be used in a <LinkDevicePhoneNumberEntryScreen>"
    )
  return context
}

const linkDeviceField =
  "h-12 w-full rounded-xl border border-[#959393] bg-white px-4 text-base text-[#0a0a0a] outline-none focus:border-2 focus:border-[#1daa61] focus:px-[15px]"

/**
 * Country select + national number, with the client's validation copy.
 *
 * Pass `LinkDeviceCountrySelect`, `LinkDevicePhoneInput`,
 * `LinkDevicePhoneError` and a submit button as children to arrange it yourself.
 */
function LinkDevicePhoneNumberEntryScreen({
  className,
  countries,
  country: code,
  onCountryChange,
  number,
  onNumberChange,
  onSubmit,
  onInvalidNumber,
  error,
  loading = false,
  validate = (digits) => digits.length >= 6 && digits.length <= 15,
  children,
  ...props
}: Omit<React.ComponentProps<"form">, "onSubmit"> & {
  countries: Country[]
  /** Code of the selected country. */
  country: string
  onCountryChange: (code: string) => void
  number: string
  onNumberChange: (number: string) => void
  onSubmit: (phone: { country: Country; number: string; e164: string }) => void
  /** Submitted, but `validate` refused it: show an `error`. */
  onInvalidNumber?: () => void
  /** "A valid phone number is required." or a server side problem. */
  error?: React.ReactNode
  loading?: boolean
  validate?: (digits: string, country: Country) => boolean
}) {
  const country = countries.find((c) => c.code === code) ?? countries[0]
  const id = React.useId()
  return (
    <LinkDevicePhoneContext
      value={{
        id,
        countries,
        country,
        code,
        onCountryChange,
        number,
        onNumberChange,
        error,
      }}
    >
      <form
        noValidate
        data-slot="link-device-phone-number-entry-screen"
        className={cn("flex w-full max-w-80 flex-col gap-4", className)}
        onSubmit={(e) => {
          e.preventDefault()
          const digits = number.replace(/\D/g, "")
          if (!country || !validate(digits, country)) return onInvalidNumber?.()
          onSubmit({
            country,
            number: digits,
            e164: `+${country.dial}${digits}`,
          })
        }}
        {...props}
      >
        {children ?? (
          <>
            <LinkDeviceCountrySelect />
            <LinkDevicePhoneInput />
            <LinkDevicePhoneError />
            <Button
              type="submit"
              loading={loading}
              className="self-center bg-[#1daa61] text-white disabled:bg-black/5 disabled:text-[#bdbdbd]"
            >
              Next
            </Button>
          </>
        )}
      </form>
    </LinkDevicePhoneContext>
  )
}

function LinkDeviceCountrySelect({
  className,
  onChange,
  ...props
}: Omit<
  React.ComponentProps<"select">,
  "value" | "defaultValue" | "children"
>) {
  const { countries, code, onCountryChange } = useLinkDevicePhone()
  return (
    <select
      data-slot="link-device-country-select"
      aria-label="Country"
      className={cn(linkDeviceField, "cursor-pointer", className)}
      {...props}
      value={code}
      onChange={(e) => {
        onChange?.(e)
        onCountryChange(e.target.value)
      }}
    >
      {countries.map((c) => (
        <option key={c.code} value={c.code}>
          {c.flag ? `${c.flag} ` : ""}
          {c.name} (+{c.dial})
        </option>
      ))}
    </select>
  )
}

/** National number after the dial code of the country. */
function LinkDevicePhoneInput({
  className,
  style,
  onChange,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue">) {
  const { id, country, number, onNumberChange, error } = useLinkDevicePhone()
  return (
    <div className="relative">
      <span
        aria-hidden
        className="absolute inset-y-0 start-4 flex items-center text-base text-black/60"
      >
        +{country?.dial}
      </span>
      <input
        data-slot="link-device-phone-input"
        type="tel"
        autoComplete="tel-national"
        aria-label="Phone number"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? id : undefined}
        className={cn(linkDeviceField, error && "border-[#ea0038]", className)}
        style={{
          paddingInlineStart: `${2.2 + (country?.dial.length ?? 1) * 0.6}rem`,
          ...style,
        }}
        {...props}
        value={number}
        onChange={(e) => {
          onChange?.(e)
          onNumberChange(e.target.value.replace(/[^\d\s()-]/g, ""))
        }}
      />
    </div>
  )
}

/** Shows the form's `error`. */
function LinkDevicePhoneError({
  className,
  ...props
}: Omit<React.ComponentProps<"p">, "children" | "id">) {
  const { id, error } = useLinkDevicePhone()
  if (!error) return null
  return (
    <p
      data-slot="link-device-phone-error"
      id={id}
      role="alert"
      className={cn(
        "rounded-lg bg-[#fde8eb] px-4 py-3 text-sm text-[#b80531]",
        className
      )}
      {...props}
    >
      {error}
    </p>
  )
}

/** Eight 42px cells in two groups: "ABCD-EFGH". */
function LinkDevicePhoneNumberCodeCells({
  className,
  code,
  expired = false,
  onRenew,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  code: string
  expired?: boolean
  onRenew?: () => void
}) {
  const chars = code
    .replace(/[^a-z0-9]/gi, "")
    .toUpperCase()
    .split("")
  const cell = (c: string, i: number) => (
    <span
      key={i}
      className="mx-0.5 flex h-[54px] w-[34px] items-center justify-center rounded-lg border border-[#959393] bg-white text-[22px] font-medium text-[#0a0a0a] slashed-zero sm:mx-1 sm:w-[42px]"
    >
      {c}
    </span>
  )
  return (
    <div
      data-slot="link-device-phone-number-code-cells"
      className={cn(
        "relative inline-flex items-center justify-center",
        className
      )}
      {...props}
    >
      <div
        role="img"
        aria-label={expired ? "Code expired" : `Code: ${chars.join(" ")}`}
        className={cn(
          "flex items-center justify-center",
          expired && "opacity-10"
        )}
      >
        {chars.slice(0, 4).map(cell)}
        <span
          aria-hidden
          className="p-[3px] text-[32px] leading-none font-medium text-[#0a0a0a]"
        >
          -
        </span>
        {chars.slice(4).map((c, i) => cell(c, i + 4))}
      </div>
      {expired && (
        <button
          type="button"
          onClick={onRenew}
          className="absolute flex h-[60px] w-[300px] max-w-full cursor-pointer items-center justify-center gap-2.5 rounded-[15px] bg-[#0a0a0a] text-[#fafafa] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1daa61]"
        >
          <IcRefresh aria-hidden className="size-6" />
          <span className="flex flex-col text-start leading-tight">
            <span>Code expired</span>
            <span className="text-sm font-light">Click to get a new code</span>
          </span>
        </button>
      )}
    </div>
  )
}

/** "Confirm on your phone": compare the code on both devices, then wait. */
function CodeMatching({
  className,
  code,
  waiting = false,
  onConfirm,
  ...props
}: React.ComponentProps<"div"> & {
  code: string
  waiting?: boolean
  onConfirm: () => void
}) {
  return (
    <div
      data-slot="code-matching"
      className={cn("flex flex-col items-start gap-5", className)}
      {...props}
    >
      <LinkDeviceTitle>Confirm on your phone to link device</LinkDeviceTitle>
      <p className="text-sm leading-5 text-black">
        To link your device to your phone number, check that the codes on both
        devices match.
      </p>
      <div
        role="status"
        aria-label={`Verification code: ${code.split("").join(" ")}`}
        className="w-full rounded-xl bg-[#f4f4f4] py-3"
      >
        <div
          aria-hidden
          className="flex items-center justify-center gap-1.5 text-[28px] font-medium text-[#0a0a0a] slashed-zero"
        >
          {code.split("").map((c, i) => (
            <span key={i} className="min-w-6 text-center">
              {c}
            </span>
          ))}
        </div>
      </div>
      <p className="text-[13px] leading-[18px] text-[#667781]">
        Only continue if the codes match. This helps keep your chats private.
      </p>
      <Button
        disabled={waiting}
        onClick={onConfirm}
        className="mt-2.5 bg-[#1daa61] text-white disabled:bg-black/5 disabled:text-black/60"
      >
        {waiting ? (
          <Spinner size={16} aria-hidden className="text-[#111b21]/40" />
        ) : (
          <IcArrowForward className="rtl:-scale-x-100" />
        )}
        {waiting ? "Waiting for phone" : "Confirm"}
      </Button>
    </div>
  )
}

export {
  LinkDeviceScreen,
  LinkDeviceCard,
  LinkDeviceTitle,
  LinkDeviceInstructions,
  LinkDeviceQrcode,
  LinkDeviceLink,
  LinkDeviceAutoLogoutToggle,
  LinkDevicePhoneNumberEntryScreen,
  LinkDevicePhoneNumberCodeCells,
  CodeMatching,
  type Country,
  useLinkDevicePhone,
  LinkDeviceCountrySelect,
  LinkDevicePhoneInput,
  LinkDevicePhoneError,
}
