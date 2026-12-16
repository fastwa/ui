import { IcChat } from "@/registry/fastwa/icons/ic-chat"
import { IcKey } from "@/registry/fastwa/icons/ic-key"
import { IcLock } from "@/registry/fastwa/icons/ic-lock"
import { IcNotifications } from "@/registry/fastwa/icons/ic-notifications"

import { Card } from "@/components/ui/card"
import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemIcon,
  ListItemTitle,
  ListItemTrailing,
} from "@/registry/fastwa/ui/list"

const ITEMS = [
  {
    icon: <IcKey />,
    title: "Account",
    description: "Security notifications, change number",
  },
  {
    icon: <IcLock />,
    title: "Privacy",
    description: "Blocked contacts, disappearing messages",
  },
  {
    icon: <IcChat />,
    title: "Chats",
    description: "Theme, wallpaper, chat history",
  },
  {
    icon: <IcNotifications />,
    title: "Notifications",
    description: "Message, group and call tones",
  },
]

export function SettingsNav() {
  return (
    <Card className="px-2 py-3">
      <List>
        {ITEMS.map((i) => (
          <ListItem key={i.title}>
            <ListItemIcon>{i.icon}</ListItemIcon>
            <ListItemContent>
              <ListItemTitle>{i.title}</ListItemTitle>
              <ListItemDescription>{i.description}</ListItemDescription>
            </ListItemContent>
            <ListItemTrailing chevron />
          </ListItem>
        ))}
      </List>
    </Card>
  )
}
