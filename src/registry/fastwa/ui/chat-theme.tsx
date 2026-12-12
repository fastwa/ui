"use client"

import * as React from "react"
import { ArrowLeft, Check } from "lucide-react"

import { cn } from "@/lib/utils"
import { Switch } from "@/registry/fastwa/ui/switch"

/**
 * Per-chat theme drawer (WAWebChatThemeDrawer). Steps:
 * WAWebChatThemeMainStep (preview, themes row, Customize), WAWebChatThemeAllStep
 * (WAWebChatThemeGrid), WAWebChatThemeColorStep (chat bubble) and
 * WAWebChatThemeWallpaperStep (WAWebChatThemeWallpaperGrid, Solid color via
 * WAWebChatThemeSolidColorStep, WAWebChatThemeDoodleToggleRow).
 *
 * Theme names follow WAWebChatThemeEnums. The colour values live in CSS that
 * loads on demand and was not in the capture, so the swatches below are
 * approximations.
 */

type ChatThemeValue = {
  /** Theme id from CHAT_THEMES, or "Default". */
  theme: string
  /** Outgoing bubble colour. */
  bubble: string
  /** Wallpaper colour. */
  wallpaper: string
  /** Doodle overlay on the wallpaper. */
  doodles: boolean
}

const CHAT_THEMES: { id: string; name: string; bubble: string; wallpaper: string }[] = [
  { id: "Default", name: "Default", bubble: "#d9fdd3", wallpaper: "#f5f1eb" },
  { id: "WhatsApp-Green", name: "WhatsApp Green", bubble: "#1daa61", wallpaper: "#e7f5ea" },
  { id: "Pearl-Indigo", name: "Pearl Indigo", bubble: "#c9d3ff", wallpaper: "#eef0fb" },
  { id: "Tyrian-Purple", name: "Tyrian Purple", bubble: "#e5c8f2", wallpaper: "#f6eefa" },
  { id: "Sunset-Orange", name: "Sunset Orange", bubble: "#ffd5bd", wallpaper: "#fdf0e8" },
  { id: "Merino-Teal", name: "Merino Teal", bubble: "#c3ebe4", wallpaper: "#f1ede4" },
  { id: "Royal-Blue", name: "Royal Blue", bubble: "#c8dcff", wallpaper: "#e9effa" },
  { id: "Dark-Cerulean", name: "Dark Cerulean", bubble: "#b5d9ee", wallpaper: "#dfe9ef" },
  { id: "Charcoal-Green", name: "Charcoal Green", bubble: "#cfe3cf", wallpaper: "#e2e6e0" },
  { id: "Persian-Plum", name: "Persian Plum", bubble: "#f4c8d0", wallpaper: "#f7ecee" },
  { id: "Dune-Mono", name: "Dune Mono", bubble: "#e6e0d4", wallpaper: "#f3f0ea" },
]

const BUBBLE_COLORS = [
  "#d9fdd3", "#1daa61", "#c8dcff", "#b5e3ff", "#e6e0d4", "#f0e6c8",
  "#b9f2c9", "#fff3a8", "#dcf5b0", "#ffd3e2", "#ffc9c4", "#ffd5bd", "#ffe6a6",
]

const WALLPAPER_COLORS = [
  "#f5f1eb", "#e7f5ea", "#eef0fb", "#f6eefa", "#fdf0e8", "#e9effa",
  "#dfe9ef", "#e2e6e0", "#f7ecee", "#f3f0ea", "#d6e4e1", "#ffffff",
]

const DEFAULT_CHAT_THEME: ChatThemeValue = { theme: "Default", bubble: "#d9fdd3", wallpaper: "#f5f1eb", doodles: true }

/** Style for the conversation pane: overrides the outgoing bubble and wallpaper tokens. */
function chatThemeStyle(v: ChatThemeValue): React.CSSProperties {
  // The default theme follows the light/dark tokens (wallpaper, bubble and
  // doodle colours); only a picked theme pins its own colours.
  if (v.bubble === DEFAULT_CHAT_THEME.bubble && v.wallpaper === DEFAULT_CHAT_THEME.wallpaper) return {}
  return { "--wa-bubble-outgoing": v.bubble, "--wa-chat-wallpaper": v.wallpaper } as React.CSSProperties
}

/** Round colour chip (WAWebChatThemePreviewChip): 28px, 0.5px outline. */
function ChatThemeChip({ color, className }: { color: string; className?: string }) {
  return <span className={cn("block size-7 rounded-full border-[0.5px] border-border", className)} style={{ background: color }} />
}

