import {
  AlbumMessage,
  EventMessage,
  ViewOnceMessage,
} from "@/registry/fastwa/ui/message-media"
import { MessageBubble, MessageMeta } from "@/registry/fastwa/ui/message-bubble"

const photo = (color: string, w = 320, h = 240) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="${color}"/><circle cx="${w * 0.3}" cy="${h * 0.35}" r="${h * 0.1}" fill="#fff" opacity=".5"/><path d="M0 ${h} L${w * 0.35} ${h * 0.55} L${w * 0.6} ${h * 0.8} L${w * 0.75} ${h * 0.65} L${w} ${h}Z" fill="#fff" opacity=".35"/></svg>`
  )}`

export default function MessageMediaDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2 rounded-2xl bg-wa-chat-wallpaper p-4">
      <MessageBubble direction="incoming" tail>
        <AlbumMessage
          images={["#1daa61", "#5e47de", "#d42a66", "#027eb5", "#c4532d"].map(
            (c, i) => ({ id: String(i), src: photo(c, 160, 160) })
          )}
          footer={
            <MessageMeta row className="px-[3px] pt-[3px] pb-0" time="10:40" />
          }
        />
      </MessageBubble>
      <MessageBubble direction="outgoing" tail>
        <EventMessage
          title="Sprint review"
          date="Fri, 15:00 – 16:00"
          location="Room 3"
          going={3}
        />
        <MessageMeta row time="10:41" status="read" />
      </MessageBubble>
      <MessageBubble direction="incoming">
        <ViewOnceMessage received time="10:42" />
      </MessageBubble>
      <MessageBubble direction="outgoing">
        <ViewOnceMessage time="10:42" status="delivered" />
      </MessageBubble>
      <MessageBubble direction="outgoing">
        <ViewOnceMessage kind="video" opened time="10:43" status="read" />
      </MessageBubble>
    </div>
  )
}
