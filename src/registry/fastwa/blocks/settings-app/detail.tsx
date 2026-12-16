"use client"

import { IcSchedule } from "@/registry/fastwa/icons/ic-schedule"
import { IcSettings } from "@/registry/fastwa/icons/ic-settings"
import { IcShieldVerified } from "@/registry/fastwa/icons/ic-shield-verified"
import { Button } from "@/registry/fastwa/ui/button"
import { BlockingScreen } from "@/registry/fastwa/ui/empty-state"
import { toast } from "@/registry/fastwa/ui/toast"
import { useSettings } from "./use-settings"

export function SettingsDetail() {
  const { notice, setNotice, title } = useSettings()
  return notice === "ban" || notice === "strict" ? (
    <main className="flex flex-1">
      {notice === "ban" ? (
        <BlockingScreen
          icon={<IcSchedule />}
          title="You'll be able to use WhatsApp again in 23 hours"
          actions={
            <>
              <Button variant="outline" onClick={() => toast("Learn more")}>
                Learn more
              </Button>
              <Button onClick={() => setNotice(null)}>Log out</Button>
            </>
          }
        >
          You&apos;re temporarily banned from WhatsApp because you sent the same
          message to too many people.
        </BlockingScreen>
      ) : (
        <BlockingScreen
          icon={<IcShieldVerified />}
          title="Strict account settings is on"
          actions={<Button onClick={() => setNotice(null)}>OK</Button>}
        >
          To change these settings, turn strict account settings off on your
          primary device.{" "}
          <button
            type="button"
            className="cursor-pointer text-wa-link hover:underline"
            onClick={() => toast("Learn more")}
          >
            Learn more
          </button>
        </BlockingScreen>
      )}
    </main>
  ) : (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 bg-wa-wash text-center">
      <IcSettings className="size-16 text-muted-foreground" />
      <h2 className="text-[32px] leading-10 font-light">{title}</h2>
    </main>
  )
}
