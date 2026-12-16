"use client"

import * as React from "react"

import {
  ChatThemeDrawer,
  DEFAULT_CHAT_THEME,
  type ChatThemeStep,
  type ChatThemeValue,
} from "@/registry/fastwa/ui/chat-theme"

export default function ChatThemeDemo() {
  const [theme, setTheme] = React.useState<ChatThemeValue>(DEFAULT_CHAT_THEME)
  const [step, setStep] = React.useState<ChatThemeStep>("main")
  return (
    <div className="h-[560px] w-full max-w-md overflow-hidden rounded-2xl border">
      <ChatThemeDrawer
        className="border-l-0"
        value={theme}
        onValueChange={setTheme}
        step={step}
        onStepChange={setStep}
        onClose={() => {}}
      />
    </div>
  )
}
