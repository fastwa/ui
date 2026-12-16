"use client"

import { IcCheck } from "@/registry/fastwa/icons/ic-check"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/registry/fastwa/ui/dropdown-menu"
import { Button } from "@/registry/fastwa/ui/button"
import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemTitle,
  ListItemTrailing,
  ListSection,
} from "@/registry/fastwa/ui/list"
import {
  RadioGroup,
  PrivacyVisibilityOption,
} from "@/registry/fastwa/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/registry/fastwa/ui/toast"
import { Choice, Toggle } from "./controls"
import { AUTO_DOWNLOAD_QUALITY } from "./data"
import { useSettings } from "./use-settings"

export function NotificationPages() {
  const {
    page,
    s,
    setPage,
    set,
    testState,
    setTestState,
    setDialog,
    downloadQuality,
    setDownloadQuality,
  } = useSettings()
  return (
    <>
      {page === "notifications" && (
        <List>
          <ListSection title="Notifications">
            <Choice
              title="Messages"
              value={s.messageNotifications ? `On · ${s.tone}` : "Off"}
              onClick={() => setPage("msgNotif")}
            />
            <Choice
              title="Groups"
              value={s.groupNotifications ? `On · ${s.groupTone}` : "Off"}
              onClick={() => setPage("groupNotif")}
            />
            <Choice
              title="Calls"
              value={s.callNotifications}
              onClick={() => setPage("callsNotif")}
            />
            <Choice
              title="Status"
              value={s.statusNotifications ? `On · ${s.statusTone}` : "Off"}
              onClick={() => setPage("statusNotif")}
            />
            <Toggle
              title="Show previews"
              description="Preview message text inside message notifications."
              checked={s.previews}
              onCheckedChange={(v) => set("previews", v)}
            />
            <Toggle
              title="Show reaction notifications"
              checked={s.reactions}
              onCheckedChange={(v) => set("reactions", v)}
            />
          </ListSection>
          <Separator />
          <ListSection title="Sounds">
            <Toggle
              title="Outgoing sounds"
              description="Play sound for outgoing messages"
              checked={s.outgoingSounds}
              onCheckedChange={(v) => set("outgoingSounds", v)}
            />
          </ListSection>
          <Separator />
          <Toggle
            title="Group muted chats"
            description="Muted chats are grouped together in the chat list."
            checked={s.groupMuted}
            onCheckedChange={(v) => set("groupMuted", v)}
          />
          <Separator />
          <Toggle
            title="Background sync"
            description="Get faster performance by syncing messages in the background."
            checked={s.backgroundSync}
            onCheckedChange={(v) => set("backgroundSync", v)}
          />
          {/* Test notification, for when none arrive */}
          <div className="mx-4 my-3 flex flex-col items-start gap-3 rounded-xl bg-wa-wash p-4">
            {testState === "idle" ? (
              <>
                <span className="text-base">Not receiving notifications?</span>
                <p className="text-sm text-muted-foreground">
                  To get notifications, make sure they’re allowed in your
                  browser and device settings.{" "}
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="text-wa-link hover:underline"
                  >
                    Learn more
                  </a>
                </p>
                <Button
                  variant="tonal"
                  size="sm"
                  onClick={() => setTestState("sent")}
                >
                  Send test notification
                </Button>
              </>
            ) : (
              <>
                <span className="flex items-center gap-2 text-base">
                  <IcCheck className="size-5 text-primary" />
                  Test successful
                </span>
                <p className="text-sm text-muted-foreground">
                  Not seeing a notification?
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="tonal"
                    size="sm"
                    onClick={() => toast("Test notification sent")}
                  >
                    Send again
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toast("Device settings would open here")}
                  >
                    Open device settings
                  </Button>
                </div>
              </>
            )}
          </div>
        </List>
      )}
      {(page === "msgNotif" || page === "groupNotif") && (
        /* Direct and group messages */
        <List>
          <Toggle
            title="Show notifications"
            checked={
              page === "msgNotif"
                ? s.messageNotifications
                : s.groupNotifications
            }
            onCheckedChange={(v) =>
              set(
                page === "msgNotif"
                  ? "messageNotifications"
                  : "groupNotifications",
                v
              )
            }
          />
          <Toggle
            title="Play sound"
            checked={page === "msgNotif" ? s.sounds : s.groupSounds}
            onCheckedChange={(v) =>
              set(page === "msgNotif" ? "sounds" : "groupSounds", v)
            }
          />
          <Choice
            title="Notification tone"
            value={page === "msgNotif" ? s.tone : s.groupTone}
            onClick={() =>
              setDialog(page === "msgNotif" ? "tone" : "groupTone")
            }
          />
        </List>
      )}

      {page === "callsNotif" && (
        /* Calls */
        <List>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <ListItem aria-label={`Calls: ${s.callNotifications}`}>
                <ListItemContent>
                  <ListItemTitle>Calls</ListItemTitle>
                  <ListItemDescription>
                    {s.callNotifications}
                  </ListItemDescription>
                </ListItemContent>
                <ListItemTrailing chevron />
              </ListItem>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {s.callNotifications === "On" ? (
                <>
                  <DropdownMenuLabel>Turn off for</DropdownMenuLabel>
                  {[
                    "30 minutes",
                    "1 hour",
                    "8 hours",
                    "24 hours",
                    "7 days",
                    "Always",
                  ].map((d) => (
                    <DropdownMenuItem
                      key={d}
                      onSelect={() =>
                        set(
                          "callNotifications",
                          d === "Always" ? "Off" : `Off for ${d}`
                        )
                      }
                    >
                      {d}
                    </DropdownMenuItem>
                  ))}
                </>
              ) : (
                <DropdownMenuItem
                  onSelect={() => set("callNotifications", "On")}
                >
                  Turn on
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
          <Toggle
            title="Incoming calls"
            description="Show notifications for incoming calls"
            checked={s.callNotifications === "On"}
            onCheckedChange={(v) => set("callNotifications", v ? "On" : "Off")}
          />
          <Toggle
            title="Play sounds for incoming calls"
            checked={s.callSounds}
            onCheckedChange={(v) => set("callSounds", v)}
          />
          <Toggle
            title="Get call notifications when WhatsApp is closed"
            checked={s.callNotifications === "On" && s.offlineCalls}
            disabled={s.callNotifications !== "On"}
            onCheckedChange={(v) => set("offlineCalls", v)}
          />
        </List>
      )}

      {page === "downloadQuality" && (
        /* Auto-download quality, 30px inline padding */
        <RadioGroup
          value={downloadQuality}
          onValueChange={setDownloadQuality}
          className="gap-0 px-[30px] py-2"
        >
          {AUTO_DOWNLOAD_QUALITY.map((o) => (
            <PrivacyVisibilityOption
              key={o.value}
              value={o.value}
              title={o.value}
              description={o.description}
            />
          ))}
        </RadioGroup>
      )}

      {page === "statusNotif" && (
        <List>
          <Toggle
            title="Show notifications"
            checked={s.statusNotifications}
            onCheckedChange={(v) => set("statusNotifications", v)}
          />
          <Choice
            title="Notification tone"
            value={s.statusTone}
            onClick={() => setDialog("statusTone")}
          />
        </List>
      )}
    </>
  )
}
