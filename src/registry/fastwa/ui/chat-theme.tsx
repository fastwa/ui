"use client"

import * as React from "react"
import { IcAi } from "@/registry/fastwa/icons/ic-ai"
import { IcChat } from "@/registry/fastwa/icons/ic-chat"
import { IcCheck } from "@/registry/fastwa/icons/ic-check"
import { IcImage } from "@/registry/fastwa/icons/ic-image"
import { IcRefresh } from "@/registry/fastwa/icons/ic-refresh"

import { cn } from "@/lib/utils"
import { ConversationPanel } from "@/registry/fastwa/ui/conversation-panel"
import {
  List,
  ListItem,
  ListItemContent,
  ListItemIcon,
  ListItemTitle,
  ListItemTrailing,
} from "@/registry/fastwa/ui/list"
import {
  SidePanel,
  SidePanelBody,
  SidePanelHeader,
} from "@/registry/fastwa/ui/side-panel"
import { Switch } from "@/registry/fastwa/ui/switch"

/**
 * Per-chat theme drawer. Steps:
 * main (themes grid, doodles toggle, Customize), all
 * themes, chat bubble colour and wallpaper (solid colours).
 *
 * Colours are `light-dark()` pairs so a theme follows the colour scheme;
 * leaving `bubble` / `wallpaper` empty keeps the WDS tokens. The original
 * photo wallpapers were not in the capture: `image` takes any CSS
 * background (the presets use gradients).
 */

type ChatThemeValue = {
  /** Theme id from CHAT_THEMES, "Default" or "Custom". */
  theme: string
  /** Outgoing bubble colour (CSS colour); empty = token. */
  bubble?: string
  /** Wallpaper colour (CSS colour); empty = token. */
  wallpaper?: string
  /** Wallpaper image (CSS background-image). Hides the doodles. */
  image?: string
  /** Doodle overlay on the wallpaper. */
  doodles: boolean
}

type ChatTheme = {
  id: string
  name: string
  bubble?: string
  wallpaper?: string
  image?: string
}

const CHAT_THEMES: ChatTheme[] = [
  { id: "Default", name: "Default" },
  {
    id: "Royal-Blue",
    name: "Royal Blue",
    bubble: "light-dark(#c8dcff, #0b57b0)",
  },
  { id: "Graphite", name: "Graphite", bubble: "light-dark(#e4e4e4, #474949)" },
  {
    id: "Dark-Cerulean",
    name: "Dark Cerulean",
    bubble: "light-dark(#b5d9ee, #0b6a8f)",
  },
  {
    id: "Pearl-Indigo",
    name: "Pearl Indigo",
    bubble: "light-dark(#d9d3ff, #4a3bb8)",
  },
  {
    id: "Merino-Teal",
    name: "Merino Teal",
    bubble: "light-dark(#c3ebe4, #0f6b5c)",
  },
  {
    id: "Lilac-Haze",
    name: "Lilac Haze",
    bubble: "light-dark(#d9d3ff, #4a3bb8)",
    image: "linear-gradient(135deg, #b9a7e8, #e5b8d8 50%, #9fb6e6)",
  },
  {
    id: "Blossom",
    name: "Blossom",
    bubble: "light-dark(#f2d0f0, #7a2e8a)",
    image: "linear-gradient(160deg, #f3c6c9, #e59aa6 55%, #c9707f)",
  },
  {
    id: "Apricot",
    name: "Apricot",
    bubble: "light-dark(#ffd5bd, #b8452a)",
    image: "linear-gradient(150deg, #ffd29a, #f39a4c 60%, #e0763a)",
  },
  {
    id: "Seaside",
    name: "Seaside",
    bubble: "light-dark(#c3ebe4, #0f6b5c)",
    image: "linear-gradient(180deg, #b7d3e6 0 42%, #6fb3b8 50%, #e8d6b8)",
  },
  {
    id: "Feather",
    name: "Feather",
    bubble: "light-dark(#c8dcff, #0b57b0)",
    image: "linear-gradient(140deg, #cfe0ef, #8fb2d6 60%, #6d93bd)",
  },
]

