"use client"

import * as React from "react"
import { BellOff, Copy, Info, Lock, Moon, Phone, Pin, Plus, Reply, Search, Star, Sun, Trash2, UserPlus, Video } from "lucide-react"

import { AlertBanner, AlertBannerContent, AlertBannerDescription, AlertBannerTitle } from "@/registry/fastwa/ui/alert-banner"
import { AttachMenu } from "@/registry/fastwa/ui/attach-menu"
import { GetAppButton, InactiveTabScreen, LoadingScreen, LogoutScreen, SmsRegistration, TermsUpdateNotice } from "@/registry/fastwa/ui/app-screens"
import { AudioRecorder } from "@/registry/fastwa/ui/audio-recorder"
import { ActionTile, ActionTileGroup } from "@/registry/fastwa/ui/action-tile"
import { Avatar, AvatarFallback, AvatarIndicator, type AvatarColor } from "@/registry/fastwa/ui/avatar"
import { Badge, BadgeDot } from "@/registry/fastwa/ui/badge"
import { Button } from "@/registry/fastwa/ui/button"
import { CallLogItem, CallScreen, DefaultCallControls, IncomingCall, ParticipantTile, CallGrid, CallHeader } from "@/registry/fastwa/ui/call"
import { MentionSuggestions, PinnedMessageBar, QrLogin, SelectionToolbar } from "@/registry/fastwa/ui/chat-extras"
import { Checkbox } from "@/registry/fastwa/ui/checkbox"
import { Chip } from "@/registry/fastwa/ui/chip"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuTrigger } from "@/registry/fastwa/ui/context-menu"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/registry/fastwa/ui/dialog"
import { EmojiPicker } from "@/registry/fastwa/ui/emoji-picker"
import { Input } from "@/registry/fastwa/ui/input"
import { Kbd, Shortcut } from "@/registry/fastwa/ui/kbd"
import { List, ListItem, ListItemContent, ListItemDescription, ListItemIcon, ListItemTitle, ListItemTrailing } from "@/registry/fastwa/ui/list"
import { ContactMessage, ContactMessageAction, DeletedMessage, DocumentMessage, ForwardedLabel, LocationMessage, PollMessage } from "@/registry/fastwa/ui/message-attachments"
import { MessageBubble, MessageContent, MessageMeta } from "@/registry/fastwa/ui/message-bubble"
import { MessageStatus } from "@/registry/fastwa/ui/message-status"
import { NativeSelect, NativeSelectOption } from "@/registry/fastwa/ui/native-select"
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/fastwa/ui/popover"
import { Progress } from "@/registry/fastwa/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/registry/fastwa/ui/radio-group"
import { ReactionPicker } from "@/registry/fastwa/ui/reaction-picker"
import { SearchInput } from "@/registry/fastwa/ui/search-input"
import { Separator } from "@/registry/fastwa/ui/separator"
import { ChatListItemSkeleton, Skeleton } from "@/registry/fastwa/ui/skeleton"
import { Slider } from "@/registry/fastwa/ui/slider"
import { Spinner } from "@/registry/fastwa/ui/spinner"
import { StatusRing } from "@/registry/fastwa/ui/status"
import { Switch } from "@/registry/fastwa/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/fastwa/ui/tabs"
import { Toaster, toast } from "@/registry/fastwa/ui/toast"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/fastwa/ui/tooltip"
import { VoiceMessage } from "@/registry/fastwa/ui/voice-message"
import { ChatApp } from "@/registry/fastwa/blocks/chat-app/chat-app"
import { CallsApp } from "@/registry/fastwa/blocks/calls-app/calls-app"
import { StatusApp } from "@/registry/fastwa/blocks/status-app/status-app"
import { EmojiSpriteProvider } from "@/registry/fastwa/ui/emoji"
import { CommunitiesApp } from "@/registry/fastwa/blocks/communities-app/communities-app"
import { SettingsApp } from "@/registry/fastwa/blocks/settings-app/settings-app"
import { ChannelListItem, ChannelPost, ChannelSuggestion } from "@/registry/fastwa/ui/channel"
import { ContactPicker } from "@/registry/fastwa/ui/contact-picker"
import { AlbumMessage, EventMessage, ViewOnceMessage } from "@/registry/fastwa/ui/message-media"
import { ShortcutsDialog } from "@/registry/fastwa/ui/shortcuts-dialog"

