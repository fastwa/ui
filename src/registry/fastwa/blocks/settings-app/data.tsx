"use client"

import * as React from "react"
import { IcChat } from "@/registry/fastwa/icons/ic-chat"
import { IcHelp } from "@/registry/fastwa/icons/ic-help"
import { IcKey } from "@/registry/fastwa/icons/ic-key"
import { IcLock } from "@/registry/fastwa/icons/ic-lock"
import { IcNotifications } from "@/registry/fastwa/icons/ic-notifications"

export type Page =
  | "root"
  | "profile"
  | "account"
  | "privacy"
  | "chats"
  | "notifications"
  | "help"
  | VisibilityKey
  | SubPage

/** Drawers one level below a settings page. */
export type SubPage =
  | "security"
  | "appLock"
  | "blocked"
  | "privacyScreen"
  | "blurGeneral"
  | "blurMedia"
  | "privacyCalls"
  | "msgNotif"
  | "groupNotif"
  | "callsNotif"
  | "statusNotif"
  | "downloadQuality"

export const SUBPAGES: Record<SubPage, { title: string; parent: Page }> = {
  privacyCalls: { title: "Calls", parent: "privacy" },
  privacyScreen: { title: "Privacy screen settings", parent: "privacy" },
  blocked: { title: "Blocked contacts", parent: "privacy" },
  blurGeneral: {
    title: "Blur level for general items",
    parent: "privacyScreen",
  },
  blurMedia: { title: "Blur level for media", parent: "privacyScreen" },
  msgNotif: { title: "Messages", parent: "notifications" },
  groupNotif: { title: "Groups", parent: "notifications" },
  callsNotif: { title: "Calls", parent: "notifications" },
  statusNotif: { title: "Status", parent: "notifications" },
  downloadQuality: { title: "Auto-download quality", parent: "chats" },
  security: { title: "Security notifications", parent: "account" },
  appLock: { title: "App lock", parent: "privacy" },
}

export type VisibilityKey =
  "lastSeen" | "photo" | "aboutVis" | "groups" | "status"

export const EXCEPT_CONTACTS = [
  "Ana Ribeiro",
  "Bruno Teixeira",
  "Carla Mendes",
  "Diego Martins",
  "Elisa Rocha",
  "Felipe Nunes",
  "Gabriela Dias",
]

/** Copy for each visibility setting. */
export const VISIBILITY: Record<
  VisibilityKey,
  { title: string; heading: string; options: string[]; note?: string }
> = {
  lastSeen: {
    title: "Last seen and online",
    heading: "Who can see my last seen",
    options: ["Everyone", "My contacts", "My contacts except...", "Nobody"],
    note: "If you don't share your last seen and online, you won't be able to see other people's last seen and online.",
  },
  photo: {
    title: "Profile picture",
    heading: "Who can see my profile picture",
    options: ["Everyone", "My contacts", "My contacts except...", "Nobody"],
  },
  aboutVis: {
    title: "About",
    heading: "Who can see my About",
    options: ["Everyone", "My contacts", "My contacts except...", "Nobody"],
  },
  groups: {
    title: "Groups",
    heading: "Who can add me to groups",
    options: ["Everyone", "My contacts", "My contacts except..."],
    note: "Admins who can't add you to a group will have the option to invite you privately instead.",
  },
  status: {
    title: "Status",
    heading: "Who can see my status updates",
    options: ["My contacts", "My contacts except...", "Only share with..."],
  },
}

/** Row icons use content-deemphasized; rows route to drawers or popups. */
export const PAGES: {
  id: Exclude<Page, "root" | "profile">
  title: string
  description: string
  icon: React.ReactNode
}[] = [
  {
    id: "account",
    title: "Account",
    description: "Security notifications, account info",
    icon: <IcKey />,
  },
  {
    id: "privacy",
    title: "Privacy",
    description: "Blocked contacts, disappearing messages",
    icon: <IcLock />,
  },
  {
    id: "chats",
    title: "Chats",
    description: "Theme, wallpaper, chat settings",
    icon: <IcChat />,
  },
  {
    id: "notifications",
    title: "Notifications",
    description: "Message notifications",
    icon: <IcNotifications />,
  },
  {
    id: "help",
    title: "Help",
    description: "Help center, contact us, privacy policy",
    icon: <IcHelp />,
  },
]

/** Blur presets (px) and per-category defaults. */
export const BLUR_PRESETS = { Off: 0, Light: 4, Medium: 8, Strong: 20 } as const

export type BlurPreset = keyof typeof BLUR_PRESETS

export const AUTO_DOWNLOAD_QUALITY = [
  {
    value: "Auto",
    description:
      "Photos will be automatically downloaded in HD quality, but videos will not.",
  },
  {
    value: "Standard quality",
    description:
      "You can choose which photos or videos to download in HD quality.",
  },
  {
    value: "HD quality",
    description:
      "Photos and videos will be automatically downloaded in HD quality.",
  },
]

export const AUTO_DOWNLOAD_DEFAULT = {
  Photos: true,
  Audio: false,
  Videos: false,
  Documents: false,
}
