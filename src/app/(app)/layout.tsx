import Link from "next/link"

import { SiteHeader } from "@/components/site-header"

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-svh flex-col bg-background dark:bg-black">
      <SiteHeader />
      <div className="flex-1">{children}</div>
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        Fastwa UI · open code distributed as a{" "}
        <Link
          href="/docs/installation"
          className="underline underline-offset-4 hover:text-foreground"
        >
          shadcn registry
        </Link>
        . Not affiliated with WhatsApp or Meta.
      </footer>
    </div>
  )
}
