"use client"

import { type CallDirection, type CallType } from "@/registry/fastwa/ui/call"

export type LogEntry = {
  id: string
  name: string
  direction: CallDirection
  type: CallType
  time: string
  count?: number
  group?: boolean
  silenced?: boolean
}

export const log: LogEntry[] = [
  {
    id: "1",
    name: "Lucas Almeida",
    direction: "missed",
    type: "voice",
    time: "13:24",
    count: 2,
  },
  {
    id: "2",
    name: "Marina Costa",
    direction: "incoming",
    type: "video",
    time: "01:53",
  },
  {
    id: "3",
    name: "Marina Costa",
    direction: "outgoing",
    type: "voice",
    time: "01:08",
  },
  {
    id: "4",
    name: "Marina Costa",
    direction: "incoming",
    type: "voice",
    time: "00:56",
    count: 2,
  },
  {
    id: "5",
    name: "Rafael Souza",
    direction: "outgoing",
    type: "voice",
    time: "Yesterday",
    count: 4,
  },
  {
    id: "6",
    name: "Product Team",
    direction: "outgoing",
    type: "video",
    time: "Yesterday",
    group: true,
  },
  {
    id: "7",
    name: "Beatriz Lima",
    direction: "outgoing",
    type: "video",
    time: "Thursday",
  },
  {
    id: "8",
    name: "Rafael Souza",
    direction: "outgoing",
    type: "voice",
    time: "Thursday",
    count: 4,
  },
  {
    id: "9",
    name: "Beatriz Lima",
    direction: "incoming",
    type: "voice",
    time: "Wednesday",
  },
  {
    id: "10",
    name: "Beatriz Lima",
    direction: "missed",
    type: "voice",
    time: "Wednesday",
  },
  {
    id: "11",
    name: "+55 11 90000-1234",
    direction: "missed",
    type: "voice",
    time: "Tuesday",
    silenced: true,
  },
]

export const FAVORITE_CANDIDATES = [
  "Marina Costa",
  "Rafael Souza",
  "Product Team",
]

export function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
}

export const GROUP_MEMBERS = ["Ana", "Pedro", "Carla"]
