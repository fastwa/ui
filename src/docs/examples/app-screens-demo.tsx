"use client"

import { GetAppButton, InactiveTabScreen, LoadingScreen, TermsUpdateNotice } from "@/registry/fastwa/ui/app-screens"
import { Toaster, toast } from "@/registry/fastwa/ui/toast"

export default function AppScreensDemo() {
  return (
    <div className="grid w-full gap-4 lg:grid-cols-2">
      <div className="overflow-hidden rounded-2xl border">
        <LoadingScreen progress={64} />
      </div>
      <div className="overflow-hidden rounded-2xl border">
        <InactiveTabScreen onUseHere={() => toast("Using it here")} />
      </div>
      <TermsUpdateNotice className="border" onReview={() => toast("Review terms")} onLater={() => toast("Later")}>
        We&apos;re updating our terms and privacy policy.
      </TermsUpdateNotice>
      <div className="flex items-center justify-center">
        <GetAppButton onClick={() => toast("Get the app")} />
      </div>
      <Toaster />
    </div>
  )
}
