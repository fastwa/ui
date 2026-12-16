"use client"

import * as React from "react"
import {
  FlowNavbar,
  FlowDrawer,
  FlowResponseView,
} from "@/registry/fastwa/ui/flow"
import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import {
  ChatThemeDrawer,
  DEFAULT_CHAT_THEME,
  type ChatThemeStep,
} from "@/registry/fastwa/ui/chat-theme"
import {
  MessageBubble,
  MessageContent,
} from "@/registry/fastwa/ui/message-bubble"
import { SidePanel, SidePanelHeader } from "@/registry/fastwa/ui/side-panel"
import { toast } from "@/registry/fastwa/ui/toast"
import {
  ChatSearchDrawer,
  type SearchHit,
} from "@/registry/fastwa/ui/chat-search-drawer"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/fastwa/ui/tabs"
import { MediaGalleryEmpty } from "@/registry/fastwa/ui/media-viewer"
import {
  MessageInfoDrawer,
  MessageInfoItem,
  MessageInfoPreview,
  MessageInfoSection,
  MessageInfoTime,
} from "@/registry/fastwa/ui/message-info-drawer"
import { type Message, previewOf } from "./data"
import { AppointmentFlow } from "./appointment-flow"
import { useChat } from "./use-chat"

export function SidePanels() {
  const [confirmingClear, setConfirmingClear] = React.useState(false)
  const [themeStep, setThemeStep] = React.useState<ChatThemeStep>("main")
  const {
    panel,
    setPanel,
    active,
    searchQuery,
    setSearchQuery,
    recentSearches,
    setRecentSearches,
    messages,
    send,
    themes,
    setThemes,
  } = useChat()
  return (
    <>
      {panel === "media" && (
        <div className="absolute inset-y-0 end-0 z-30 w-[max(30%,320px)] max-w-[566px] shrink-0 @min-[1301px]:relative @min-[1301px]:z-auto">
          <SidePanel>
            <SidePanelHeader
              title="Media, links and docs"
              onClose={() => setPanel("info")}
            />
            <Tabs defaultValue="media" className="min-h-0 flex-1">
              <TabsList className="mx-4">
                <TabsTrigger value="media">Media</TabsTrigger>
                <TabsTrigger value="docs">Docs</TabsTrigger>
                <TabsTrigger value="links">Links</TabsTrigger>
              </TabsList>
              {(["media", "docs", "links"] as const).map((t) => (
                <TabsContent key={t} value={t}>
                  <MediaGalleryEmpty
                    tab={t}
                    onViewAll={() => toast("Opening media from all chats")}
                  />
                </TabsContent>
              ))}
            </Tabs>
          </SidePanel>
        </div>
      )}
      {panel === "search" && (
        <div className="absolute inset-y-0 end-0 z-30 w-[max(30%,320px)] max-w-[566px] shrink-0 @min-[1301px]:relative @min-[1301px]:z-auto">
          <SidePanel>
            <SidePanelHeader
              title="Search messages"
              onClose={() => setPanel(null)}
            />
            <ChatSearchDrawer
              title={active.name}
              query={searchQuery}
              onQueryChange={setSearchQuery}
              onPickDate={() => toast("Date picker would open here")}
              recent={recentSearches}
              onClearRecent={() => setRecentSearches([])}
              confirmingClear={confirmingClear}
              onConfirmingClearChange={setConfirmingClear}
              results={messages
                .filter(
                  (m): m is Extract<Message, { kind: "text" }> =>
                    m.kind === "text" &&
                    m.text.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((m): SearchHit => ({
                  id: m.id,
                  date: `Today ${m.time}`,
                  text: m.text,
                  author: m.from === "me" ? "You" : m.from,
                }))}
              onSelect={() => setPanel(null)}
            />
          </SidePanel>
        </div>
      )}

      {panel && typeof panel === "object" && "message" in panel && (
        <div className="absolute inset-y-0 end-0 z-30 w-[max(30%,320px)] max-w-[566px] shrink-0 @min-[1301px]:relative @min-[1301px]:z-auto">
          <MessageInfoDrawer onClose={() => setPanel(null)}>
            <MessageInfoPreview>
              <MessageBubble direction="outgoing" tail>
                <MessageContent
                  time={panel.message.time}
                  status={panel.message.status}
                >
                  {previewOf(panel.message)}
                </MessageContent>
              </MessageBubble>
            </MessageInfoPreview>
            {active.group ? (
              <MessageInfoSection status="read" title="Read by">
                <MessageInfoItem
                  avatar={
                    <Avatar>
                      <AvatarFallback color="pink">AN</AvatarFallback>
                    </Avatar>
                  }
                  name="Ana"
                  time={`Today at ${panel.message.time}`}
                />
                <MessageInfoItem
                  avatar={
                    <Avatar>
                      <AvatarFallback color="cobalt">PE</AvatarFallback>
                    </Avatar>
                  }
                  name="Pedro"
                  time={`Today at ${panel.message.time}`}
                />
                <MessageInfoItem
                  avatar={
                    <Avatar>
                      <AvatarFallback color="teal" />
                    </Avatar>
                  }
                  name="~ Rafa"
                  time={`Today at ${panel.message.time}`}
                  trailing="+55 11 90000-0000"
                />
              </MessageInfoSection>
            ) : (
              <>
                <MessageInfoSection status="read" title="Read">
                  <MessageInfoTime>
                    Today at {panel.message.time}
                  </MessageInfoTime>
                </MessageInfoSection>
                <MessageInfoSection status="delivered" title="Delivered">
                  <MessageInfoTime>
                    Today at {panel.message.time}
                  </MessageInfoTime>
                </MessageInfoSection>
              </>
            )}
          </MessageInfoDrawer>
        </div>
      )}

      {/* The form, or the answers already sent */}
      {panel &&
        typeof panel === "object" &&
        ("flow" in panel || "response" in panel) &&
        (() => {
          const id = "flow" in panel ? panel.flow : panel.response
          const m = messages.find((x) => x.id === id)
          if (!m || m.revoked) return null
          return (
            <div className="absolute inset-y-0 end-0 z-30 w-[max(30%,320px)] max-w-[566px] shrink-0 @min-[1301px]:relative @min-[1301px]:z-auto">
              {m.kind === "flow" && (
                <AppointmentFlow
                  key={m.id}
                  message={m}
                  onAnswer={(a) => send(a, null)}
                  onClose={() => setPanel(null)}
                />
              )}
              {m.kind === "flowResponse" && (
                <FlowDrawer
                  key={m.id}
                  autoFocus
                  onClose={() => setPanel(null)}
                  aria-label="Your response"
                  className="border-l"
                >
                  <FlowNavbar
                    title="Your response"
                    onClose={() => setPanel(null)}
                  />
                  <FlowResponseView
                    answers={m.answers}
                    className="overflow-y-auto px-4"
                  />
                </FlowDrawer>
              )}
            </div>
          )
        })()}

      {panel === "theme" && (
        <div className="absolute inset-y-0 end-0 z-30 w-[max(30%,320px)] max-w-[566px] shrink-0 @min-[1301px]:relative @min-[1301px]:z-auto">
          <ChatThemeDrawer
            step={themeStep}
            onStepChange={setThemeStep}
            value={themes[active.id] ?? DEFAULT_CHAT_THEME}
            onValueChange={(v) => setThemes((t) => ({ ...t, [active.id]: v }))}
            onClose={() => setPanel("info")}
          />
        </div>
      )}
    </>
  )
}
