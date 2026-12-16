"use client"

import { Toaster } from "@/registry/fastwa/ui/toast"
import { AdminDialogs } from "./admin-dialogs"
import { CommunityView } from "./community-view"
import { GroupDialogs } from "./group-dialogs"
import { JoinDialogs } from "./join-dialogs"
import { MemberDialogs } from "./member-dialogs"
import { Sidebar } from "./sidebar"
import { CommunitiesContext, useCommunitiesState } from "./use-communities"

export function CommunitiesApp() {
  const state = useCommunitiesState()
  return (
    <CommunitiesContext value={state}>
      <div className="@container relative flex h-full min-h-[640px] w-full min-w-[748px] overflow-hidden bg-background">
        <Sidebar />

        <CommunityView />
        <MemberDialogs />
        <AdminDialogs />

        <GroupDialogs />

        <JoinDialogs />
        <Toaster />
      </div>
    </CommunitiesContext>
  )
}
