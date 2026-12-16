"use client"

import { IncomingCall } from "@/registry/fastwa/ui/call"
import { Toaster } from "@/registry/fastwa/ui/toast"
import { TooltipProvider } from "@/registry/fastwa/ui/tooltip"
import { AppNav } from "./app-nav"
import { CallView } from "./call-view"
import { ContactAvatar } from "./contact-avatar"
import { log } from "./data"
import { CallDialogs } from "./dialogs"
import { Sidebar } from "./sidebar"
import { CallsContext, useCallsState } from "./use-calls"

export function CallsApp() {
  const state = useCallsState()
  const { incoming, setIncoming, start } = state
  return (
    <CallsContext value={state}>
      <TooltipProvider>
        <div className="@container relative flex h-full min-h-[640px] w-full min-w-[748px] overflow-hidden bg-background">
          <AppNav />
          <Sidebar />

          <CallView />

          {incoming && (
            <div className="absolute top-4 right-4 z-20">
              <IncomingCall
                avatar={<ContactAvatar name="Marina Costa" />}
                name="Marina Costa"
                type="video"
                onDecline={() => setIncoming(false)}
                onAccept={() => {
                  setIncoming(false)
                  start(log[0])
                }}
              />
            </div>
          )}
          <CallDialogs />
          <Toaster />
        </div>
      </TooltipProvider>
    </CallsContext>
  )
}
