"use client"

export type Group = {
  id: string
  name: string
  members: number
  joined: boolean
  preview?: string
  time?: string
  /** Unjoined groups: open (Join), approval needed, or invite-only. */
  access?: "open" | "request" | "invite"
  /** Deleted after it was listed: joining shows an error. */
  gone?: boolean
  requested?: boolean
  recent?: boolean
}

export type Community = {
  id: string
  name: string
  initials: string
  color: "green" | "purple" | "orange" | "cobalt"
  description: string
  announcements: { preview: string; time: string; unread?: number }
  groups: Group[]
  /** Suspended by WhatsApp. */
  suspended?: boolean
}

/** Community subgroup limit used by the demo (announcements included). */
export const MAX_SUBGROUPS = 8

export const ADDABLE_GROUPS = [
  "3rd Street Neighbors",
  "Bazaar",
  "Book Club",
  "Cyclists",
]

export const COMMUNITIES: Community[] = [
  {
    id: "c1",
    name: "Neighborhood Community",
    initials: "NC",
    color: "green",
    description: "Announcements, events and groups for residents.",
    announcements: {
      preview: "Farmers market on Saturday at 8am 🥕",
      time: "09:30",
      unread: 2,
    },
    groups: [
      {
        id: "g1",
        name: "Carpool",
        members: 48,
        joined: true,
        preview: "Anyone heading downtown?",
        time: "08:12",
      },
      {
        id: "g2",
        name: "Pets",
        members: 112,
        joined: true,
        preview: "📷 Photo",
        time: "Yesterday",
      },
      {
        id: "g3",
        name: "Community Gardens",
        members: 31,
        joined: false,
        access: "request",
        recent: true,
      },
      { id: "g4", name: "Sports", members: 64, joined: false },
      {
        id: "g4b",
        name: "Council",
        members: 9,
        joined: false,
        access: "invite",
      },
      {
        id: "g4c",
        name: "Bazaar",
        members: 0,
        joined: false,
        access: "invite",
        gone: true,
      },
    ],
  },
  {
    id: "c2",
    name: "Fastwa Devs",
    initials: "FD",
    color: "purple",
    description: "For everyone building with the kit.",
    announcements: { preview: "Registry updated: 63 items", time: "Yesterday" },
    groups: [
      {
        id: "g5",
        name: "Help",
        members: 220,
        joined: true,
        preview: "How do I install the theme?",
        time: "Yesterday",
      },
      { id: "g6", name: "Showcase", members: 96, joined: false },
    ],
  },
  {
    id: "c3",
    name: "Old Market",
    initials: "OM",
    color: "orange",
    description: "",
    announcements: { preview: "", time: "Mar" },
    groups: [],
    suspended: true,
  },
]

/** Group suggestions from members waiting for admin approval. */
export const SUGGESTIONS = [
  {
    id: "s1",
    name: "Thrift Swap",
    by: "Ana Ribeiro",
    description: "Swap and sell clothes with your neighbors.",
  },
  { id: "s2", name: "Gardening", by: "Pedro Martins", description: "" },
  {
    id: "s3",
    name: "Sunday Run",
    by: "Carla Nunes",
    description: "We start at 7am from the square.",
  },
]

/**
 * Communities tab: community cards with the announcements group and
 * joined groups, plus the community home with "Groups you're in" and
 * "Groups you can join".
 */
/** Default community description. */
export const DEFAULT_DESCRIPTION =
  "Hi everyone! This community is for members to chat in topic-based groups and get important announcements."
