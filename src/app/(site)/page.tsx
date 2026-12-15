import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/registry/fastwa/ui/button"

import { CardsDemo } from "./_cards"

export default function Home() {
  return (
    <>
      <section className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-6 pt-20 pb-16 text-center sm:pt-28">
        <Link
          href="/blocks#calls-app"
          className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium transition-colors hover:bg-wa-highlight"
        >
          Calls tab, nav rail and native scrollbars
          <ArrowRight className="size-3" />
        </Link>
        <h1 className="text-4xl leading-[1.05] font-semibold tracking-tighter text-balance sm:text-6xl">
          The Foundation for your Messaging UI
        </h1>
        <p className="max-w-2xl text-base text-balance sm:text-lg">
          Chat, calls, status and emoji components with thoughtful defaults. Copy them into your app as code you can
          customize, extend and make your own.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button asChild size="sm">
            <Link href="/docs/installation">Get Started</Link>
          </Button>
          <Button asChild size="sm" variant="gray">
            <Link href="/docs/components">View Components</Link>
          </Button>
        </div>
      </section>
      <CardsDemo />
    </>
  )
}
