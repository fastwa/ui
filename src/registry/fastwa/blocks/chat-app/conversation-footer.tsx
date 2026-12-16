"use client"

import { IcClose } from "@/registry/fastwa/icons/ic-close"
import { IcContentCopy } from "@/registry/fastwa/icons/ic-content-copy"
import { IcDelete } from "@/registry/fastwa/icons/ic-delete"
import { IcFastForward } from "@/registry/fastwa/icons/ic-fast-forward"
import { IcGrade } from "@/registry/fastwa/icons/ic-grade"
import { AttachMenu } from "@/registry/fastwa/ui/attach-menu"
import { AudioComposer } from "@/registry/fastwa/ui/audio-composer"
import {
  Avatar,
  AvatarFallback,
  getAvatarColor,
} from "@/registry/fastwa/ui/avatar"
import { Button } from "@/registry/fastwa/ui/button"
import { ComposerMentions, useMentions } from "@/registry/fastwa/ui/chat-extras"
import { Composer, ComposerNotice } from "@/registry/fastwa/ui/composer"
import { ReplyPreview } from "@/registry/fastwa/ui/reply-preview"
import { toast } from "@/registry/fastwa/ui/toast"
import { authorAvatar, authorColors, previewOf, svgData } from "./data"
import { Camera, ExpressionTray, MediaOverlay } from "./pickers"
import { useChat } from "./use-chat"

const MENTION_MEMBERS = ["Ana", "Carla", "Pedro"].map((name) => ({
  id: name,
  name,
  avatar: (
    <Avatar size="sm">
      <AvatarFallback color={authorAvatar[name] ?? getAvatarColor(name)} />
    </Avatar>
  ),
}))

