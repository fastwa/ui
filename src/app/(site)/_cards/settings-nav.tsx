import { Bell, KeyRound, Lock, MessageCircle } from "lucide-react"

import { Card } from "@/registry/fastwa/ui/card"
import { List, ListItem, ListItemContent, ListItemDescription, ListItemIcon, ListItemTitle, ListItemTrailing } from "@/registry/fastwa/ui/list"

const ITEMS = [
  { icon: <KeyRound />, title: "Account", description: "Security notifications, change number" },
  { icon: <Lock />, title: "Privacy", description: "Blocked contacts, disappearing messages" },
  { icon: <MessageCircle />, title: "Chats", description: "Theme, wallpaper, chat history" },
  { icon: <Bell />, title: "Notifications", description: "Message, group and call tones" },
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
