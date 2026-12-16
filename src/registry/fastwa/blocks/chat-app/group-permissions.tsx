"use client"

import {
  List,
  ListItem,
  ListItemContent,
  ListItemDescription,
  ListItemTitle,
  ListItemTrailing,
} from "@/registry/fastwa/ui/list"
import {
  SidePanel,
  SidePanelBody,
  SidePanelHeader,
  SidePanelSection,
} from "@/registry/fastwa/ui/side-panel"
import { Switch } from "@/registry/fastwa/ui/switch"
import { toast } from "@/registry/fastwa/ui/toast"
import { useChat } from "./use-chat"

export function GroupPermissions() {
  const {
    panel,
    setPanel,
    active,
    perms,
    setPerms,
    setApproveConfirm,
    setMembershipQs,
    membershipQs,
  } = useChat()
  return (
    panel === "permissions" && (
      <div className="absolute inset-y-0 end-0 z-30 w-[max(30%,320px)] max-w-[566px] shrink-0 @min-[1301px]:relative @min-[1301px]:z-auto">
        <SidePanel>
          <SidePanelHeader
            title="Group permissions"
            variant="back"
            onClose={() => setPanel("info")}
          />
          <SidePanelBody>
            <SidePanelSection>
              {active.id === "9" && (
                <p
                  role="note"
                  className="mx-6 mb-2 rounded-lg bg-wa-wash px-3 py-2 text-sm"
                >
                  You can&apos;t edit group settings
                </p>
              )}
              <p className="px-6 pt-2 pb-1 text-sm text-muted-foreground">
                Members can:
              </p>
              <List>
                {(
                  [
                    [
                      "editSettings",
                      "Edit group settings",
                      "This includes the name, icon, description, disappearing message timer, and the ability to pin, keep or unkeep messages.",
                    ],
                    ["sendMessages", "Send new messages", undefined],
                    ["addMembers", "Add other members", undefined],
                    ["inviteLink", "Invite via link", undefined],
                  ] as const
                ).map(([k, t, d]) => (
                  <ListItem key={k} asChild>
                    <label>
                      <ListItemContent>
                        <ListItemTitle>{t}</ListItemTitle>
                        {d && <ListItemDescription>{d}</ListItemDescription>}
                      </ListItemContent>
                      <Switch
                        checked={perms[k]}
                        onCheckedChange={(v) =>
                          setPerms((p) => ({ ...p, [k]: v }))
                        }
                      />
                    </label>
                  </ListItem>
                ))}
              </List>
            </SidePanelSection>
            <SidePanelSection>
              <p className="px-6 pt-2 pb-1 text-sm text-muted-foreground">
                Admins can:
              </p>
              <List>
                <ListItem asChild>
                  <label>
                    <ListItemContent>
                      <ListItemTitle>Approve new members</ListItemTitle>
                      <ListItemDescription>
                        When turned on, admins must approve anyone who wants to
                        join this group.{" "}
                        <a
                          href="#"
                          onClick={(e) => e.preventDefault()}
                          className="text-wa-link hover:underline"
                        >
                          Learn more
                        </a>
                      </ListItemDescription>
                    </ListItemContent>
                    <Switch
                      checked={perms.approve}
                      onCheckedChange={(v) =>
                        v
                          ? setPerms((p) => ({ ...p, approve: true }))
                          : setApproveConfirm(true)
                      }
                    />
                  </label>
                </ListItem>
                {perms.approve && (
                  <ListItem onClick={() => setMembershipQs((v) => !v)}>
                    <ListItemContent>
                      <ListItemTitle>Membership questions</ListItemTitle>
                      <ListItemDescription>
                        {membershipQs ? "Membership questions on" : "Off"}
                      </ListItemDescription>
                    </ListItemContent>
                    <ListItemTrailing chevron />
                  </ListItem>
                )}
                <ListItem onClick={() => toast("Edit group admins")}>
                  <ListItemContent>
                    <ListItemTitle>Edit group admins</ListItemTitle>
                  </ListItemContent>
                  <ListItemTrailing chevron />
                </ListItem>
              </List>
            </SidePanelSection>
            <SidePanelSection>
              <List>
                <ListItem asChild>
                  <label>
                    <ListItemContent>
                      <ListItemTitle>Send message history</ListItemTitle>
                      <ListItemDescription>
                        Past messages can be sent to new members.
                      </ListItemDescription>
                    </ListItemContent>
                    <Switch
                      checked={perms.history}
                      onCheckedChange={(v) =>
                        setPerms((p) => ({ ...p, history: v }))
                      }
                    />
                  </label>
                </ListItem>
              </List>
            </SidePanelSection>
          </SidePanelBody>
        </SidePanel>
      </div>
    )
  )
}
