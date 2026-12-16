import { IconGrid } from "@/components/icon-grid"
import * as icons from "@/registry/fastwa/lib/icons"

export default function IconsDemo() {
  return (
    <IconGrid
      icons={Object.entries(icons).map(([name, Icon]) => ({
        name,
        keywords: Icon.displayName,
        icon: <Icon />,
      }))}
    />
  )
}
