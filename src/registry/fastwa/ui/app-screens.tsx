"use client"

import * as React from "react"
import { IcLock } from "@/registry/fastwa/icons/ic-lock"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/fastwa/ui/button"
import { ContactPhoneNumberFields } from "@/registry/fastwa/ui/contact-picker"
import { Progress } from "@/registry/fastwa/ui/progress"

function ScreenFrame({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative flex h-full min-h-[360px] w-full flex-col items-center justify-center overflow-hidden bg-wa-wash p-10 text-center select-none dark:bg-[#0a0a0a]",
        className
      )}
      {...props}
    />
  )
}

const fastwaLogo = (
  <svg viewBox="0 100 384 175" fill="currentColor" aria-hidden>
    <path d="M 36.1 106.9 C 86.7 106.9 107.6 108.2 163.3 192.6 C 163.3 192.6 193.3 233.4 229.8 231.3 C 229.8 231.3 254.8 236.8 277 184.3 C 299.3 131.8 317.5 102.7 374.2 110.3 C 374.2 110.3 347.9 133.8 344.2 143.8 C 340.5 153.9 280.2 228.5 247.2 233.7 C 252.1 235.1 258.8 236.8 270.3 234.7 C 270.3 234.7 282.1 235.4 284 241.3 C 272.3 240.3 233.8 252 225.7 258.2 C 217.7 264.5 189.9 281.1 167.6 264.2 C 172.4 263.4 199.1 258.4 211.4 246.2 C 190.6 246.5 156.2 239.6 130.6 215 C 104.9 190.5 42.8 116.5 9.7 111 L 36.1 106.9" />
  </svg>
)

/** Faint logo over the loading text. `shimmer` runs a light across it. */
function FaintLogo({
  shimmer = false,
  children,
}: {
  shimmer?: boolean
  children: React.ReactNode
}) {
  return (
    <span
      className={cn(
        "relative -mt-10 flex w-[250px] justify-center overflow-hidden text-black/10 dark:text-white/20 [&>svg]:h-[52px] [&>svg]:w-auto",
        shimmer &&
          "after:absolute after:inset-y-0 after:start-[calc(50%-180px)] after:w-[216px] after:animate-[wa-logo-shimmer_1.5s_linear_.6s_infinite] after:bg-[linear-gradient(to_right,rgb(247_245_243/.5)_33%,transparent_44%_56%,rgb(247_245_243/.5)_67%)] dark:after:bg-[linear-gradient(to_right,rgb(10_10_10/.5)_33%,transparent_44%_56%,rgb(10_10_10/.5)_67%)]"
      )}
    >
      {children}
    </span>
  )
}

const LOADING_TEXT = {
  connecting: () => "Connecting...",
  downloading: (progress: number) =>
    `Downloading messages • ${Math.round(progress)}%`,
  organizing: () => "Organizing your messages",
}

/**
 * Startup screen. `starting` is the splash, with the logo alone. The next
 * stages show a faint logo, what is happening and the progress of the history sync.
 */
function LoadingScreen({
  logo = fastwaLogo,
  progress = 0,
  stage = "downloading",
  onLogout,
  ...props
}: React.ComponentProps<"div"> & {
  /** An svg that uses `currentColor`. Height and color come from here. */
  logo?: React.ReactNode
  stage?: "starting" | "connecting" | "downloading" | "organizing"
  /** 0..100 */
  progress?: number
  onLogout?: () => void
}) {
  if (stage === "starting")
    return (
      <ScreenFrame
        data-slot="loading-screen"
        data-stage={stage}
        role="status"
        aria-busy
        aria-label="Loading"
        {...props}
        className={cn("bg-background dark:bg-background", props.className)}
      >
        <span className="flex animate-[wa-logo-breathe_2.4s_ease-in-out_infinite] text-primary motion-reduce:animate-none [&>svg]:h-[66px] [&>svg]:w-auto">
          {logo}
        </span>
      </ScreenFrame>
    )
  return (
    <ScreenFrame
      data-slot="loading-screen"
      data-stage={stage}
      role="status"
      aria-busy
      {...props}
    >
      <FaintLogo shimmer={stage === "organizing"}>{logo}</FaintLogo>
      <span className="mt-5 text-lg">{LOADING_TEXT[stage](progress)}</span>
      <Progress
        value={progress}
        aria-label="Loading progress"
        className="mt-7 w-[200px]"
      />
      <span className="mt-8 flex items-center gap-1 text-sm text-muted-foreground">
        <IcLock className="size-[17px]" /> End-to-end encrypted
      </span>
      {stage === "downloading" && (
        <span className="mt-6 text-sm text-muted-foreground">
          Don&apos;t close this window. Your messages are downloading.
        </span>
      )}
      {onLogout && (
        <Button variant="outline" className="mt-6" onClick={onLogout}>
          Log out
        </Button>
      )}
    </ScreenFrame>
  )
}

