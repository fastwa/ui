"use client"

import { IcAlternateEmail } from "@/registry/fastwa/icons/ic-alternate-email"
import { IcAttachFile } from "@/registry/fastwa/icons/ic-attach-file"
import { IcChat } from "@/registry/fastwa/icons/ic-chat"
import { IcClose } from "@/registry/fastwa/icons/ic-close"
import { IcInfo } from "@/registry/fastwa/icons/ic-info"
import { IcShoppingCart } from "@/registry/fastwa/icons/ic-shopping-cart"
import { Button } from "@/registry/fastwa/ui/button"
import { PinnedMessagesBanner } from "@/registry/fastwa/ui/chat-extras"
import {
  IntroPanel,
  ConversationPanel,
} from "@/registry/fastwa/ui/conversation-panel"
import {
  chatThemeStyle,
  DEFAULT_CHAT_THEME,
} from "@/registry/fastwa/ui/chat-theme"
import { ScrollToBottom } from "@/registry/fastwa/ui/scroll-to-bottom"
import { ConversationFooter, ConversationOverlays } from "./conversation-footer"
import { ConversationHeader } from "./conversation-header"
import { previewOf } from "./data"
import { MessageThread } from "./message-thread"
import { useChat } from "./use-chat"

export function Conversation() {
  const {
    chatClosed,
    themes,
    active,
    setDragging,
    dragging,
    setMedia,
    send,
    pinned,
    messages,
    setPinned,
    descBanner,
    setPanel,
    setDescBanner,
    atBottom,
    scrollToEnd,
    setCartOpen,
  } = useChat()
  return chatClosed ? (
    /* After "Close chat" */
    <IntroPanel icon={<IcChat />} title="Fastwa">
      Send and receive messages without keeping your phone online.
    </IntroPanel>
  ) : (
    <ConversationPanel
      pattern={
        (themes[active.id] ?? DEFAULT_CHAT_THEME).doodles &&
        !themes[active.id]?.image
      }
      style={chatThemeStyle(themes[active.id] ?? DEFAULT_CHAT_THEME)}
      onDragEnter={(e) =>
        e.dataTransfer.types.includes("Files") && setDragging(true)
      }
      onDragOver={(e) => dragging && e.preventDefault()}
      onDragLeave={(e) =>
        !e.currentTarget.contains(e.relatedTarget as Node) && setDragging(false)
      }
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        const files = [...e.dataTransfer.files]
        const images = files.filter((f) => f.type.startsWith("image/"))
        if (images.length)
          setMedia(
            images.map((f, i) => ({
              id: `drop${i}`,
              type: "image" as const,
              src: URL.createObjectURL(f),
            }))
          )
        else
          for (const f of files)
            send({
              kind: "document",
              name: f.name,
              size: `${Math.max(1, Math.round(f.size / 1024))} kB`,
            })
      }}
    >
      {dragging && (
        /* Absolute, full size, z 1002 */
        <div className="pointer-events-none absolute inset-0 z-[1002] flex flex-col items-center justify-center gap-3 bg-background/85 text-muted-foreground">
          <IcAttachFile className="size-12" />
          <span className="text-base">Drop files here</span>
        </div>
      )}
      <ConversationHeader />

      {pinned.length > 0 &&
        (() => {
          const pm = messages.find((x) => x.id === pinned[pinned.length - 1])
          return (
            pm && (
              <PinnedMessagesBanner
                aria-label="Go to message"
                total={pinned.length}
                current={pinned.length - 1}
                onUnpin={() => setPinned((p) => p.filter((x) => x !== pm.id))}
                onClick={() =>
                  document
                    .getElementById(`msg-${pm.id}`)
                    ?.scrollIntoView({ block: "center", behavior: "smooth" })
                }
              >
                {previewOf(pm)}
              </PinnedMessagesBanner>
            )
          )
        })()}
      {active.id === "1" && descBanner && pinned.length === 0 && (
        <div className="flex h-12 shrink-0 items-center gap-3 border-b bg-background px-4 text-sm">
          <IcInfo className="size-4 shrink-0 text-muted-foreground" />
          <button
            type="button"
            onClick={() => setPanel("info")}
            className="min-w-0 flex-1 cursor-pointer truncate text-left"
          >
            <span className="font-medium">Group description</span>{" "}
            <span className="text-muted-foreground">
              · Product team: roadmap, prototypes and releases.
            </span>
          </button>
          <button
            type="button"
            aria-label="Close"
            onClick={() => setDescBanner(false)}
            className="flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-wa-highlight"
          >
            <IcClose className="size-4" />
          </button>
        </div>
      )}
      <MessageThread />

      {!atBottom && (
        <ScrollToBottom unread={2} onClick={() => scrollToEnd(true)} />
      )}
      {active.group && active.id === "1" && !atBottom && (
        <button
          type="button"
          aria-label="Scroll to mentions"
          onClick={() => scrollToEnd(true)}
          className="absolute right-5 bottom-[136px] z-10 flex size-[42px] cursor-pointer items-center justify-center rounded-full bg-background text-primary shadow-wa-floating"
        >
          <IcAlternateEmail className="size-5" />
        </button>
      )}

      {active.id === "4" && (
        /* Jump to the cart */
        <Button
          variant="tonal"
          size="sm"
          className="absolute right-5 bottom-[136px] z-10 shadow-wa-floating"
          onClick={() => setCartOpen(true)}
        >
          <IcShoppingCart /> View cart
        </Button>
      )}
      <ConversationFooter />

      <ConversationOverlays />
    </ConversationPanel>
  )
}