const colors: AvatarColor[] = ["green", "teal", "sky-blue", "cobalt", "purple", "pink", "red", "orange", "yellow", "brown", "gray"]

function Section({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`flex flex-col gap-4 rounded-3xl bg-background p-6 ${className ?? ""}`}>
      <h2 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{title}</h2>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </section>
  )
}

function Wallpaper({ children }: { children: React.ReactNode }) {
  return <div className="flex w-full flex-col gap-2 rounded-2xl bg-wa-chat-wallpaper p-4">{children}</div>
}

function Av({ name, color, size = "default" }: { name: string; color: AvatarColor; size?: "sm" | "default" | "md" | "lg" }) {
  return (
    <Avatar size={size}>
      <AvatarFallback color={color}>{name}</AvatarFallback>
    </Avatar>
  )
}

export function Showcase() {
  const [dark, setDark] = React.useState(false)
  const [following, setFollowing] = React.useState(false)
  const [shortcutsOpen, setShortcutsOpen] = React.useState(false)
  const [chip, setChip] = React.useState(true)
  const [poll, setPoll] = React.useState<string[]>(["b"])
  const [muted, setMuted] = React.useState(false)
  const [cam, setCam] = React.useState(false)

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
  }, [dark])

  return (
    <EmojiSpriteProvider>
    <div className="min-h-svh bg-wa-wash text-foreground">
      <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-background/90 px-6 backdrop-blur">
        <h1 className="flex-1 text-[22px] font-bold">Fastwa UI</h1>
        <Button variant="ghost" size="icon" aria-label="Toggle theme" onClick={() => setDark((d) => !d)}>
          {dark ? <Sun /> : <Moon />}
        </Button>
      </header>

      {/* Blocks */}
      <div className="mx-auto max-w-[1400px] px-6 pt-6">
        <Tabs defaultValue="chats">
          <TabsList variant="pill">
            <TabsTrigger value="chats">Chats</TabsTrigger>
            <TabsTrigger value="calls">Calls</TabsTrigger>
            <TabsTrigger value="status">Status</TabsTrigger>
            <TabsTrigger value="communities">Communities</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          {(["chats", "calls", "status", "communities", "settings"] as const).map((t) => (
            <TabsContent key={t} value={t}>
              <div className="h-[800px] overflow-hidden rounded-3xl border shadow-wa-floating">
                {t === "chats" ? <ChatApp /> : t === "calls" ? <CallsApp /> : t === "status" ? <StatusApp /> : t === "communities" ? <CommunitiesApp /> : <SettingsApp />}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-4 p-6 lg:grid-cols-2 xl:grid-cols-3">
        <Section title="Button">
          <Button>Filled</Button>
          <Button variant="tonal">Tonal</Button>
          <Button variant="gray">Gray</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="borderless">Borderless</Button>
          <Button variant="destructive-tonal"><Trash2 /> Delete</Button>
          <Button size="sm"><Plus /> Small</Button>
          <Button size="lg"><Video /> Large</Button>
          <Button size="icon" aria-label="Add"><Plus /></Button>
          <Button variant="tonal" size="icon" aria-label="Video"><Video /></Button>
          <Button disabled>Disabled</Button>
        </Section>

        <Section title="Avatar & status ring">
          {colors.map((c, i) => (
            <Avatar key={c} size="md">
              <AvatarFallback color={c}>{i % 3 ? String.fromCharCode(65 + i) + "B" : undefined}</AvatarFallback>
            </Avatar>
          ))}
          <Avatar size="md"><AvatarFallback color="cobalt">ON</AvatarFallback><AvatarIndicator /></Avatar>
          <StatusRing total={1} seen={0}><Av name="S1" color="teal" /></StatusRing>
          <StatusRing total={4} seen={2}><Av name="S4" color="purple" /></StatusRing>
          <StatusRing total={3} seen={3}><Av name="SN" color="orange" /></StatusRing>
          <StatusRing total={2} closeFriends><Av name="CF" color="pink" /></StatusRing>
        </Section>

        <Section title="Badge, ticks, spinner, progress">
          <Badge>3</Badge>
          <Badge>128</Badge>
          <Badge variant="muted">12</Badge>
          <BadgeDot />
          <Badge variant="tonal" size="lg">Business</Badge>
          <Badge variant="secondary" size="lg">Admin</Badge>
          <Badge variant="outline" size="lg">Draft</Badge>
          <MessageStatus status="pending" />
          <MessageStatus status="sent" />
          <MessageStatus status="delivered" />
          <MessageStatus status="read" />
          <MessageStatus status="error" />
          <Spinner />
          <Spinner size={40} track />
          <Spinner size={40} progress={65} />
          <div className="flex w-full flex-col gap-3">
            <Progress value={42} />
            <Progress />
          </div>
        </Section>

        <Section title="Chips & tabs">
          <Chip selected>All</Chip>
          <Chip>Unread</Chip>
          <Chip selected={chip} onClick={() => setChip((v) => !v)}>Favorites</Chip>
          <Chip>Groups</Chip>
          <Chip><Plus /></Chip>
          <Tabs defaultValue="media" className="w-full">
            <TabsList>
              <TabsTrigger value="media">Media</TabsTrigger>
              <TabsTrigger value="docs">Docs</TabsTrigger>
              <TabsTrigger value="links">Links</TabsTrigger>
            </TabsList>
            <TabsContent value="media" className="grid grid-cols-4 gap-1 pt-2">
              {Array.from({ length: 8 }, (_, i) => <Skeleton key={i} className="aspect-square rounded-md" />)}
            </TabsContent>
            <TabsContent value="docs" className="pt-2 text-sm text-muted-foreground">No docs</TabsContent>
            <TabsContent value="links" className="pt-2 text-sm text-muted-foreground">No links</TabsContent>
          </Tabs>
        </Section>

        <Section title="Inputs">
          <SearchInput />
          <Input placeholder="Your name" />
          <label className="flex items-center gap-3 text-sm"><Switch defaultChecked /> Read receipts</label>
          <label className="flex items-center gap-3 text-sm"><Checkbox defaultChecked /> Remember</label>
          <label className="flex items-center gap-3 text-sm"><Checkbox shape="circle" defaultChecked /> Select</label>
          <RadioGroup defaultValue="all" className="w-full grid-cols-3">
            {["all", "contacts", "nobody"].map((v) => (
              <label key={v} className="flex items-center gap-3 text-sm capitalize"><RadioGroupItem value={v} /> {v}</label>
            ))}
          </RadioGroup>
          <Slider defaultValue={[60]} />
          <NativeSelect defaultValue="7d" aria-label="Default message timer" className="w-full">
            <NativeSelectOption value="24h">24 hours</NativeSelectOption>
            <NativeSelectOption value="7d">7 days</NativeSelectOption>
            <NativeSelectOption value="90d">90 days</NativeSelectOption>
            <NativeSelectOption value="off">Off</NativeSelectOption>
          </NativeSelect>
        </Section>

        <Section title="Overlays">
          <Tooltip>
            <TooltipTrigger asChild><Button variant="gray">Tooltip</Button></TooltipTrigger>
            <TooltipContent>New chat <Shortcut modifiers={["ctrl", "alt"]} keys={["N"]} /></TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild><Button variant="gray">With caret</Button></TooltipTrigger>
            <TooltipContent arrow>Pinned chats stay on top</TooltipContent>
          </Tooltip>
          <Popover>
            <PopoverTrigger asChild><Button variant="gray">Popover</Button></PopoverTrigger>
            <PopoverContent arrow className="text-sm">Disappearing messages are on. New messages vanish after 7 days.</PopoverContent>
          </Popover>
          <Dialog>
            <DialogTrigger asChild><Button variant="outline">Dialog</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Delete this chat?</DialogTitle>
                <DialogDescription>Messages will only be removed from this device.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <DialogClose asChild><Button variant="destructive">Delete chat</Button></DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button variant="tonal" onClick={() => toast("Chat archived", { action: { label: "Undo", onClick: () => {} } })}>Toast</Button>
          <AttachMenu onSelect={(o) => toast(`Selected: ${o}`)}>
            <Button variant="gray" size="icon" aria-label="Attach"><Plus /></Button>
          </AttachMenu>
          <ContextMenu>
            <ContextMenuTrigger className="flex h-20 w-full items-center justify-center rounded-xl border border-dashed text-sm text-muted-foreground">
              Right-click here
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuItem><Reply /> Reply <ContextMenuShortcut>R</ContextMenuShortcut></ContextMenuItem>
              <ContextMenuItem><Copy /> Copy</ContextMenuItem>
              <ContextMenuItem><Pin /> Pin</ContextMenuItem>
              <ContextMenuItem><Star /> Star</ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem variant="destructive"><Trash2 /> Delete</ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Kbd>Esc</Kbd> <Shortcut modifiers={["mod", "shift"]} keys={["M"]} platform="mac" />
          </div>
        </Section>

        <Section title="Reactions & emoji picker" className="xl:row-span-2">
          <ReactionPicker selected="❤️" onSelect={() => {}} onMore={() => {}} />
          <div className="w-full overflow-hidden rounded-2xl border">
            <EmojiPicker onSelect={(e) => toast(`Picked ${e}`)} />
          </div>
        </Section>

        <Section title="Message types">
          <Wallpaper>
            <MessageBubble direction="incoming" tail>
              <ForwardedLabel />
              <MessageContent time="10:02">Forwarded text message</MessageContent>
            </MessageBubble>
            <MessageBubble direction="outgoing" tail>
              <VoiceMessage duration={42} played avatar={<Av name="EU" color="green" size="md" />} time="10:03" meta={<MessageStatus status="read" />} />
            </MessageBubble>
            <MessageBubble direction="incoming">
              <DocumentMessage name="Contrato-2026.pdf" pages={3} size="240 kB" onDownload={() => {}} />
              <MessageMeta className="justify-end px-[7px] pb-[3px]" time="10:04" />
            </MessageBubble>
            <MessageBubble direction="incoming">
              <MessageContent time="10:05"><DeletedMessage /></MessageContent>
            </MessageBubble>
          </Wallpaper>
        </Section>

        <Section title="Poll, contact & location">
          <Wallpaper>
            <MessageBubble direction="outgoing" tail>
              <PollMessage
                question="Onde almoçamos?"
                selected={poll}
                onVote={(id) => setPoll([id])}
                options={[
                  { id: "a", label: "Japonês", votes: poll.includes("a") ? 3 : 2 },
                  { id: "b", label: "Italiano", votes: poll.includes("b") ? 4 : 3 },
                ]}
              />
              <MessageMeta className="justify-end px-[7px] pb-[3px]" time="11:20" status="read" />
            </MessageBubble>
            <MessageBubble direction="incoming" tail>
              <ContactMessage
                name="Carla Mendes"
                avatar={<Av name="CM" color="purple" size="md" />}
                actions={<><ContactMessageAction>Message</ContactMessageAction><ContactMessageAction>Add contact</ContactMessageAction></>}
              />
            </MessageBubble>
            <MessageBubble direction="incoming">
              <LocationMessage name="Escritório" address="Av. Paulista, 1000 — São Paulo" />
              <MessageMeta className="justify-end px-[7px] pb-[3px]" time="11:24" />
            </MessageBubble>
          </Wallpaper>
        </Section>

        <Section title="Calls">
          <div className="w-full overflow-hidden rounded-2xl border" role="list">
            <CallLogItem avatar={<Av name="MC" color="pink" size="md" />} name="Marina Costa" direction="incoming" type="video" time="10:12" />
            <CallLogItem avatar={<Av name="LA" color="cobalt" size="md" />} name="Lucas Almeida" direction="missed" time="09:40" count={2} />
          </div>
          <IncomingCall avatar={<Av name="RS" color="teal" />} name="Rafael Souza" type="voice" />
          <div className="h-[340px] w-full overflow-hidden rounded-2xl">
            <CallScreen>
              <CallHeader title="Equipe Produto" status="04:12" />
              <CallGrid>
                <ParticipantTile name="Ana" speaking avatar={<Av name="AN" color="pink" size="lg" />} />
                <ParticipantTile name="You" muted={muted} avatar={<Av name="EU" color="green" size="lg" />} />
              </CallGrid>
              <DefaultCallControls muted={muted} cameraOff={cam} onToggleMute={() => setMuted((m) => !m)} onToggleCamera={() => setCam((c) => !c)} onEnd={() => {}} />
            </CallScreen>
          </div>
        </Section>

        <Section title="List, banners & skeleton">
          <List className="w-full">
            <ListItem>
              <ListItemIcon><Lock /></ListItemIcon>
              <ListItemContent><ListItemTitle>Privacy</ListItemTitle><ListItemDescription>Blocked contacts, disappearing messages</ListItemDescription></ListItemContent>
              <ListItemTrailing chevron />
            </ListItem>
            <ListItem interactive={false}>
              <ListItemIcon><BellOff /></ListItemIcon>
              <ListItemContent><ListItemTitle>Mute notifications</ListItemTitle></ListItemContent>
              <Switch />
            </ListItem>
          </List>
          <Separator />
          <AlertBanner variant="accent" onDismiss={() => {}}>
            <Info />
            <AlertBannerContent>
              <AlertBannerTitle>Get notified of new messages</AlertBannerTitle>
              <AlertBannerDescription>Turn on desktop notifications</AlertBannerDescription>
            </AlertBannerContent>
          </AlertBanner>
          <AlertBanner variant="warning"><Info />Phone not connected</AlertBanner>
          <div className="w-full"><ChatListItemSkeleton /><ChatListItemSkeleton /></div>
        </Section>

        <Section title="Composer states">
          <div className="w-full overflow-hidden rounded-2xl bg-wa-chat-wallpaper">
            <PinnedMessageBar total={2} current={0} onUnpin={() => {}}>Sprint review às 15h</PinnedMessageBar>
            <div className="h-6" />
            <MentionSuggestions
              items={[
                { id: "1", name: "Ana", subtitle: "+55 11 90000-0001", avatar: <Av name="AN" color="pink" /> },
                { id: "2", name: "Pedro", subtitle: "+55 11 90000-0002", avatar: <Av name="PE" color="cobalt" /> },
              ]}
            />
            <AudioRecorder seconds={12} levels={Array.from({ length: 40 }, (_, i) => 0.3 + 0.6 * Math.abs(Math.sin(i / 2.3)))} />
            <SelectionToolbar count={3} />
          </div>
        </Section>

        <Section title="Action tiles">
          <ActionTileGroup>
            <ActionTile icon={<Phone />} label="Audio" />
            <ActionTile icon={<Video />} label="Video" />
            <ActionTile icon={<UserPlus />} label="Add" />
            <ActionTile icon={<Search />} label="Search" loading />
          </ActionTileGroup>
        </Section>
        <Section title="Channels & communities">
          <div className="w-full">
            <ChannelListItem avatar={<Av name="TN" color="teal" />} name="Tech News" verified preview="Novo release disponível" time="09:12" unread={4} />
            <ChannelSuggestion avatar={<Av name="DS" color="purple" />} name="Design System" verified followers="12,4 mil seguidores" following={following} onFollow={() => setFollowing((f) => !f)} />
            <div className="mx-3 flex h-[72px] items-center gap-3 px-3">
              <Avatar size="md" shape="square"><AvatarFallback color="green">CO</AvatarFallback></Avatar>
              <span className="text-base">Comunidade do Bairro</span>
            </div>
          </div>
          <div className="w-full rounded-2xl bg-wa-chat-wallpaper p-4">
            <ChannelPost time="09:12" reactions={[["❤️", 1200], ["👍", 340], ["😮", 12]]} onShare={() => toast("Forward")}>
              Versão 2.0 lançada com modo escuro e novos atalhos.
            </ChannelPost>
          </div>
        </Section>

        <Section title="Album, event & view once">
          <div className="flex w-full flex-col gap-2 rounded-2xl bg-wa-chat-wallpaper p-4">
            <MessageBubble direction="incoming" tail>
              <AlbumMessage
                images={["#1daa61", "#5e47de", "#d42a66", "#027eb5", "#c4532d"].map((c, i) => ({ id: String(i), src: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="100%" height="100%" fill="${c}"/></svg>`)}` }))}
                footer={<MessageMeta className="justify-end px-1 pt-1" time="10:40" />}
              />
            </MessageBubble>
            <MessageBubble direction="outgoing" tail>
              <EventMessage title="Sprint review" date="Sex, 15:00 – 16:00" location="Sala 3" going={3} onRespond={() => toast("RSVP")} />
              <MessageMeta className="justify-end px-[7px] pb-[3px]" time="10:41" status="read" />
            </MessageBubble>
            <MessageBubble direction="incoming"><ViewOnceMessage time="10:42" /></MessageBubble>
            <MessageBubble direction="outgoing"><ViewOnceMessage kind="video" opened time="10:43" /></MessageBubble>
          </div>
        </Section>

        <Section title="Contact picker & shortcuts">
          <div className="h-[340px] w-full overflow-hidden rounded-2xl border">
            <ContactPicker
              onConfirm={(ids) => toast(`${ids.length} selected`)}
              contacts={["Ana Paula", "Beatriz Lima", "Bruno Reis", "Carla Mendes", "Lucas Almeida", "Marina Costa"].map((n, i) => ({
                id: String(i),
                name: n,
                subtitle: "Disponível",
                avatar: <Av name={n.split(" ").map((w) => w[0]).join("")} color={(["pink", "cobalt", "teal", "purple", "orange", "green"] as AvatarColor[])[i]} />,
              }))}
            />
          </div>
          <Button variant="outline" onClick={() => setShortcutsOpen(true)}>Keyboard shortcuts</Button>
          <ShortcutsDialog open={shortcutsOpen} onOpenChange={setShortcutsOpen} />
        </Section>
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-6 px-6 pb-6 md:grid-cols-2 xl:grid-cols-3">
        <Section title="App screens: loading">
          <div className="w-full overflow-hidden rounded-2xl border"><LoadingScreen progress={64} /></div>
          <div className="w-full overflow-hidden rounded-2xl border"><LoadingScreen progress={100} stage="organizing" /></div>
        </Section>
        <Section title="App screens: session">
          <div className="w-full overflow-hidden rounded-2xl border"><InactiveTabScreen onUseHere={() => toast("Using WhatsApp here")} /></div>
          <div className="w-full overflow-hidden rounded-2xl border"><LogoutScreen /></div>
        </Section>
        <Section title="App screens: register">
          <div className="flex w-full justify-center rounded-2xl bg-wa-wash p-4"><SmsRegistration onLinkDevice={() => toast("Link device")} onHelp={() => toast("Contact WhatsApp")} /></div>
          <TermsUpdateNotice className="border" onReview={() => toast("Review terms")} onLater={() => toast("Later")}>
            We&apos;re updating our terms and privacy policy. Review them to keep using WhatsApp.
          </TermsUpdateNotice>
          <GetAppButton onClick={() => toast("Get the app")} />
        </Section>
      </div>

      <div className="mx-auto max-w-[1400px] px-6 pb-10">
        <QrLogin
          steps={[
            "Open the app on your phone",
            <>Tap <b>Menu</b> or <b>Settings</b> and select <b>Linked devices</b></>,
            "Tap on Link a device",
            "Point your phone to this screen to capture the QR code",
          ]}
          qr={<div className="size-full bg-[repeating-conic-gradient(#0a0a0a_0_25%,#fff_0_50%)] bg-size-[24px_24px]" />}
          footer={<label className="flex items-center gap-3"><Checkbox defaultChecked /> Stay logged in on this browser</label>}
        />
      </div>
      <Toaster />
    </div>
    </EmojiSpriteProvider>
  )
}