export function ConversationFooter() {
  const {
    msgSelect,
    setMsgSelect,
    star,
    messages,
    setForwarding,
    setConfirm,
    active,
    recording,
    setRecording,
    send,
    draft,
    setDraft,
    scheduledCount,
    setScheduleLimit,
    setScheduling,
    textareaRef,
    trayOpen,
    setTrayOpen,
    setPollVariant,
    setPollOpen,
    setMedia,
    setContactsOpen,
    setCameraOpen,
    replyTo,
    setReplyTo,
  } = useChat()
  const mentions = useMentions()
  return msgSelect ? (
    <div
      role="toolbar"
      aria-label="Selected messages"
      className="flex h-[62px] shrink-0 items-center gap-2 bg-background px-4"
    >
      <Button
        variant="ghost"
        size="icon"
        aria-label="Cancel selection"
        onClick={() => setMsgSelect(null)}
      >
        <IcClose />
      </Button>
      <span className="flex-1 text-base">{msgSelect.length} selected</span>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Star"
        disabled={!msgSelect.length}
        onClick={() => {
          star(msgSelect, true)
          setMsgSelect(null)
        }}
      >
        <IcGrade />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Copy"
        disabled={!msgSelect.length}
        onClick={() => {
          const t = messages
            .filter((x) => msgSelect.includes(x.id))
            .map((x) => (x.kind === "text" ? x.text : previewOf(x)))
            .join("\n")
          void navigator.clipboard?.writeText(t)
          toast("Messages copied")
        }}
      >
        <IcContentCopy />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Forward"
        disabled={!msgSelect.length}
        onClick={() => {
          const first = messages.find((x) => msgSelect.includes(x.id))
          if (first) setForwarding({ message: first, ids: [] })
          setMsgSelect(null)
        }}
      >
        <IcFastForward />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Delete"
        disabled={!msgSelect.length}
        onClick={() => setConfirm({ kind: "deleteMessages", ids: msgSelect })}
      >
        <IcDelete />
      </Button>
    </div>
  ) : active.sendBlocked ? (
    <ComposerNotice
      action={
        active.sendBlocked === "admins" ? (
          <Button
            variant="tonal"
            size="sm"
            onClick={() => toast("Opening a chat with a group admin")}
          >
            Message admin
          </Button>
        ) : active.sendBlocked === "suspended" ? (
          <Button
            variant="tonal"
            size="sm"
            onClick={() => toast("Review requested")}
          >
            Request review
          </Button>
        ) : null
      }
    >
      {active.sendBlocked === "admins"
        ? "Only admins can send messages"
        : active.sendBlocked === "left"
          ? "You can't send messages to this group because you're no longer a member."
          : "This group was suspended for violating WhatsApp's Terms of Service."}
    </ComposerNotice>
  ) : recording ? (
    <AudioComposer
      seconds={recording.seconds}
      levels={recording.levels}
      paused={recording.paused}
      previewing={recording.preview != null}
      progress={recording.preview ?? 0}
      viewOnce={recording.viewOnce}
      onViewOnceChange={(viewOnce) =>
        setRecording((r) => r && { ...r, viewOnce })
      }
      onPreviewToggle={() =>
        setRecording(
          (r) => r && { ...r, preview: r.preview == null ? 0 : undefined }
        )
      }
      onPauseToggle={() =>
        setRecording(
          (r) => r && { ...r, paused: !r.paused, preview: undefined }
        )
      }
      onDiscard={() => setRecording(null)}
      onSend={() => {
        if (recording.viewOnce) send({ kind: "viewOnce", media: "voice" })
        else
          send({
            kind: "voice",
            duration: Math.max(1, Math.round(recording.seconds)),
          })
        setRecording(null)
      }}
    />
  ) : (
    <ComposerMentions
      state={mentions}
      className="shrink-0"
      textareaRef={textareaRef}
      value={draft}
      onValueChange={setDraft}
      items={active.group ? MENTION_MEMBERS : []}
      mentionAll={active.group}
    >
      <Composer
        maxLength={65536}
        onSchedule={(v) =>
          scheduledCount >= 3 ? setScheduleLimit(true) : setScheduling(v)
        }
        value={draft}
        onValueChange={setDraft}
        textareaRef={textareaRef}
        emojiOpen={trayOpen}
        onEmoji={() => setTrayOpen((o) => !o)}
        onVoice={() => setRecording({ seconds: 0, levels: [], paused: false })}
        onSend={(text) => {
          const url = text.match(/https?:\/\/\S+/)?.[0]
          if (url)
            send({
              kind: "link",
              text,
              url,
              title: new URL(url).hostname,
              description: "Link preview",
            })
          else send({ kind: "text", text })
        }}
        renderAttach={(btn) => (
          <AttachMenu
            onSelect={(opt) => {
              if (opt === "poll" || opt === "quiz") {
                setPollVariant(opt)
                setPollOpen(true)
              } else if (opt === "media") {
                setMedia(
                  ["#1daa61", "#5e47de", "#c4532d"].map((c, i) => ({
                    id: `media${i}`,
                    type: "image" as const,
                    src: svgData(
                      `<rect width="100%" height="100%" fill="${c}"/><circle cx="80" cy="64" r="22" fill="white" opacity=".5"/><path d="M0 160 60 96l40 40 20-20 40 44Z" fill="white" opacity=".35"/>`,
                      320,
                      240
                    ),
                  }))
                )
              } else if (opt === "contact") {
                setContactsOpen(true)
              } else if (opt === "camera") {
                setCameraOpen(true)
              } else if (opt === "document") {
                send({ kind: "document", name: "Report.xlsx", size: "84 kB" })
              } else {
                toast(
                  `${opt[0].toUpperCase()}${opt.slice(1)} picker would open here`
                )
              }
            }}
          >
            {btn}
          </AttachMenu>
        )}
        above={
          replyTo && (
            <ReplyPreview
              author={replyTo.from === "me" ? "You" : replyTo.from}
              authorClassName={
                replyTo.from === "me"
                  ? "text-wa-action-emphasized"
                  : authorColors[replyTo.from]
              }
              onClose={() => setReplyTo(null)}
            >
              {previewOf(replyTo)}
            </ReplyPreview>
          )
        }
      />
    </ComposerMentions>
  )
}

export function ConversationOverlays() {
  const { cameraOpen, media, trayOpen, recording } = useChat()
  return (
    <>
      {cameraOpen && <Camera />}
      {media && <MediaOverlay />}
      {trayOpen && !recording && <ExpressionTray />}
    </>
  )
}
