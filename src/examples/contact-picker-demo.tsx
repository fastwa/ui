"use client"

import {
  Avatar,
  AvatarFallback,
  getAvatarColor,
} from "@/registry/fastwa/ui/avatar"
import {
  ContactPicker,
  useContactPicker,
} from "@/registry/fastwa/ui/contact-picker"
import { Toaster, toast } from "@/registry/fastwa/ui/toast"

const names = [
  "Ana Paula",
  "Beatriz Lima",
  "Bruno Reis",
  "Carla Mendes",
  "Lucas Almeida",
  "Marina Costa",
  "Rafael Souza",
]

export default function ContactPickerDemo() {
  const picker = useContactPicker()
  return (
    <div className="h-[420px] w-full max-w-md overflow-hidden rounded-2xl border">
      <ContactPicker
        {...picker}
        onConfirm={(ids) => toast(`${ids.length} selected`)}
        contacts={names.map((name, i) => ({
          id: String(i),
          name,
          subtitle: "Available",
          avatar: (
            <Avatar>
              <AvatarFallback color={getAvatarColor(name)}>
                {name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
          ),
        }))}
      />
      <Toaster />
    </div>
  )
}
