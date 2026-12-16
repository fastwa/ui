"use client"

import { ShortcutsDialog } from "@/registry/fastwa/ui/shortcuts-dialog"
import { Toaster } from "@/registry/fastwa/ui/toast"
import { ChoiceDialogs } from "./choice-dialogs"
import { SettingsDetail } from "./detail"
import { SettingsDialogs } from "./dialogs"
import { HelpDialog } from "./help-dialog"
import { LockDialog } from "./lock-dialog"
import { Sidebar } from "./sidebar"
import { SettingsContext, useSettingsState } from "./use-settings"

/**
 * Settings: profile row, searchable settings list and the sub-pages
 * (Profile, Account, Privacy, Chats, Notifications, Help) in the left
 * drawer, with radio-choice dialogs and the keyboard-shortcuts dialog.
 */
export function SettingsApp() {
  const state = useSettingsState()
  const { shortcuts, setShortcuts } = state
  return (
    <SettingsContext value={state}>
      <div className="@container relative flex h-full min-h-[640px] w-full min-w-[748px] overflow-hidden bg-background">
        <Sidebar />

        <SettingsDetail />

        <ChoiceDialogs />
        <SettingsDialogs />
        <LockDialog />

        <HelpDialog />
        <ShortcutsDialog open={shortcuts} onOpenChange={setShortcuts} />
        <Toaster />
      </div>
    </SettingsContext>
  )
}
