import {
  IcLock,
  IcNotifications,
  IcNotificationsOff,
} from "@/registry/fastwa/lib/icons"

import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemIcon,
  ListItemTitle,
  ListItemTrailing,
} from "@/registry/fastwa/ui/list"
import { Switch } from "@/registry/fastwa/ui/switch"

export default function ListDemo() {
  return (
    <List className="w-full max-w-md">
      <ListItem>
        <ListItemIcon>
          <IcLock />
        </ListItemIcon>
        <ListItemContent>
          <ListItemTitle>Privacy</ListItemTitle>
          <ListItemDescription>
            Blocked contacts, disappearing messages
          </ListItemDescription>
        </ListItemContent>
        <ListItemTrailing chevron />
      </ListItem>
      <ListItem>
        <ListItemIcon>
          <IcNotifications />
        </ListItemIcon>
        <ListItemContent>
          <ListItemTitle>Notifications</ListItemTitle>
          <ListItemDescription>
            Message, group and call tones
          </ListItemDescription>
        </ListItemContent>
        <ListItemTrailing chevron />
      </ListItem>
      <ListItem asChild>
        <label>
          <ListItemIcon>
            <IcNotificationsOff />
          </ListItemIcon>
          <ListItemContent>
            <ListItemTitle>Mute notifications</ListItemTitle>
          </ListItemContent>
          <Switch />
        </label>
      </ListItem>
    </List>
  )
}
