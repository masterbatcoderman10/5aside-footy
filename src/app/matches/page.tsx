"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { CalendarDays } from "lucide-react"

import { DashboardLayout } from "@/components/templates/dashboard-layout"
import { Button } from "@/components/atoms/button"
import { Icon } from "@/components/atoms/icon"
import { Select, type SelectOption } from "@/components/atoms/select"
import { Skeleton } from "@/components/atoms/skeleton"
import { Typography } from "@/components/atoms/typography"
import { MatchCard } from "@/components/organisms/match-card"
import { useCurrentUser } from "@/hooks/use-current-user"
import { useMatches } from "@/hooks/use-matches"
import { useSeasons } from "@/hooks/use-seasons"
import { groupByMonth } from "@/lib/utils/group-by-month"
import { NAV_ITEMS } from "@/lib/navigation"

export default function MatchesPage() {
  const router = useRouter()
  const { seasons, activeSeason } = useSeasons()
  const { user } = useCurrentUser()
  const [selectedSeasonId, setSelectedSeasonId] = useState<string | null>(null)

  const effectiveSeasonId = selectedSeasonId ?? activeSeason?.id ?? null
  const { matches, isLoading, error } = useMatches({ seasonId: effectiveSeasonId })

  const seasonOptions = useMemo<SelectOption[]>(
    () =>
      seasons.map((season) => ({
        value: season.id,
        label: season.name,
      })),
    [seasons]
  )

  const matchCards = useMemo(
    () =>
      matches.map((match) => ({
        id: match.id,
        date: new Date(`${match.matchDate}T${match.matchTime}`),
        venue: match.venue?.name ?? "Unknown venue",
        scoreUs: match.homeScore ?? 0,
        scoreThem: match.awayScore ?? 0,
        attendanceCount: match.attendanceCount,
        approvalCount: 0,
        isFinalized: false,
      })),
    [matches]
  )

  const groupedMatches = useMemo(() => groupByMonth(matchCards), [matchCards])

  const handleMatchClick = (matchId: string) => {
    router.push(`/matches/${matchId}`)
  }

  return (
    <DashboardLayout navItems={NAV_ITEMS} activeNavKey="matches">
      <div className="space-y-6">
        <header className="rounded-2xl border border-teal-100/60 bg-white/80 p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100/80">
                <Icon icon={CalendarDays} size="md" className="text-teal-700" />
              </div>
              <div>
                <Typography variant="h2" className="text-teal-950">
                  Matches
                </Typography>
                <Typography variant="caption" className="text-teal-700/70">
                  Review recorded fixtures and match details.
                </Typography>
              </div>
            </div>

            <div className="w-full max-w-xs">
                <Typography variant="label" className="mb-2 block text-teal-700">
                  Season
                </Typography>
                <Select
                  options={seasonOptions}
                  value={effectiveSeasonId ?? undefined}
                  placeholder="Select season"
                  onChange={setSelectedSeasonId}
                />
            </div>
          </div>
        </header>

        <section className="rounded-2xl border border-teal-100/60 bg-white/80 p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Typography variant="h3" className="text-teal-950">
              Match list
            </Typography>
            {isLoading && (
              <Typography variant="caption" className="text-teal-600/70">
                Loading matches…
              </Typography>
            )}
          </div>

          {error && (
            <Typography variant="caption" className="mt-2 text-rose-600">
              {error.message}
            </Typography>
          )}

          {isLoading && (
            <div className="mt-6 grid gap-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={`match-skeleton-${index}`}
                  className="rounded-2xl border border-teal-100/60 bg-white/70 p-5"
                >
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-16" />
                  </div>
                  <Skeleton className="mt-4 h-4 w-40" />
                  <div className="mt-5 flex items-center justify-center gap-3">
                    <Skeleton className="h-8 w-10" />
                    <Skeleton className="h-4 w-4" />
                    <Skeleton className="h-8 w-10" />
                  </div>
                  <div className="mt-5 flex items-center justify-between">
                    <Skeleton className="h-6 w-24 rounded-full" />
                    <Skeleton className="h-6 w-28 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!isLoading && groupedMatches.length === 0 && (
            <div className="mt-6 flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-teal-200/70 bg-teal-50/40 px-6 py-10 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm">
                <Icon icon={CalendarDays} size="lg" className="text-teal-600" />
              </div>
              <div className="space-y-1">
                <Typography variant="h3" className="text-teal-950">
                  No matches yet
                </Typography>
                <Typography variant="body" className="text-teal-700/80">
                  Matches will appear here once they are recorded.
                </Typography>
              </div>
              {user?.role === "admin" || user?.role === "super_admin" ? (
                <Link href="/admin/matches/new">
                  <Button size="sm">Record a match</Button>
                </Link>
              ) : null}
            </div>
          )}

          {!isLoading && groupedMatches.length > 0 && (
            <div className="mt-6 space-y-6">
              {groupedMatches.map((group) => (
                <div key={group.key} className="space-y-3">
                  <div className="sticky top-4 z-10 rounded-xl border border-teal-100/60 bg-white/90 px-3 py-1.5 backdrop-blur">
                    <Typography variant="caption" className="text-teal-700/80">
                      {group.label}
                    </Typography>
                  </div>
                  <div className="grid gap-3">
                    {group.items.map((match) => (
                      <MatchCard
                        key={match.id}
                        match={match}
                        onClick={() => handleMatchClick(match.id)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </DashboardLayout>
  )
}