const BUBBLE_COLORS = [
  "light-dark(#d9fdd3, #144d37)",
  "light-dark(#c8dcff, #0b57b0)",
  "light-dark(#b5d9ee, #0b6a8f)",
  "light-dark(#d9d3ff, #4a3bb8)",
  "light-dark(#f2d0f0, #7a2e8a)",
  "light-dark(#ffd3e2, #8f2d52)",
  "light-dark(#ffd5bd, #b8452a)",
  "light-dark(#fff3a8, #7a6410)",
  "light-dark(#c3ebe4, #0f6b5c)",
  "light-dark(#e4e4e4, #474949)",
  "light-dark(#e6e0d4, #5c5346)",
  "light-dark(#dcf5b0, #3f6b12)",
]

const WALLPAPER_COLORS = [
  "light-dark(#f5f1eb, #161717)",
  "light-dark(#e7f5ea, #0f1f17)",
  "light-dark(#eef0fb, #14172a)",
  "light-dark(#f6eefa, #1f1424)",
  "light-dark(#fdf0e8, #241912)",
  "light-dark(#e9effa, #111a26)",
  "light-dark(#dfe9ef, #0f1c22)",
  "light-dark(#e2e6e0, #181c17)",
  "light-dark(#f7ecee, #241418)",
  "light-dark(#f3f0ea, #1e1c18)",
  "light-dark(#d6e4e1, #102220)",
  "light-dark(#ffffff, #000000)",
]

const DEFAULT_CHAT_THEME: ChatThemeValue = { theme: "Default", doodles: true }

const isDefaultTheme = (v: ChatThemeValue) =>
  !v.bubble && !v.wallpaper && !v.image && v.doodles

/** Style for the conversation pane: overrides the outgoing bubble and wallpaper. */
function chatThemeStyle(
  v: Pick<ChatThemeValue, "bubble" | "wallpaper" | "image">
): React.CSSProperties {
  return {
    ...(v.bubble && { "--wa-bubble-outgoing": v.bubble }),
    ...(v.wallpaper && { "--wa-chat-wallpaper": v.wallpaper }),
    ...(v.image && {
      backgroundImage: v.image,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }),
  } as React.CSSProperties
}

/** Round colour chip: 28px, 0.5px outline. Defaults to the bubble token. */
function ChatThemePreviewChip({
  color = "var(--wa-bubble-outgoing)",
  className,
  style,
  ...props
}: React.ComponentProps<"span"> & { color?: string }) {
  return (
    <span
      data-slot="chat-theme-preview-chip"
      className={cn(
        "block size-7 rounded-full border-[0.5px] border-border",
        className
      )}
      style={{ background: color, ...style }}
      {...props}
    />
  )
}

export type ChatThemeStep = "main" | "all" | "color" | "wallpaper"

/** Miniature conversation (wallpaper, an incoming and an outgoing bubble) used by the theme pickers. */
function ChatThemeTile({
  className,
  theme,
  doodles = true,
  selected = false,
  bubbles = true,
  ...props
}: React.ComponentProps<typeof ConversationPanel> & {
  theme: Pick<ChatThemeValue, "bubble" | "wallpaper" | "image">
  doodles?: boolean
  selected?: boolean
  bubbles?: boolean
}) {
  return (
    <ConversationPanel
      data-slot="chat-theme-tile"
      data-selected={selected || undefined}
      pattern={doodles && !theme.image}
      className={cn(
        "relative flex-none overflow-hidden rounded-xl border border-border data-[selected]:border-2 data-[selected]:border-foreground",
        className
      )}
      style={chatThemeStyle(theme)}
      {...props}
    >
      {bubbles && (
        <>
          <span className="absolute top-[12%] left-[22%] h-[18%] w-[28%] rounded-md rounded-tl-none bg-wa-bubble-incoming" />
          <span className="absolute top-[30%] right-[20%] h-[18%] w-[27%] rounded-md rounded-tr-none bg-wa-bubble-outgoing" />
        </>
      )}
      {selected && (
        <span className="absolute bottom-[10%] left-1/2 flex size-5 -translate-x-1/2 items-center justify-center rounded-full bg-foreground text-background">
          <IcCheck className="size-3.5" />
        </span>
      )}
    </ConversationPanel>
  )
}

