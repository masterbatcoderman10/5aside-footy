"use client"

import Link from "next/link"
import { useParams } from "next/navigation"

import { Button } from "@/components/atoms/button"
import { Typography } from "@/components/atoms/typography"
import { DashboardLayout } from "@/components/templates/dashboard-layout"
import { NAV_ITEMS } from "@/lib/navigation"

export default function MatchDetailPage() {
  const params = useParams()
  const matchId = typeof params?.id === "string" ? params.id : ""

  return (
    <DashboardLayout navItems={NAV_ITEMS} activeNavKey="matches">
      <div className="space-y-6">
        <header className="rounded-2xl border border-teal-100/60 bg-white/80 p-6 shadow-sm">
          <Typography variant="h2" className="text-teal-950">
            Match details
          </Typography>
          <Typography variant="caption" className="text-teal-700/70">
            Match ID: {matchId || "Unknown"}
          </Typography>
        </header>

        <section className="rounded-2xl border border-teal-100/60 bg-white/80 p-6 shadow-sm">
          <Typography variant="body" className="text-teal-700/80">
            Match details and stats will be available in Phase 6.
          </Typography>
          <Link href="/matches" className="mt-4 inline-flex">
            <Button variant="secondary" size="sm">
              Back to matches
            </Button>
          </Link>
        </section>
      </div>
    </DashboardLayout>
  )
}
