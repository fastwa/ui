"use client"

import { IcKeyboard } from "@/registry/fastwa/icons/ic-keyboard"
import { IcLogout } from "@/registry/fastwa/icons/ic-logout"
import { IcNotifications } from "@/registry/fastwa/icons/ic-notifications"
import { IcRefresh } from "@/registry/fastwa/icons/ic-refresh"
import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertTitle,
} from "@/registry/fastwa/ui/alert"
import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemIcon,
  ListItemTitle,
  ListItemTrailing,
  ListSection,
} from "@/registry/fastwa/ui/list"
import { Checkbox } from "@/registry/fastwa/ui/checkbox"
import { SearchInput } from "@/registry/fastwa/ui/search-input"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/registry/fastwa/ui/toast"
import { Choice, EditableField, Toggle } from "./controls"
import { AUTO_DOWNLOAD_DEFAULT } from "./data"
import { useSettings } from "./use-settings"

export function GeneralPages() {
  const {
    page,
    chooseBanner,
    query,
    setChooseBanner,
    setPage,
    setQuery,
    s,
    visible,
    setSyncOpen,
    syncProgress,
    setShortcuts,
    setDialog,
    setHelpDialog,
    hasPhoto,
    set,
    language,
    downloadQuality,
    autoDownload,
    setAutoDownload,
    offline,
    setNotice,
  } = useSettings()
  return (
    <>
      {page === "root" && (
        <>
          {chooseBanner && !query && (
            <Alert
              variant="accent"
              className="mx-3 mb-2 w-auto"
              onDismiss={() => setChooseBanner(false)}
            >
              <IcNotifications />
              <AlertContent>
                <AlertTitle className="text-sm">
                  Choose your notifications
                </AlertTitle>
                <AlertDescription className="text-xs">
                  Get notifications for messages, groups or your status.
                </AlertDescription>
                <button
                  type="button"
                  onClick={() => setPage("notifications")}
                  className="mt-1 self-start cursor-pointer text-sm font-medium text-wa-action-emphasized hover:underline"
                >
                  Choose now
                </button>
              </AlertContent>
            </Alert>
          )}
          <div className="px-3 pb-2">
            <SearchInput
              value={query}
              onValueChange={setQuery}
              placeholder="Search settings"
            />
          </div>
          <List>
            {!query && (
              <ListItem onClick={() => setPage("profile")} className="py-4">
                <Avatar size="md">
                  <AvatarFallback color="green">ME</AvatarFallback>
                </Avatar>
                <ListItemContent>
                  <ListItemTitle className="text-[17px]">
                    {s.name}
                  </ListItemTitle>
                  <ListItemDescription>{s.about}</ListItemDescription>
                </ListItemContent>
              </ListItem>
            )}
            {!query && <Separator className="my-1" />}
            {visible.map((p) => (
              <ListItem key={p.id} onClick={() => setPage(p.id)}>
                <ListItemIcon>{p.icon}</ListItemIcon>
                <ListItemContent>
                  <ListItemTitle>{p.title}</ListItemTitle>
                  <ListItemDescription>{p.description}</ListItemDescription>
                </ListItemContent>
              </ListItem>
            ))}
            {!query && (
              <ListItem onClick={() => setSyncOpen(true)}>
                <ListItemIcon>
                  <IcRefresh />
                </ListItemIcon>
                <ListItemContent>
                  <ListItemTitle>Syncing older messages</ListItemTitle>
                  <ListItemDescription>
                    {syncProgress}% complete
                  </ListItemDescription>
                </ListItemContent>
              </ListItem>
            )}
            {(!query || "keyboard shortcuts".includes(query.toLowerCase())) && (
              <ListItem onClick={() => setShortcuts(true)}>
                <ListItemIcon>
                  <IcKeyboard />
                </ListItemIcon>
                <ListItemContent>
                  <ListItemTitle>Keyboard shortcuts</ListItemTitle>
                </ListItemContent>
              </ListItem>
            )}
            {query &&
              visible.length === 0 &&
              !"keyboard shortcuts".includes(query.toLowerCase()) && (
                <p className="flex flex-col items-center justify-center px-6 py-8 text-center text-sm break-words text-muted-foreground">
                  No results
                </p>
              )}
            {!query && (
              <>
                <Separator className="my-1" />
                <ListItem destructive onClick={() => setDialog("logout")}>
                  <ListItemIcon>
                    <IcLogout />
                  </ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>Log out</ListItemTitle>
                  </ListItemContent>
                </ListItem>
              </>
            )}
          </List>
        </>
      )}

      {page === "profile" && (
        <div className="flex flex-col">
          <div className="flex justify-center py-7">
            <button
              type="button"
              className="group/photo relative cursor-pointer rounded-full"
              onClick={() => setHelpDialog("photo")}
            >
              <Avatar size="xl">
                <AvatarFallback color={hasPhoto ? "purple" : "green"}>
                  ME
                </AvatarFallback>
              </Avatar>
              <span className="absolute inset-0 flex flex-col items-center justify-center rounded-full bg-black/50 text-xs text-white uppercase opacity-0 transition-opacity group-hover/photo:opacity-100">
                Change profile photo
              </span>
            </button>
          </div>
          <button
            type="button"
            aria-label="View about"
            onClick={() =>
              document
                .getElementById("about-field")
                ?.scrollIntoView({ block: "center" })
            }
            className="mx-auto -mt-3 mb-4 max-w-[80%] cursor-pointer truncate rounded-2xl rounded-tl-sm bg-wa-wash px-3 py-1.5 text-sm"
          >
            {s.about}
          </button>
          <EditableField
            label="Your name"
            value={s.name}
            onChange={(v) => set("name", v)}
            hint="This is not your username or PIN. This name will be visible to your contacts."
          />
          <div id="about-field" />
          <EditableField
            label="About"
            value={s.about}
            onChange={(v) => set("about", v)}
          />
        </div>
      )}

      {page === "account" && (
        <List>
          <Choice
            title="Security notifications"
            value={s.securityNotifications ? "On" : "Off"}
            onClick={() => setPage("security")}
          />
          <ListItem onClick={() => toast("Report requested")}>
            <ListItemContent>
              <ListItemTitle>Request account info</ListItemTitle>
              <ListItemDescription>
                Create a report of your account information and settings.
              </ListItemDescription>
            </ListItemContent>
          </ListItem>
        </List>
      )}
      {page === "chats" && (
        <List>
          <ListSection title="Display">
            <Choice
              title="Theme"
              value={s.theme}
              onClick={() => setDialog("theme")}
            />
            <ListItem onClick={() => setHelpDialog("wallpaper")}>
              <ListItemContent>
                <ListItemTitle>Wallpaper</ListItemTitle>
              </ListItemContent>
              <ListItemTrailing chevron />
            </ListItem>
            <Choice
              title="Language"
              value={language}
              onClick={() => setDialog("language")}
            />
          </ListSection>
          <Separator />
          <ListSection title="Chat settings">
            <Toggle
              title="Spell check"
              description="Check spelling while typing"
              checked={s.spellCheck}
              onCheckedChange={(v) => set("spellCheck", v)}
            />
            <Toggle
              title="Replace text with emoji"
              description="Emoji will replace specific text as you type"
              checked={s.emoji}
              onCheckedChange={(v) => set("emoji", v)}
            />
            <Toggle
              title="Enter is send"
              description="Enter key will send your message"
              checked={s.enterIsSend}
              onCheckedChange={(v) => set("enterIsSend", v)}
            />
            <Toggle
              title="Autoplay animated images"
              description="Make emojis and GIFs move automatically"
              checked={s.autoplay}
              onCheckedChange={(v) => set("autoplay", v)}
            />
          </ListSection>
          <Separator />
          <ListSection title="Media quality">
            <Choice
              title="Media upload quality"
              value={s.hdUpload ? "HD quality" : "Standard quality"}
              onClick={() => setDialog("upload")}
            />
            <Choice
              title="Auto-download quality"
              value={downloadQuality}
              onClick={() => setPage("downloadQuality")}
            />
          </ListSection>
          <Separator />
          {/* Auto-download: label left, checkbox right */}
          <ListSection title="Media auto-download">
            {(Object.keys(autoDownload) as (keyof typeof autoDownload)[]).map(
              (k) => (
                <ListItem key={k} asChild>
                  <label>
                    <ListItemContent>
                      <ListItemTitle>{k}</ListItemTitle>
                    </ListItemContent>
                    <ListItemTrailing>
                      <Checkbox
                        checked={autoDownload[k]}
                        onCheckedChange={(v) =>
                          setAutoDownload((a) => ({ ...a, [k]: !!v }))
                        }
                      />
                    </ListItemTrailing>
                  </label>
                </ListItem>
              )
            )}
            <p className="px-6 py-2 text-sm text-muted-foreground">
              Voice messages are always automatically downloaded for the best
              communication experience.
            </p>
            <button
              type="button"
              disabled={Object.entries(autoDownload).every(
                ([k, v]) =>
                  AUTO_DOWNLOAD_DEFAULT[
                    k as keyof typeof AUTO_DOWNLOAD_DEFAULT
                  ] === v
              )}
              onClick={() => setAutoDownload(AUTO_DOWNLOAD_DEFAULT)}
              className="cursor-pointer px-6 py-2 text-left text-sm text-wa-action-emphasized hover:underline disabled:cursor-default disabled:text-muted-foreground disabled:no-underline"
            >
              Reset auto-download settings
            </button>
          </ListSection>
        </List>
      )}
      {page === "help" && (
        <List>
          {[
            "Help center",
            "Contact us",
            "Terms and Privacy Policy",
            "Licenses",
          ].map((t) => (
            <ListItem
              key={t}
              onClick={() =>
                t === "Contact us"
                  ? offline
                    ? setNotice("offline")
                    : setHelpDialog("support")
                  : toast(t)
              }
            >
              <ListItemContent>
                <ListItemTitle>{t}</ListItemTitle>
              </ListItemContent>
              <ListItemTrailing chevron />
            </ListItem>
          ))}
          <ListItem onClick={() => setHelpDialog("feedback")}>
            <ListItemContent>
              <ListItemTitle>Help and feedback</ListItemTitle>
              <ListItemDescription>
                Technical issues, suggestions
              </ListItemDescription>
            </ListItemContent>
            <ListItemTrailing chevron />
          </ListItem>
          <ListItem onClick={() => setHelpDialog("whatsNew")}>
            <ListItemContent>
              <ListItemTitle>What&apos;s new</ListItemTitle>
            </ListItemContent>
            <ListItemTrailing chevron />
          </ListItem>
        </List>
      )}
    </>
  )
}
