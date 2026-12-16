"use client"

import { IcMoreVert } from "@/registry/fastwa/icons/ic-more-vert"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/fastwa/ui/dropdown-menu"
import { Button } from "@/registry/fastwa/ui/button"
import { PanelTitle } from "@/registry/fastwa/ui/chat-header"
import { SidePanelHeader } from "@/registry/fastwa/ui/side-panel"
import { onSettingsGridKeyDown } from "./controls"
import { GeneralPages } from "./pages-general"
import { NotificationPages } from "./pages-notifications"
import { PrivacyPages } from "./pages-privacy"
import { useSettings } from "./use-settings"

export function Sidebar() {
  const {
    page,
    setNotice,
    offline,
    setOffline,
    title,
    setPage,
    isVisibility,
    sub,
  } = useSettings()
  return (
    <aside className="flex w-[45%] max-w-[566px] @min-[901px]:w-[40%] @min-[1301px]:w-[30%] shrink-0 flex-col border-r">
      {page === "root" ? (
        <div className="flex h-16 shrink-0 items-center px-5">
          <PanelTitle className="flex-1">Settings</PanelTitle>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Demo states">
                <IcMoreVert />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={() => setNotice("ban")}>
                Simulate temporary ban
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setNotice("strict")}>
                Simulate strict account settings
              </DropdownMenuItem>
              <DropdownMenuCheckboxItem
                checked={offline}
                onCheckedChange={setOffline}
              >
                Simulate no internet
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ) : (
        <SidePanelHeader
          title={title}
          variant="back"
          onClose={() =>
            setPage(isVisibility ? "privacy" : sub ? sub.parent : "root")
          }
        />
      )}

      <div
        key={page}
        onKeyDown={onSettingsGridKeyDown}
        className="min-h-0 flex-1 overflow-y-auto duration-200 animate-in fade-in-0 slide-in-from-left-4"
      >
        <GeneralPages />

        <PrivacyPages />

        <NotificationPages />
      </div>
    </aside>
  )
}
