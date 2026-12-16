"use client"

import { IcBlock } from "@/registry/fastwa/icons/ic-block"
import { IcGroup } from "@/registry/fastwa/icons/ic-group"
import { IcLock } from "@/registry/fastwa/icons/ic-lock"
import { Alert, AlertContent, AlertTitle } from "@/registry/fastwa/ui/alert"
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
import { EmptyState } from "@/registry/fastwa/ui/empty-state"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/registry/fastwa/ui/toast"
import { Choice, Toggle } from "./controls"
import {
  BLUR_PRESETS,
  type BlurPreset,
  VISIBILITY,
  type VisibilityKey,
} from "./data"
import { useSettings } from "./use-settings"

export function PrivacyPages() {
  const {
    page,
    setPage,
    s,
    set,
    setDialog,
    privacyScreen,
    appLock,
    isVisibility,
    setExcept,
    setPrivacyScreen,
    blur,
    setBlur,
    setLockDialog,
    lockWhen,
  } = useSettings()
  return (
    <>
      {page === "privacy" && (
        <List>
          <Alert variant="info" className="mx-3 mb-2 w-[calc(100%-1.5rem)]">
            <IcGroup />
            <AlertContent>
              <AlertTitle className="text-sm">
                Control who can add you to groups.
              </AlertTitle>
              <button
                type="button"
                onClick={() => setPage("groups")}
                className="self-start cursor-pointer text-sm font-medium text-wa-action-emphasized hover:underline"
              >
                Review privacy settings
              </button>
            </AlertContent>
          </Alert>
          <ListSection title="Who can see my personal info">
            <Choice
              title="Last seen and online"
              value={s.lastSeen}
              onClick={() => setPage("lastSeen")}
            />
            <Choice
              title="Profile picture"
              value={s.photo}
              onClick={() => setPage("photo")}
            />
            <Choice
              title="About"
              value={s.aboutVis}
              onClick={() => setPage("aboutVis")}
            />
            <Choice
              title="Status"
              value={s.status}
              onClick={() => setPage("status")}
            />
            <Toggle
              title="Read receipts"
              description="Let others see when you've read their messages. Always on for group chats."
              checked={s.readReceipts}
              onCheckedChange={(v) => set("readReceipts", v)}
            />
          </ListSection>
          <Separator />
          <ListSection title="Disappearing messages">
            <Choice
              title="Default message timer"
              value={s.disappearing}
              onClick={() => setDialog("disappearing")}
            />
            <p className="px-6 pb-2 text-xs text-muted-foreground">
              Start new chats with disappearing messages. You can also apply the
              timer to existing chats by selecting them.
            </p>
          </ListSection>
          <Separator />
          <Choice
            title="Groups"
            value={s.groups}
            onClick={() => setPage("groups")}
          />
          <Choice
            title="Calls"
            value={s.silenceUnknown ? "Silence unknown callers" : "Off"}
            onClick={() => setPage("privacyCalls")}
          />
          <Choice
            title="Privacy screen"
            value={privacyScreen ? "On" : "Off"}
            onClick={() => setPage("privacyScreen")}
          />
          <Choice
            title="Blocked contacts"
            value="0"
            onClick={() => setPage("blocked")}
          />
          <Choice
            title="App lock"
            value={appLock ? "On" : "Off"}
            onClick={() => setPage("appLock")}
          />
        </List>
      )}

      {isVisibility &&
        (() => {
          const key = page as VisibilityKey
          const v = VISIBILITY[key]
          return (
            <div className="flex flex-col px-4 pt-2 pb-6">
              <p className="px-[2px] pb-2 text-sm font-medium text-muted-foreground">
                {v.heading}
              </p>
              <RadioGroup
                value={s[key]}
                onValueChange={(val) => {
                  if (val === "My contacts except...") setExcept(key)
                  else if (val.endsWith("..."))
                    toast("Contact picker would open here")
                  set(key, val)
                }}
                className="gap-0"
              >
                {v.options.map((o) => (
                  <PrivacyVisibilityOption key={o} value={o} title={o} />
                ))}
              </RadioGroup>
              {v.note && (
                <p className="mt-3 px-4 text-sm text-muted-foreground">
                  {v.note}
                </p>
              )}
            </div>
          )
        })()}
      {page === "blocked" && (
        /* No blocked contacts */
        <EmptyState
          compact
          icon={<IcBlock />}
          title="No blocked contacts yet"
          description="Blocked contacts will no longer be able to call you or send you messages"
          action={
            <Button
              variant="tonal"
              onClick={() => toast("Contact picker would open here")}
            >
              Add blocked contact
            </Button>
          }
        />
      )}

      {page === "privacyScreen" && (
        <List>
          <Toggle
            title="Privacy screen"
            description="Blur messages and media on screen. Hover to reveal content."
            checked={privacyScreen}
            onCheckedChange={setPrivacyScreen}
          />
          <Choice
            title="Blur level for general items"
            value={blur.general}
            onClick={() => setPage("blurGeneral")}
          />
          <Choice
            title="Blur level for media"
            value={blur.media}
            onClick={() => setPage("blurMedia")}
          />
          <div
            className="mx-6 my-4 flex flex-col gap-2 rounded-xl bg-wa-wash p-4"
            aria-label="Preview"
          >
            <span
              className="w-fit rounded-lg bg-background px-3 py-1.5 text-sm shadow-wa-bubble transition-[filter] hover:!blur-none"
              style={{
                filter: privacyScreen
                  ? `blur(${BLUR_PRESETS[blur.general]}px)`
                  : undefined,
              }}
            >
              Farmers market on Saturday at 8am 🥕
            </span>
            <span
              className="h-20 w-32 rounded-lg bg-gradient-to-br from-wa-avatar-green to-wa-avatar-cobalt transition-[filter] hover:!blur-none"
              style={{
                filter: privacyScreen
                  ? `blur(${BLUR_PRESETS[blur.media]}px)`
                  : undefined,
              }}
            />
          </div>
        </List>
      )}

      {(page === "blurGeneral" || page === "blurMedia") && (
        <RadioGroup
          aria-label={
            page === "blurGeneral"
              ? "Blur level for general items"
              : "Blur level for media"
          }
          value={page === "blurGeneral" ? blur.general : blur.media}
          onValueChange={(v) =>
            setBlur((b) =>
              page === "blurGeneral"
                ? { ...b, general: v as BlurPreset }
                : { ...b, media: v as BlurPreset }
            )
          }
          className="gap-0 px-[30px] py-2"
        >
          {(Object.keys(BLUR_PRESETS) as BlurPreset[]).map((p) => (
            <PrivacyVisibilityOption key={p} value={p} title={p} />
          ))}
        </RadioGroup>
      )}

      {page === "privacyCalls" && (
        <List>
          <Toggle
            title="Silence unknown callers"
            description="Calls from unknown numbers will be silenced. They will still be shown in the Calls tab and in your notifications."
            checked={s.silenceUnknown}
            onCheckedChange={(v) => set("silenceUnknown", v)}
          />
          <button
            type="button"
            onClick={() => toast("Help article would open here")}
            className="cursor-pointer px-6 py-2 text-sm text-wa-link hover:underline"
          >
            Learn more
          </button>
          <Separator className="my-2" />
          <ListItem onClick={() => setDialog("screening")}>
            <ListItemContent>
              <ListItemTitle>Call screening</ListItemTitle>
              <ListItemDescription>
                Know why someone&apos;s calling
              </ListItemDescription>
            </ListItemContent>
            <ListItemTrailing chevron />
          </ListItem>
        </List>
      )}
      {page === "security" && (
        <div className="flex flex-col">
          <div className="flex flex-col items-center gap-3 px-8 py-6 text-center">
            <span className="flex size-20 items-center justify-center rounded-full bg-wa-accent-deemphasized text-wa-accent-emphasized">
              <IcLock className="size-9" />
            </span>
            <p className="text-sm text-muted-foreground">
              Messages and calls in end-to-end encrypted chats stay between you
              and the people you choose. Not even WhatsApp can read or listen to
              them.
            </p>
          </div>
          <List>
            <Toggle
              title="Show security notifications on this computer"
              description="Get notified when your security code changes for a contact's phone in an end-to-end encrypted chat."
              checked={s.securityNotifications}
              onCheckedChange={(v) => set("securityNotifications", v)}
            />
          </List>
        </div>
      )}

      {page === "appLock" && (
        <div className="flex flex-col">
          <div className="flex flex-col items-center gap-3 px-8 py-6 text-center">
            <span className="flex size-20 items-center justify-center rounded-full bg-wa-accent-deemphasized text-wa-accent-emphasized">
              <IcLock className="size-9" />
            </span>
            <p className="text-base font-medium">Use App lock for privacy</p>
            <p className="text-sm text-muted-foreground">
              Require a password to unlock WhatsApp on this computer.
            </p>
          </div>
          <List>
            <Toggle
              title={appLock ? "Lock with a password" : "Enable app lock"}
              checked={appLock}
              onCheckedChange={() =>
                setLockDialog(appLock ? "remove" : "setup")
              }
            />
            {appLock && (
              <Choice
                title="When to lock"
                value={lockWhen}
                onClick={() => setDialog("lockWhen")}
              />
            )}
          </List>
        </div>
      )}
    </>
  )
}
