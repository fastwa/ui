"use client"

import { toast } from "@/registry/fastwa/ui/toast"
import { ChoiceDialog } from "./controls"
import { useSettings } from "./use-settings"

export function ChoiceDialogs() {
  const {
    dialog,
    setDialog,
    s,
    offline,
    setEphemeralNux,
    set,
    language,
    setLanguage,
    lockWhen,
    setLockWhen,
  } = useSettings()
  return (
    <>
      <ChoiceDialog
        open={dialog === "disappearing"}
        onOpenChange={(o) => !o && setDialog(null)}
        title="Default message timer"
        description="When turned on, all new individual chats will start with disappearing messages set to the duration you select. This setting will not affect your existing chats."
        options={["24 hours", "7 days", "90 days", "Off"]}
        value={s.disappearing}
        onChange={(v) => {
          if (offline)
            return toast.error(
              "Couldn't change disappearing messages duration",
              {
                description:
                  "You can't change this setting because you're not connected to the internet. Check your internet and try again.",
              }
            )
          if (s.disappearing === "Off" && v !== "Off") setEphemeralNux(true)
          set("disappearing", v)
        }}
      />
      <ChoiceDialog
        open={dialog === "language"}
        onOpenChange={(o) => !o && setDialog(null)}
        title="Language"
        description="Use this setting to override the language from your phone"
        options={[
          "Phone's language",
          "English",
          "Português (Brasil)",
          "Español",
          "Français",
        ]}
        value={language}
        onChange={setLanguage}
      />
      <ChoiceDialog
        open={dialog === "lockWhen"}
        onOpenChange={(o) => !o && setDialog(null)}
        title="When to lock"
        options={["After 1 minute", "After 15 minutes", "After 1 hour"]}
        value={lockWhen}
        onChange={setLockWhen}
      />
      <ChoiceDialog
        open={dialog === "tone"}
        onOpenChange={(o) => !o && setDialog(null)}
        title="Notification tone"
        options={["Default", "None", "Alert", "Bell", "Chime", "Pop", "Swoosh"]}
        value={s.tone}
        onChange={(v) => set("tone", v)}
      />
      <ChoiceDialog
        open={dialog === "groupTone"}
        onOpenChange={(o) => !o && setDialog(null)}
        title="Group notification tone"
        options={["Default", "None", "Alert", "Bell", "Chime", "Pop", "Swoosh"]}
        value={s.groupTone}
        onChange={(v) => set("groupTone", v)}
      />
      <ChoiceDialog
        open={dialog === "statusTone"}
        onOpenChange={(o) => !o && setDialog(null)}
        title="Status notification tone"
        options={["Default", "None", "Alert", "Bell", "Chime", "Pop", "Swoosh"]}
        value={s.statusTone}
        onChange={(v) => set("statusTone", v)}
      />
      <ChoiceDialog
        open={dialog === "upload"}
        onOpenChange={(o) => !o && setDialog(null)}
        title="Media upload quality"
        description="Standard media uses less storage and is faster to send"
        options={["Standard quality", "HD quality"]}
        value={s.hdUpload ? "HD quality" : "Standard quality"}
        onChange={(v) => set("hdUpload", v === "HD quality")}
      />
      <ChoiceDialog
        open={dialog === "theme"}
        onOpenChange={(o) => !o && setDialog(null)}
        title="Choose theme"
        options={["Light", "Dark", "System default"]}
        value={s.theme}
        onChange={(v) => set("theme", v)}
      />
    </>
  )
}
