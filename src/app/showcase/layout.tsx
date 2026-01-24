import Link from "next/link"

import { Badge } from "@/components/atoms/badge"
import { Typography } from "@/components/atoms/typography"

export default function ShowcaseLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="space-y-1">
            <Typography variant="h2">Component Showcase</Typography>
            <div className="flex items-center gap-2">
              <Typography variant="caption">
                Visual inventory of atoms for quick QA.
              </Typography>
              <Badge variant="outline">Open</Badge>
            </div>
          </div>
          <nav className="flex items-center gap-3 text-sm">
            <Link
              href="/showcase"
              className="rounded-full border border-border px-3 py-1 transition hover:bg-secondary/60"
            >
              Index
            </Link>
            <Link
              href="/showcase/atoms"
              className="rounded-full border border-border px-3 py-1 transition hover:bg-secondary/60"
            >
              Atoms
            </Link>
            <Link
              href="/showcase/molecules"
              className="rounded-full border border-border px-3 py-1 transition hover:bg-secondary/60"
            >
              Molecules
            </Link>
            <Link
              href="/showcase/organisms"
              className="rounded-full border border-border px-3 py-1 transition hover:bg-secondary/60"
            >
              Organisms
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-6 py-8">{children}</main>
    </div>
  )
}
