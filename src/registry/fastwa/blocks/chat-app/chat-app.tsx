"use client"

import { Toaster } from "@/registry/fastwa/ui/toast"
import { TooltipProvider } from "@/registry/fastwa/ui/tooltip"
import { EmojiSpriteProvider } from "@/registry/fastwa/ui/emoji"
import { AppNav } from "./app-nav"
import { CartDialog } from "./cart-dialog"
import { ChatDialogs } from "./chat-dialogs"
import { ConfirmDialog } from "./confirm-dialog"
import { ContactInfo, EditContact } from "./contact-info"
import { Conversation } from "./conversation"
import { ForwardDialog } from "./forward-dialog"
import { GroupPermissions } from "./group-permissions"
import { NewChatDrawer, NewContactDrawer, StarredDrawer } from "./left-drawers"
import { ListDialogs } from "./list-dialogs"
import { LockDialogs } from "./lock-dialogs"
import { MessageDialogs } from "./message-dialogs"
import { PeopleDialogs } from "./people-dialogs"
import { SidePanels } from "./side-panels"
import { Sidebar } from "./sidebar"
import { ChatContext, useChatState } from "./use-chat"

/**
 * Columns as in the web client: the list takes 30% (40% up to 1300px, 45% up to
 * 900px) and the right panel floats over the conversation up to 1300px. Under
 * 748px the app stops shrinking and its container scrolls.
 */
export function ChatApp() {
  const state = useChatState()
  return (
    <ChatContext value={state}>
      <EmojiSpriteProvider>
        <TooltipProvider>
          <div className="@container relative flex h-full min-h-[640px] w-full min-w-[748px] overflow-hidden bg-background">
            <AppNav />

            <StarredDrawer />

            {/* Sidebar */}
            <NewContactDrawer />
            <NewChatDrawer />
            <Sidebar />

            {/* Conversation */}
            <Conversation />

            <SidePanels />

            <GroupPermissions />
            <EditContact />
            <ContactInfo />

            <MessageDialogs />
            <ChatDialogs />

            <LockDialogs />
            <ConfirmDialog />

            <ListDialogs />

            <PeopleDialogs />

            <CartDialog />

            <ForwardDialog />

            <Toaster />
          </div>
        </TooltipProvider>
      </EmojiSpriteProvider>
    </ChatContext>
  )
}
