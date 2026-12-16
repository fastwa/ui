"use client"

import * as React from "react"
import { IcArrowBack } from "@/registry/fastwa/icons/ic-arrow-back"
import { IcDevices } from "@/registry/fastwa/icons/ic-devices"
import { IcLock } from "@/registry/fastwa/icons/ic-lock"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/fastwa/ui/button"
import { ContactPhoneNumberFields } from "@/registry/fastwa/ui/contact-picker"
import { Progress } from "@/registry/fastwa/ui/progress"

function ScreenFrame({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="app-screen"
      className={cn(
        "flex h-full min-h-[360px] flex-col items-center justify-center gap-5 bg-wa-wash p-10 text-center",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function EncryptedFooter() {
  return (
    <p className="mt-auto flex items-center gap-1.5 pt-6 text-xs text-muted-foreground">
      <IcLock className="size-3" /> Your personal messages are end-to-end
      encrypted
    </p>
  )
}

/**
 * Startup screen while history syncs: progress bar
 * with "Loading your chats" → "Organizing messages".
 */
function LoadingScreen({
  className,
  progress,
  stage = "downloading",
  ...props
}: React.ComponentProps<"div"> & {
  /** 0..100 */
  progress: number
  stage?: "downloading" | "organizing"
}) {
  return (
    <ScreenFrame
      data-slot="loading-screen"
      role="status"
      aria-busy
      className={className}
      {...props}
    >
      <IcDevices className="size-16 text-muted-foreground" />
      <div className="flex w-full max-w-[320px] flex-col gap-3">
        <span className="text-lg">
          {stage === "organizing"
            ? "Organizing messages"
            : `Loading your chats [${Math.round(progress)}%]`}
        </span>
        <Progress value={progress} aria-label="Loading progress" />
        <span className="text-sm text-muted-foreground">
          Don&apos;t close this window. Your messages are downloading.
        </span>
      </div>
      <EncryptedFooter />
    </ScreenFrame>
  )
}

/** Shown while logging out. */
function LogoutLoadingScreen({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <ScreenFrame
      data-slot="logout-loading-screen"
      role="status"
      aria-busy
      className={className}
      {...props}
    >
      <span className="size-10 animate-spin rounded-full border-[3px] border-primary/25 border-t-primary" />
      <span className="text-lg">Logging out</span>
      <span className="text-sm text-muted-foreground">
        Don&apos;t close this window
      </span>
    </ScreenFrame>
  )
}

/** Another tab took the session. */
function InactiveTabConflict({
  className,
  onUseHere,
  onClose,
  ...props
}: React.ComponentProps<"div"> & {
  onUseHere?: () => void
  onClose?: () => void
}) {
  return (
    <ScreenFrame
      data-slot="inactive-tab-conflict"
      role="alertdialog"
      aria-label="WhatsApp is open in another window"
      className={className}
      {...props}
    >
      <IcDevices className="size-16 text-muted-foreground" />
      <p className="max-w-[440px] text-base">
        WhatsApp is open in another window. Click &quot;Use here&quot; to use
        WhatsApp in this window.
      </p>
      <div className="flex gap-2">
        {onClose && (
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        )}
        <Button onClick={onUseHere}>Use here</Button>
      </div>
    </ScreenFrame>
  )
}

/**
 * Register a new account from the web.
 */
function SmsRegistration({
  className,
  country,
  onCountryChange,
  phone,
  onPhoneChange,
  sent,
  onSentChange,
  onSubmit,
  onLinkDevice,
  onHelp,
  ...props
}: Omit<React.ComponentProps<"div">, "onSubmit"> & {
  country: string
  onCountryChange: (code: string) => void
  phone: string
  onPhoneChange: (phone: string) => void
  /** The SMS is on its way: shows the second screen. */
  sent: boolean
  onSentChange: (sent: boolean) => void
  onSubmit?: (phone: string) => void
  onLinkDevice?: () => void
  onHelp?: () => void
}) {
  return (
    <div
      data-slot="sms-registration"
      className={cn(
        "flex w-full max-w-[460px] flex-col gap-5 rounded-3xl bg-background p-8",
        className
      )}
      {...props}
    >
      {sent ? (
        <>
          <button
            type="button"
            aria-label="Wrong number?"
            onClick={() => onSentChange(false)}
            className="flex w-fit cursor-pointer items-center gap-2 text-sm text-wa-action-emphasized hover:underline"
          >
            <IcArrowBack className="size-4" /> Wrong number?
          </button>
          <IcDevices className="size-14 self-center text-primary" />
          <h2 className="text-center text-2xl">Register on your phone</h2>
          <p className="text-center text-sm text-muted-foreground">
            We sent an SMS to {phone}. Open it on your phone to download
            WhatsApp and{" "}
            <span className="font-medium text-foreground">register</span> your
            account, then come back to link this device.
          </p>
          <Button onClick={onLinkDevice}>Link device</Button>
          <p className="text-center text-sm text-muted-foreground">
            Need help?{" "}
            <button
              type="button"
              onClick={onHelp}
              className="cursor-pointer text-wa-action-emphasized hover:underline"
            >
              Contact WhatsApp
            </button>
          </p>
        </>
      ) : (
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault()
            if (!phone.trim()) return
            onSentChange(true)
            onSubmit?.(phone)
          }}
        >
          <h2 className="text-2xl">Enter your phone number</h2>
          <p className="text-sm text-muted-foreground">
            We&apos;ll send an SMS to your phone, where you can download
            WhatsApp and register your account.
          </p>
          <ContactPhoneNumberFields
            country={country}
            onCountryChange={onCountryChange}
            value={phone}
            onValueChange={onPhoneChange}
          />
          <Button type="submit" disabled={!phone.trim()}>
            Next
          </Button>
        </form>
      )}
    </div>
  )
}

/** Blocks usage until the new terms are reviewed. */
function TermsUpdateNotice({
  className,
  onReview,
  onLater,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  onReview?: () => void
  onLater?: () => void
}) {
  return (
    <div
      data-slot="terms-update"
      role="alertdialog"
      aria-label="WhatsApp's terms and privacy policy update"
      className={cn(
        "flex max-w-[420px] flex-col gap-4 rounded-3xl bg-background p-6",
        className
      )}
      {...props}
    >
      <h2 className="text-xl">
        WhatsApp&apos;s terms and privacy policy update
      </h2>
      <div className="text-sm text-muted-foreground">{children}</div>
      <div className="flex justify-end gap-2">
        {onLater && (
          <Button variant="ghost" onClick={onLater}>
            Not now
          </Button>
        )}
        <Button onClick={onReview}>Review</Button>
      </div>
    </div>
  )
}

export {
  InactiveTabConflict,
  LoadingScreen,
  LogoutLoadingScreen,
  SmsRegistration,
  TermsUpdateNotice,
}