/** Mini conversation used by the theme tiles and the main preview. */
function ThemePreview({ bubble, wallpaper, className, text }: { bubble: string; wallpaper: string; className?: string; text?: boolean }) {
  if (text)
    /* WAWebConversationPreview */
    return (
      <span className={cn("flex flex-col gap-1.5 rounded-xl p-3 text-[13px] leading-[18px] text-[#111b21]", className)} style={{ background: wallpaper }}>
        <span className="max-w-[80%] rounded-lg rounded-tl-none bg-white px-2 py-1 shadow-wa-bubble">Try out themes! Select one to preview and apply it 🎨✨</span>
        <span className="max-w-[80%] self-end rounded-lg rounded-tr-none px-2 py-1 shadow-wa-bubble" style={{ background: bubble }}>This is what your chats will look like with this theme</span>
        <span className="max-w-[80%] self-end rounded-lg px-2 py-1 shadow-wa-bubble" style={{ background: bubble }}>Only you see your chat themes</span>
      </span>
    )
  return (
    <span className={cn("flex flex-col gap-1.5 rounded-xl p-3", className)} style={{ background: wallpaper }}>
      <span className="h-4 w-3/5 rounded-md bg-white shadow-wa-bubble" />
      <span className="h-4 w-1/2 self-end rounded-md shadow-wa-bubble" style={{ background: bubble }} />
      <span className="h-4 w-2/5 self-end rounded-md shadow-wa-bubble" style={{ background: bubble }} />
    </span>
  )
}

function Swatch({ color, selected, onSelect, label }: { color: string; selected: boolean; onSelect: () => void; label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        "relative flex aspect-square cursor-pointer items-center justify-center rounded-xl border-[0.5px] border-border transition-shadow",
        selected && "ring-2 ring-primary ring-offset-2 ring-offset-background"
      )}
      style={{ background: color }}
    >
      {selected && <Check className="size-5 text-foreground/70" />}
    </button>
  )
}

function StepHeader({ title, onBack, action }: { title: string; onBack?: () => void; action?: React.ReactNode }) {
  return (
    <div className="flex h-[60px] shrink-0 items-center gap-6 px-5">
      {onBack && (
        <button type="button" aria-label="Back" onClick={onBack} className="cursor-pointer text-wa-action">
          <ArrowLeft className="size-6" />
        </button>
      )}
      <h2 className="flex-1 text-base font-medium">{title}</h2>
      {action}
    </div>
  )
}

