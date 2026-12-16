"use client"

import * as React from "react"
import { IcCall } from "@/registry/fastwa/icons/ic-call"
import { IcGrade } from "@/registry/fastwa/icons/ic-grade"
import { IcNotificationsOff } from "@/registry/fastwa/icons/ic-notifications-off"
import { IcSearch } from "@/registry/fastwa/icons/ic-search"
import { IcVideocam } from "@/registry/fastwa/icons/ic-videocam"

import { ActionTile } from "@/registry/fastwa/ui/action-tile"
import { Avatar, AvatarFallback } from "@/registry/fastwa/ui/avatar"
import { Button } from "@/registry/fastwa/ui/button"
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
  SidePanelProfile,
  SidePanelSection,
} from "@/registry/fastwa/ui/side-panel"

export default function SidePanelDemo() {
  const [open, setOpen] = React.useState(true)
  return (
    <div className="flex h-[480px] w-full max-w-md overflow-hidden rounded-2xl border bg-wa-wash">
      {open ? (
        <SidePanel className="w-full">
          <SidePanelHeader
            title="Contact info"
            onClose={() => setOpen(false)}
          />
          <SidePanelBody>
            <SidePanelProfile
              avatar={
                <Avatar size="xl">
                  <AvatarFallback color="pink">MC</AvatarFallback>
                </Avatar>
              }
              title="Marina Costa"
              subtitle="+55 11 90000-0000"
            >
              <ActionTile variant="outline" icon={<IcCall />} label="Voice" />
              <ActionTile
                variant="outline"
                icon={<IcVideocam />}
                label="Video"
              />
              <ActionTile
                variant="outline"
                icon={<IcSearch />}
                label="Search"
              />
            </SidePanelProfile>
            <SidePanelSection>
              <List>
                <ListItem>
                  <ListItemIcon>
                    <IcGrade />
                  </ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>Starred messages</ListItemTitle>
                  </ListItemContent>
                  <ListItemTrailing chevron />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <IcNotificationsOff />
                  </ListItemIcon>
                  <ListItemContent>
                    <ListItemTitle>Mute notifications</ListItemTitle>
                  </ListItemContent>
                </ListItem>
              </List>
            </SidePanelSection>
          </SidePanelBody>
        </SidePanel>
      ) : (
        <div className="flex flex-1 items-center justify-center">
          <Button variant="outline" onClick={() => setOpen(true)}>
            Open contact info
          </Button>
        </div>
      )}
    </div>
  )
}