function ColorGrid({
  colors,
  value,
  onSelect,
  label,
}: {
  colors: string[]
  value?: string
  onSelect: (c: string) => void
  label: string
}) {
  return (
    <div className="grid grid-cols-4 gap-4 px-6 py-4">
      {colors.map((c, i) => (
        <button
          key={c}
          type="button"
          aria-label={`${label} ${i + 1}`}
          aria-pressed={value === c}
          onClick={() => onSelect(c)}
          className="relative flex aspect-square cursor-pointer items-center justify-center rounded-xl border-[0.5px] border-border outline-none aria-pressed:ring-2 aria-pressed:ring-primary aria-pressed:ring-offset-2 aria-pressed:ring-offset-background focus-visible:outline-2 focus-visible:outline-ring"
          style={{ background: c }}
        >
          {value === c && <IcCheck className="size-5 text-foreground/70" />}
        </button>
      ))}
    </div>
  )
}

function ChatThemeDrawer({
  className,
  value,
  onValueChange,
  step,
  onStepChange,
  onClose,
  ...props
}: Omit<React.ComponentProps<typeof SidePanel>, "onChange"> & {
  value: ChatThemeValue
  onValueChange: (v: ChatThemeValue) => void
  /** Screen of the drawer: the overview, all themes, or only the color or the wallpaper. */
  step: ChatThemeStep
  onStepChange: (step: ChatThemeStep) => void
  onClose?: () => void
}) {
  const set = (p: Partial<ChatThemeValue>) => onValueChange({ ...value, ...p })
  const pickTheme = (t: ChatTheme) =>
    set({
      theme: t.id,
      bubble: t.bubble,
      wallpaper: t.wallpaper,
      image: t.image,
    })
  const solids = CHAT_THEMES.filter((t) => !t.image)
  const images = CHAT_THEMES.filter((t) => t.image)
  const rows = solids.flatMap((t, i) => (images[i] ? [t, images[i]] : [t]))

  const tile = (t: ChatTheme, className?: string) => (
    <button
      key={t.id}
      type="button"
      aria-label={t.name}
      aria-pressed={value.theme === t.id}
      onClick={() => pickTheme(t)}
      className="cursor-pointer rounded-xl outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <ChatThemeTile
        theme={t}
        doodles={value.doodles && t.id === "Default"}
        selected={value.theme === t.id}
        className={className}
      />
    </button>
  )

  return (
    <SidePanel data-slot="chat-theme-drawer" className={className} {...props}>
      {step === "main" && (
        <>
          <SidePanelHeader title="Chat theme" variant="back" onClose={onClose}>
            <button
              type="button"
              aria-label="Reset theme"
              disabled={isDefaultTheme(value)}
              onClick={() => onValueChange(DEFAULT_CHAT_THEME)}
              className="flex size-10 cursor-pointer items-center justify-center rounded-full text-wa-action transition-colors hover:bg-wa-highlight disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent"
            >
              <IcRefresh className="size-5" />
            </button>
          </SidePanelHeader>
          <SidePanelBody className="pb-4">
            <div className="flex items-center justify-between gap-4 px-6 pt-6 pb-4">
              <div className="min-w-0">
                <h3 className="text-base font-medium">Themes</h3>
                <p className="text-sm text-muted-foreground">
                  The chat color and wallpaper will both change.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStepChange("all")}
                className="h-8 shrink-0 cursor-pointer rounded-full px-4 text-sm font-medium text-wa-action-emphasized ring-1 ring-border ring-inset transition-colors hover:bg-wa-highlight"
              >
                See all
              </button>
            </div>
            <div className="grid auto-cols-[144px] grid-flow-col grid-rows-2 gap-4 overflow-x-auto px-6 pb-3">
              {rows.map((t) => tile(t, "h-[100px] w-[144px]"))}
            </div>
            <List>
              <ListItem interactive={false} asChild>
                <label className="cursor-pointer">
                  <ListItemIcon>
                    <IcAi />
                  </ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>WhatsApp doodles</ListItemTitle>
                  </ListItemContent>
                  <Switch
                    checked={value.doodles}
                    disabled={!!value.image}
                    onCheckedChange={(d) => set({ doodles: d })}
                  />
                </label>
              </ListItem>
            </List>
            <div className="mx-2 my-4 h-px bg-border" />
            <h3 className="px-6 pb-2 text-base font-medium">Customize</h3>
            <List>
              <ListItem onClick={() => onStepChange("color")}>
                <ListItemIcon>
                  <IcChat />
                </ListItemIcon>
                <ListItemContent>
                  <ListItemTitle>Chat bubble</ListItemTitle>
                </ListItemContent>
                <ListItemTrailing>
                  <ChatThemePreviewChip color={value.bubble} />
                </ListItemTrailing>
              </ListItem>
              <ListItem onClick={() => onStepChange("wallpaper")}>
                <ListItemIcon>
                  <IcImage />
                </ListItemIcon>
                <ListItemContent>
                  <ListItemTitle>Wallpaper</ListItemTitle>
                </ListItemContent>
                <ListItemTrailing>
                  <ChatThemeTile
                    theme={value}
                    doodles={value.doodles}
                    bubbles={false}
                    className="h-7 w-[42px] rounded-md"
                  />
                </ListItemTrailing>
              </ListItem>
            </List>
          </SidePanelBody>
        </>
      )}

      {step === "all" && (
        <>
          <SidePanelHeader
            title="Chat themes"
            variant="back"
            onClose={() => onStepChange("main")}
          />
          <SidePanelBody className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] content-start gap-4 p-6">
            {CHAT_THEMES.map((t) => (
              <div key={t.id} className="flex flex-col gap-2">
                {tile(t, "aspect-[144/100] w-full")}
                <span className="truncate text-sm">{t.name}</span>
              </div>
            ))}
          </SidePanelBody>
        </>
      )}

      {step === "color" && (
        <>
          <SidePanelHeader
            title="Chat bubble"
            variant="back"
            onClose={() => onStepChange("main")}
          >
            <button
              type="button"
              onClick={() => set({ bubble: undefined, theme: "Custom" })}
              className="cursor-pointer text-sm font-medium text-wa-action-emphasized hover:underline"
            >
              Reset
            </button>
          </SidePanelHeader>
          <SidePanelBody>
            <ColorGrid
              colors={BUBBLE_COLORS}
              value={value.bubble}
              label="Chat bubble color"
              onSelect={(c) => set({ bubble: c, theme: "Custom" })}
            />
          </SidePanelBody>
        </>
      )}

      {step === "wallpaper" && (
        <>
          <SidePanelHeader
            title="Wallpaper"
            variant="back"
            onClose={() => onStepChange("main")}
          >
            <button
              type="button"
              onClick={() =>
                set({
                  wallpaper: undefined,
                  image: undefined,
                  doodles: true,
                  theme: "Custom",
                })
              }
              className="cursor-pointer text-sm font-medium text-wa-action-emphasized hover:underline"
            >
              Reset
            </button>
          </SidePanelHeader>
          <SidePanelBody>
            <ColorGrid
              colors={WALLPAPER_COLORS}
              value={value.wallpaper}
              label="Wallpaper color"
              onSelect={(c) =>
                set({ wallpaper: c, image: undefined, theme: "Custom" })
              }
            />
          </SidePanelBody>
        </>
      )}
    </SidePanel>
  )
}

export {
  ChatThemeDrawer,
  ChatThemePreviewChip,
  ChatThemeTile,
  chatThemeStyle,
  CHAT_THEMES,
  DEFAULT_CHAT_THEME,
}
export type { ChatThemeValue, ChatTheme }