/** Shown while logging out. Without `progress` the bar keeps moving. */
function LogoutLoadingScreen({
  logo = fastwaLogo,
  progress,
  ...props
}: React.ComponentProps<"div"> & {
  /** An svg that uses `currentColor`. */
  logo?: React.ReactNode
  /** 0..100 */
  progress?: number
}) {
  return (
    <ScreenFrame
      data-slot="logout-loading-screen"
      role="status"
      aria-busy
      {...props}
    >
      <FaintLogo>{logo}</FaintLogo>
      <span className="mt-5 text-lg">Logging out</span>
      <Progress
        value={progress}
        aria-label="Logging out"
        className="mt-7 w-[200px]"
      />
      <span className="mt-8 text-sm leading-[19px] text-muted-foreground">
        Don&apos;t close this window.
      </span>
    </ScreenFrame>
  )
}

/** Another tab took the session: a dialog over an empty window. */
function InactiveTabConflict({
  takingOver = false,
  onUseHere,
  onClose,
  ...props
}: React.ComponentProps<"div"> & {
  /** "Use here" was pressed and the session is moving to this window. */
  takingOver?: boolean
  onUseHere?: () => void
  onClose?: () => void
}) {
  return (
    <ScreenFrame data-slot="inactive-tab-conflict" {...props}>
      <div
        role="alertdialog"
        aria-label="WhatsApp is open in another window"
        className="flex w-full max-w-[400px] flex-col gap-6 rounded-[28px] bg-popover p-6 text-start text-popover-foreground ring-1 ring-input ring-inset"
      >
        <p className="text-base">
          WhatsApp is open in another window. Click “Use here” to use WhatsApp
          in this window.
        </p>
        <div className="flex justify-end gap-2">
          {onClose && (
            <Button variant="borderless" onClick={onClose}>
              Close
            </Button>
          )}
          <Button
            aria-disabled={takingOver || undefined}
            onClick={takingOver ? undefined : onUseHere}
          >
            {takingOver ? "Connecting..." : "Use here"}
          </Button>
        </div>
      </div>
    </ScreenFrame>
  )
}

const LINK =
  "cursor-pointer text-sm font-medium text-wa-action-emphasized hover:underline"

/**
 * Register a new account from the web: the phone number, then what to do with
 * the SMS that WhatsApp sent to it.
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
  onResend,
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
  /** Shows "Resend SMS" in the second screen. */
  onResend?: () => void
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
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl">Use your phone to register an account</h2>
            <p className="text-sm text-muted-foreground">
              SMS sent to {phone}.{" "}
              <button
                type="button"
                onClick={() => onSentChange(false)}
                className={LINK}
              >
                Wrong number?
              </button>
            </p>
          </div>
          <ol className="flex flex-col">
            {[
              <>
                Check that you got an <b>SMS</b> from WhatsApp on your phone.
                {onResend && (
                  <>
                    {" "}
                    Didn&apos;t get it?{" "}
                    <button type="button" onClick={onResend} className={LINK}>
                      Resend SMS
                    </button>
                  </>
                )}
              </>,
              <>
                <b>Tap</b> the link in the message to open or download WhatsApp,
                then follow the steps to <b>register</b> your account.
              </>,
              <>
                Then you can <b>link</b> this device to your WhatsApp account.
              </>,
            ].map((step, i) => (
              <li
                key={i}
                className="relative flex gap-3 pb-5 text-base leading-6 not-last:before:absolute not-last:before:start-3 not-last:before:top-6 not-last:before:bottom-0 not-last:before:w-px not-last:before:bg-border last:pb-0 [&_b]:font-medium"
              >
                <span
                  aria-hidden
                  className="flex size-6 shrink-0 items-center justify-center rounded-full border text-sm"
                >
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <div className="flex flex-col items-start gap-4">
            <Button className="min-w-[170px]" onClick={onLinkDevice}>
              Link device
            </Button>
            <button type="button" onClick={onHelp} className={LINK}>
              Need help?
            </button>
          </div>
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
