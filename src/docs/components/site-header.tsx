import { docsNav } from "@/docs/registry"
import { CommandMenu } from "./command-menu"
import { MainNav } from "./main-nav"
import { ThemeToggle } from "./theme-toggle"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-md dark:bg-black/85">
      <div className="flex h-16 items-center gap-2 px-4 sm:px-6">
        <MainNav />
        <div className="ml-auto flex items-center gap-1">
          <CommandMenu nav={docsNav} />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
