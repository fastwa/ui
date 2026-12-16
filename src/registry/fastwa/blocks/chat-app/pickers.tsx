"use client"

import * as React from "react"

import { CameraCapture, useCamera } from "@/registry/fastwa/ui/camera-capture"
import {
  ContactPicker,
  useContactPicker,
} from "@/registry/fastwa/ui/contact-picker"
import { EmojiPicker, useEmojiPicker } from "@/registry/fastwa/ui/emoji-picker"
import {
  ExpressionPicker,
  type ExpressionTab,
} from "@/registry/fastwa/ui/expression-picker"
import { GifPicker } from "@/registry/fastwa/ui/gif-picker"
import {
  MediaComposer,
  useMediaComposer,
} from "@/registry/fastwa/ui/media-composer"
import {
  StickerPicker,
  useStickerPicker,
} from "@/registry/fastwa/ui/sticker-picker"
import { toast } from "@/registry/fastwa/ui/toast"
import { demoGifs, expressionsAnchor, stickerPacks } from "./data"
import { useChat } from "./use-chat"

/*
 * The kit's pickers hold no state. Each component here owns the state of one of
 * them and only mounts while it is open, so it starts clean every time.
 */

type ContactSelectProps = Omit<
  React.ComponentProps<typeof ContactPicker>,
  keyof ReturnType<typeof useContactPicker>
>

export function ContactSelect({
  defaultSelected,
  ...props
}: ContactSelectProps & { defaultSelected?: string[] }) {
  return <ContactPicker {...useContactPicker(defaultSelected)} {...props} />
}

export function ReactionEmojis(
  props: Omit<React.ComponentProps<typeof EmojiPicker>, "state">
) {
  const picker = useEmojiPicker({ variant: "reaction" })
  return <EmojiPicker state={picker} {...props} />
}

export function Camera() {
  const { setCameraOpen, setMedia } = useChat()
  const camera = useCamera()
  return (
    <CameraCapture
      state={camera}
      className="absolute inset-0 z-20"
      onClose={() => setCameraOpen(false)}
      onSend={(photo) => {
        setCameraOpen(false)
        // Caption and edits happen in the media composer, as with picked photos.
        setMedia([
          {
            id: crypto.randomUUID(),
            type: "image",
            src: URL.createObjectURL(photo),
          },
        ])
      }}
    />
  )
}

export function MediaOverlay() {
  const { media, setMedia, active, send } = useChat()
  const items = media ?? []
  const composer = useMediaComposer({ items, stickerPacks })
  return (
    <div className="absolute inset-0 z-20">
      <MediaComposer
        state={composer}
        items={items}
        onItemsChange={setMedia}
        onClose={() => setMedia(null)}
        stickerPacks={stickerPacks}
        recipient={active.name}
        onSchedule={() => toast("Schedule message would open here")}
        onSend={(items) => {
          if (items.length === 1 && items[0].viewOnce)
            send({
              kind: "viewOnce",
              media: items[0].type === "video" ? "video" : "photo",
            })
          // 4+ photos are grouped into an album, like the real client.
          else if (
            items.length >= 4 &&
            items.every((it) => it.type === "image")
          )
            send({
              kind: "album",
              images: items.map((it) => ({ id: it.id, src: it.src })),
            })
          else
            for (const it of items)
              send(
                it.type === "image"
                  ? {
                      kind: "image",
                      src: it.src,
                      caption: it.caption,
                      hd: it.hd,
                    }
                  : {
                      kind: "document",
                      name: it.name ?? "Video",
                      size: it.detail ?? "",
                    }
              )
          setMedia(null)
        }}
      />
    </div>
  )
}

export function ExpressionTray() {
  const { setTrayOpen, insertEmoji, send } = useChat()
  const [tab, setTab] = React.useState<ExpressionTab>("emoji")
  const [gifQuery, setGifQuery] = React.useState("")
  const emoji = useEmojiPicker()
  const stickers = useStickerPicker({
    packs: stickerPacks,
    favorites: stickerPacks[0].stickers.slice(0, 2),
  })
  return (
    <ExpressionPicker
      variant="floating"
      tab={tab}
      onTabChange={setTab}
      onClose={() => setTrayOpen(false)}
      anchor={expressionsAnchor}
      className="absolute bottom-[76px] left-4 z-30 h-[540px] max-h-[calc(100%-96px)] w-[min(560px,calc(100vw-1rem))]"
      emoji={
        <EmojiPicker
          state={emoji}
          className="h-full min-h-0"
          onSelect={insertEmoji}
        />
      }
      gif={
        <GifPicker
          className="h-full"
          gifs={demoGifs}
          query={gifQuery}
          onQueryChange={setGifQuery}
          attribution="Demo GIFs — connect Tenor or Giphy via onSearch"
          onSelect={(g) => {
            send({ kind: "image", src: g.src, gif: true })
            setTrayOpen(false)
          }}
        />
      }
      sticker={
        <StickerPicker
          state={stickers}
          className="h-full"
          searchPlaceholder="Search stickers via WhatsApp and GIPHY"
          packs={stickerPacks}
          onCopy={() => toast("Sticker image copied")}
          onStoreSearch={(q) => toast(`Searching the sticker store for “${q}”`)}
          onCreate={() => toast("Sticker maker would open here")}
          onSelect={(s) => send({ kind: "sticker", src: s.src })}
        />
      }
    />
  )
}
