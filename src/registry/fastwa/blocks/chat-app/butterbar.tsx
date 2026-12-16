"use client"

import * as React from "react"
import { WifiOff } from "lucide-react"
import { IcBlock } from "@/registry/fastwa/icons/ic-block"
import { IcDevices } from "@/registry/fastwa/icons/ic-devices"
import { IcDownload } from "@/registry/fastwa/icons/ic-download"
import { IcLanguage } from "@/registry/fastwa/icons/ic-language"
import { IcLogout } from "@/registry/fastwa/icons/ic-logout"
import { IcPersonAdd } from "@/registry/fastwa/icons/ic-person-add"
import { IcPrivacyTip } from "@/registry/fastwa/icons/ic-privacy-tip"
import { IcRefresh } from "@/registry/fastwa/icons/ic-refresh"
import { IcShieldVerified } from "@/registry/fastwa/icons/ic-shield-verified"
import { IcStore } from "@/registry/fastwa/icons/ic-store"
import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertTitle,
} from "@/registry/fastwa/ui/alert"
import { Spinner } from "@/registry/fastwa/ui/spinner"

export type ButterKind =
  | "offline"
  | "phone"
  | "resume"
  | "loading"
  | "syncing"
  | "update"
  | "locale"
  | "brigading"
  | "backgroundSync"
  | "logout"
  | "managed"
  | "takeover"
  | "restricted"
  | "contactsNux"

export const BUTTER_DEMOS: [ButterKind, string][] = [
  ["offline", "Computer not connected"],
  ["phone", "Phone not connected"],
  ["resume", "Connecting to WhatsApp"],
  ["loading", "Messages are loading"],
  ["syncing", "Syncing chats"],
  ["update", "New version available"],
  ["locale", "Language out of sync"],
  ["brigading", "High volume of messages"],
  ["backgroundSync", "Background sync"],
  ["logout", "Logged out"],
  ["managed", "Managed account"],
  ["takeover", "Contacts being restored"],
  ["restricted", "Account restricted"],
  ["contactsNux", "Manage contacts"],
]

/** One-line status banners at the top of the chat list. */
export function Butterbar({
  kind,
  onDismiss,
  onChange,
}: {
  kind: ButterKind
  onDismiss: () => void
  onChange: (k: ButterKind | null) => void
}) {
  const [retrying, setRetrying] = React.useState(false)
  const [blocking, setBlocking] = React.useState(true)
  const link = (label: string, onClick: () => void) => (
    <button
      type="button"
      onClick={onClick}
      className="mt-1 self-start cursor-pointer text-sm font-medium text-wa-action-emphasized hover:underline"
    >
      {label}
    </button>
  )
  const body: Record<
    ButterKind,
    {
      icon: React.ReactNode
      variant: "info" | "warning" | "negative" | "accent"
      title: string
      text?: React.ReactNode
      action?: React.ReactNode
    }
  > = {
    offline: {
      icon: <WifiOff />,
      variant: "warning",
      title: "Computer not connected",
      text: "Make sure your computer has an active internet connection.",
    },
    phone: {
      icon: <IcDevices />,
      variant: "warning",
      title: "Phone not connected",
      text: "Make sure your phone has an active internet connection.",
    },
    resume: {
      icon: <IcRefresh className={retrying ? "animate-spin" : undefined} />,
      variant: "warning",
      title: "Connecting to WhatsApp",
      text: retrying ? "Retrying…" : "Retrying in 5s…",
      action:
        !retrying &&
        link("Retry now", () => {
          setRetrying(true)
          setTimeout(() => onChange(null), 1500)
        }),
    },
    loading: {
      icon: <Spinner size={22} />,
      variant: "info",
      title: "Messages are loading.",
      text: "Messages are still loading. You can continue to wait, or log out and relink with your phone.",
    },
    syncing: {
      icon: <IcRefresh className="animate-spin" />,
      variant: "info",
      title: "Syncing chats...",
    },
    /* Update available */
    update: {
      icon: <IcDownload />,
      variant: "accent",
      title: "A new version of WhatsApp is available.",
      action: link("Refresh to update", () => location.reload()),
    },
    locale: {
      icon: <IcLanguage />,
      variant: "info",
      title: "Language out of sync",
      text: "The language on this device doesn't match the language on your phone",
      action: link("Update now", onDismiss),
    },
    brigading: {
      icon: <IcPrivacyTip />,
      variant: blocking ? "info" : "warning",
      title: blocking
        ? "Your device is receiving a high volume of messages"
        : "Message blocking turned off",
      text: blocking
        ? "Messages from unknown accounts are being blocked."
        : "Messages from unknown accounts aren't being blocked anymore.",
      action: link(
        blocking ? "Turn off in settings" : "Turn on in settings",
        () => setBlocking((b) => !b)
      ),
    },
    backgroundSync: {
      icon: <IcRefresh />,
      variant: "info",
      title: "Background sync on",
      action: link("Turn off", onDismiss),
    },
    logout: {
      icon: <IcLogout />,
      variant: "negative",
      title:
        "You have been logged out. To log back in, you will need to verify your phone number.",
    },
    managed: {
      icon: <IcStore />,
      variant: "info",
      title: "This is a managed account.",
    },
    /* Restricted account */
    restricted: {
      icon: <IcBlock />,
      variant: "negative",
      title: "Your account is restricted",
      text: "You can't message people you don't have a chat with for now.",
      action: link("Learn more", onDismiss),
    },
    contactsNux: {
      icon: <IcPersonAdd />,
      variant: "accent",
      title: "Manage contacts from web",
      text: "Add, edit and delete contacts without picking up your phone.",
      action: link("Got it", onDismiss),
    },
    takeover: {
      icon: <IcShieldVerified />,
      variant: "info",
      title:
        "Some contacts that are used for your privacy settings aren't fully restored.",
      text: "For additional security, your contacts will be fully restored later.",
    },
  }
  const b = body[kind]
  return (
    <Alert
      role="status"
      variant={b.variant}
      className="mx-3 my-2 w-auto"
      onDismiss={onDismiss}
    >
      {b.icon}
      <AlertContent>
        <AlertTitle className="text-sm">{b.title}</AlertTitle>
        {b.text && (
          <AlertDescription className="text-xs">{b.text}</AlertDescription>
        )}
        {b.action}
      </AlertContent>
    </Alert>
  )
}
