import { CallsApp } from "@/registry/fastwa/blocks/calls-app/calls-app"
import { ChatApp } from "@/registry/fastwa/blocks/chat-app/chat-app"
import { CommunitiesApp } from "@/registry/fastwa/blocks/communities-app/communities-app"
import { SettingsApp } from "@/registry/fastwa/blocks/settings-app/settings-app"
import { StatusApp } from "@/registry/fastwa/blocks/status-app/status-app"

export const blockPreviews: Record<string, React.ComponentType> = {
  "chat-app": ChatApp,
  "calls-app": CallsApp,
  "status-app": StatusApp,
  "communities-app": CommunitiesApp,
  "settings-app": SettingsApp,
}
