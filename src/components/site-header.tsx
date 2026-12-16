import { docsNav } from "@/lib/registry"
import { Separator } from "@/components/ui/separator"
import { CommandMenu } from "./command-menu"
import { GitHubLink } from "./github-link"
import { MainNav } from "./main-nav"
import { ThemeToggle } from "./theme-toggle"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-md dark:bg-black/85">
      <div className="flex h-16 items-center gap-2 px-4 sm:px-6">
        <MainNav />
        <div className="ml-auto flex items-center gap-1">
          <CommandMenu nav={docsNav} />
          <Separator
            orientation="vertical"
            className="mx-1 hidden data-[orientation=vertical]:h-4 md:block"
          />
          <GitHubLink />
          <Separator
            orientation="vertical"
            className="mx-1 data-[orientation=vertical]:h-4"
          />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
