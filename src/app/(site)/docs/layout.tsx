import { DocsSidebar } from "@/docs/components/docs-sidebar"
import { docsNav } from "@/docs/registry"

export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  return (
    <div className="mx-auto grid max-w-[1440px] gap-10 px-4 sm:px-6 md:grid-cols-[220px_minmax(0,1fr)] lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="hidden md:block">
        <div className="sticky top-16 -ml-3 h-[calc(100svh-4rem)] overflow-y-auto pt-8 pr-2 [scrollbar-width:thin]">
          <DocsSidebar nav={docsNav} />
        </div>
      </aside>
      <main id="docs-content" className="min-w-0 pt-8">
        {children}
      </main>
    </div>
  )
}
