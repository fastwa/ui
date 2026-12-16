import { AiReply } from "./ai-reply"
import { Attachments } from "./attachments"
import { Calls } from "./calls"
import { Channels } from "./channels"
import { Chats } from "./chats"
import { Conversation } from "./conversation"
import { Emoji } from "./emoji"
import { FormFlow } from "./form-flow"
import { IncomingCall } from "./incoming-call"
import { InteractiveMessages } from "./interactive-messages"
import { Notices } from "./notices"
import { NotificationSettings } from "./notification-settings"
import { Order } from "./order"
import { Privacy } from "./privacy"
import { SettingsNav } from "./settings-nav"
import { SharedMedia } from "./shared-media"
import {
  SkeletonChatList,
  SkeletonChecklist,
  SkeletonForm,
  SkeletonMedia,
} from "./skeleton"
import { Song } from "./song"
import { StatusUpdates } from "./status-updates"
import { Storage } from "./storage"
import { SystemMessages } from "./system-messages"
import { UIElements } from "./ui-elements"
import { VoiceMessages } from "./voice-messages"

function CardsSkeletonRails() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-12 z-10 hidden min-[2200px]:block"
    >
      <div className="absolute top-0 left-[calc(50%-950px-var(--rail-width)-var(--gap))] grid w-(--rail-width) grid-cols-[repeat(2,var(--rail-column))] gap-(--gap) opacity-50 [--rail-column:20rem] [--rail-width:calc(var(--rail-column)*2+var(--gap))]">
        <div className="flex flex-col gap-(--gap)">
          <SkeletonMedia />
          <SkeletonChatList />
          <SkeletonForm />
        </div>
        <div className="flex flex-col gap-(--gap)">
          <SkeletonForm fields={3} />
          <SkeletonChecklist />
          <SkeletonChatList rows={3} />
        </div>
      </div>
      <div className="absolute top-0 right-[calc(50%-950px-var(--rail-width)-var(--gap))] grid w-(--rail-width) grid-cols-[repeat(2,var(--rail-column))] gap-(--gap) opacity-50 [--rail-column:20rem] [--rail-width:calc(var(--rail-column)*2+var(--gap))]">
        <div className="flex flex-col gap-(--gap)">
          <SkeletonChecklist rows={4} />
          <SkeletonMedia />
          <SkeletonForm />
        </div>
        <div className="flex flex-col gap-(--gap)">
          <SkeletonChatList rows={5} />
          <SkeletonForm fields={1} />
          <SkeletonMedia />
        </div>
      </div>
    </div>
  )
}

export function CardsDemo() {
  return (
    <div
      data-slot="demo"
      className="relative flex w-full flex-col gap-(--gap) overflow-hidden bg-wa-surface-emphasized p-6 pb-0! [--gap:--spacing(6)] min-[1900px]:p-12 min-[1900px]:[--gap:--spacing(10)]! xl:p-12 xl:[--gap:--spacing(8)] dark:bg-black"
    >
      <CardsSkeletonRails />
      <div className="relative z-10 mx-auto grid w-full gap-(--gap) min-[1400px]:grid-cols-4! min-[1900px]:grid-cols-5! md:max-w-3xl md:grid-cols-2 lg:max-w-none lg:grid-cols-3 xl:max-w-[1600px] 2xl:max-w-[1900px]">
        <div className="flex flex-col gap-(--gap)">
          <UIElements />
          <SettingsNav />
          <Privacy />
          <InteractiveMessages />
        </div>
        <div className="hidden flex-col gap-(--gap) lg:flex">
          <Conversation />
          <VoiceMessages />
          <Storage />
          <FormFlow />
          <Notices />
        </div>
        <div className="hidden flex-col gap-(--gap) min-[1400px]:flex">
          <Chats />
          <IncomingCall />
          <Order />
          <SystemMessages />
        </div>
        <div className="hidden flex-col gap-(--gap) md:flex">
          <Calls />
          <StatusUpdates />
          <Attachments />
          <Song />
        </div>
        <div className="hidden flex-col gap-(--gap) min-[1900px]:flex">
          <Emoji />
          <NotificationSettings />
          <SharedMedia />
          <AiReply />
          <Channels />
        </div>
      </div>
      <div className="absolute inset-x-0 top-0 z-1 h-40 bg-linear-to-b from-background to-transparent dark:hidden" />
      <div className="absolute inset-x-0 bottom-0 z-20 h-48 bg-linear-to-t from-background via-background/80 to-transparent lg:h-64 dark:from-black dark:via-black/80" />
    </div>
  )
}