function ChatThemeDrawer({
  className,
  value,
  onValueChange,
  onClose,
  ...props
}: Omit<React.ComponentProps<"div">, "onChange"> & {
  value: ChatThemeValue
  onValueChange: (v: ChatThemeValue) => void
  onClose?: () => void
}) {
  const [step, setStep] = React.useState<"main" | "all" | "color" | "wallpaper" | "solid">("main")
  const set = (p: Partial<ChatThemeValue>) => onValueChange({ ...value, ...p })
  const pickTheme = (t: (typeof CHAT_THEMES)[number]) => set({ theme: t.id, bubble: t.bubble, wallpaper: t.wallpaper })
  const isDefault = value.bubble === DEFAULT_CHAT_THEME.bubble && value.wallpaper === DEFAULT_CHAT_THEME.wallpaper
  const resetLink = (label: string, onReset: () => void) => (
    <button type="button" onClick={onReset} className="cursor-pointer text-sm font-medium text-wa-action-emphasized hover:underline">
      {label}
    </button>
  )

  return (
    <div data-slot="chat-theme-drawer" className={cn("flex h-full flex-col bg-background", className)} {...props}>
      {step === "main" && (
        <>
          <StepHeader title="Chat theme" onBack={onClose} />
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-3 pt-4 pb-2">
            <ThemePreview text bubble={value.bubble} wallpaper={value.wallpaper} className="min-h-40 justify-end" />
            <p className="px-3 pt-2 text-xs text-muted-foreground">Selecting a theme replaces your default chat theme</p>
            <div className="flex items-center justify-between px-3 pt-6 pb-2">
              <h3 className="text-sm text-muted-foreground">Themes</h3>
              {resetLink("See all", () => setStep("all"))}
            </div>
            <div className="flex gap-3 overflow-x-auto px-3 pt-2 pb-4">
              {CHAT_THEMES.slice(0, 6).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-label={t.name}
                  aria-pressed={value.theme === t.id}
                  onClick={() => pickTheme(t)}
                  className={cn("w-20 shrink-0 cursor-pointer rounded-xl", value.theme === t.id && "ring-2 ring-primary ring-offset-2 ring-offset-background")}
                >
                  <ThemePreview bubble={t.bubble} wallpaper={t.wallpaper} className="h-24 p-2" />
                </button>
              ))}
            </div>
            <h3 className="px-3 pt-4 pb-2 text-sm text-muted-foreground">Customize</h3>
            {(
              [
                ["Chat bubble", value.bubble, "color"],
                ["Wallpaper", value.wallpaper, "wallpaper"],
              ] as const
            ).map(([label, color, s]) => (
              <button
                key={s}
                type="button"
                onClick={() => setStep(s)}
                className="flex h-14 cursor-pointer items-center gap-4 rounded-xl px-3 text-left hover:bg-wa-highlight"
              >
                <ChatThemeChip color={color} />
                <span className="flex-1 text-base">{label}</span>
              </button>
            ))}
            <div className="mt-auto flex flex-col gap-1 px-3 pt-6">
              <button
                type="button"
                disabled={isDefault}
                onClick={() => onValueChange(DEFAULT_CHAT_THEME)}
                className="w-fit cursor-pointer text-base text-wa-negative-emphasized disabled:cursor-default disabled:opacity-40"
              >
                Reset theme
              </button>
              <p className="text-sm text-muted-foreground">The chat color and wallpaper will both change.</p>
            </div>
          </div>
        </>
      )}

      {step === "all" && (
        <>
          <StepHeader title="Chat themes" onBack={() => setStep("main")} />
          <div className="grid min-h-0 flex-1 grid-cols-[repeat(auto-fill,minmax(120px,144px))] content-start justify-center gap-4 overflow-y-auto p-5">
            {CHAT_THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={value.theme === t.id}
                onClick={() => pickTheme(t)}
                className="flex cursor-pointer flex-col gap-2 text-left"
              >
                <ThemePreview
                  bubble={t.bubble}
                  wallpaper={t.wallpaper}
                  className={cn("h-32", value.theme === t.id && "ring-2 ring-primary ring-offset-2 ring-offset-background")}
                />
                <span className="truncate text-sm">{t.name}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {step === "color" && (
        <>
          <StepHeader title="Chat bubble" onBack={() => setStep("main")} action={resetLink("Reset chat color", () => set({ bubble: DEFAULT_CHAT_THEME.bubble }))} />
          <div className="grid grid-cols-4 gap-4 overflow-y-auto px-7 py-4">
            {BUBBLE_COLORS.map((c) => (
              <Swatch key={c} color={c} label={`Chat bubble ${c}`} selected={value.bubble === c} onSelect={() => set({ bubble: c, theme: "Custom" })} />
            ))}
          </div>
        </>
      )}

      {(step === "wallpaper" || step === "solid") && (
        <>
          <StepHeader
            title={step === "solid" ? "Solid color" : "Wallpaper"}
            onBack={() => setStep(step === "solid" ? "wallpaper" : "main")}
            action={step === "wallpaper" ? resetLink("Reset wallpaper", () => set({ wallpaper: DEFAULT_CHAT_THEME.wallpaper, doodles: true })) : undefined}
          />
          {step === "wallpaper" && (
            <>
              <label className="flex h-14 cursor-pointer items-center gap-4 px-6">
                <span className="flex-1 text-base">WhatsApp doodles</span>
                <Switch checked={value.doodles} onCheckedChange={(d) => set({ doodles: d })} />
              </label>
              <button
                type="button"
                onClick={() => setStep("solid")}
                className="mx-3 flex h-14 cursor-pointer items-center gap-4 rounded-xl px-3 text-left hover:bg-wa-highlight"
              >
                <ChatThemeChip color={value.wallpaper} />
                <span className="flex-1 text-base">Solid color</span>
              </button>
            </>
          )}
          <div className={cn("grid gap-4 overflow-y-auto px-7 py-4", step === "solid" ? "grid-cols-3" : "grid-cols-4")}>
            {WALLPAPER_COLORS.map((c) => (
              <Swatch key={c} color={c} label={`Wallpaper ${c}`} selected={value.wallpaper === c} onSelect={() => set({ wallpaper: c, theme: "Custom" })} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export { ChatThemeDrawer, ChatThemeChip, chatThemeStyle, CHAT_THEMES, DEFAULT_CHAT_THEME }
export type { ChatThemeValue }
