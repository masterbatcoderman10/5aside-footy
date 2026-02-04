"use client"

import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Users,
  Zap,
  Target,
  ClipboardList,
} from "lucide-react"

import { Button } from "@/components/atoms/button"
import { Icon } from "@/components/atoms/icon"
import { Skeleton } from "@/components/atoms/skeleton"
import { Typography } from "@/components/atoms/typography"
import { Card, CardContent } from "@/components/atoms/card"
import { Badge } from "@/components/atoms/badge"
import { DashboardLayout } from "@/components/templates/dashboard-layout"
import { MatchStatsOverview } from "@/components/organisms/match-stats-overview"
import { useCurrentUser } from "@/hooks/use-current-user"
import { useMatchStats } from "@/hooks/use-match-stats"
import { NAV_ITEMS } from "@/lib/navigation"

interface MatchAttendee {
  id: string
  attended: boolean
  player: {
    id: string
    name: string
    nickname: string | null
    profile_picture: string | null
  }
}

interface MatchVenue {
  id: string
  name: string
  location: string | null
}

interface MatchSeason {
  id: string
  name: string | null
}

interface MatchDetail {
  id: string
  match_date: string
  match_time: string
  venue_id: string
  season_id: string
  format: string
  intensity_level: number | null
  opposition_level: number | null
  home_score: number | null
  away_score: number | null
  shareable_link: string | null
  created_at: string
  recorded_by_admin_id: string | null
  attendance_count: number
  attendees: MatchAttendee[]
  venue: MatchVenue | null
  season: MatchSeason | null
}

interface MatchDetailResponse {
  success: boolean
  data: MatchDetail
  error?: string
}

async function fetchMatchDetail(matchId: string): Promise<MatchDetail> {
  const response = await fetch(`/api/matches/${matchId}`)
  let payload: MatchDetailResponse | null = null
  try {
    payload = (await response.json()) as MatchDetailResponse
  } catch {
    payload = null
  }

  if (!response.ok || !payload?.success) {
    const message = payload?.error || "Failed to fetch match details"
    throw new Error(message)
  }

  return payload.data
}

const parseDateOnly = (dateString: string | undefined) => {
  if (!dateString) return new Date()
  const [year, month, day] = dateString.split("-").map(Number)
  if (!year || !month || !day) {
    return new Date(dateString)
  }
  return new Date(year, month - 1, day)
}

const formatMatchDate = (dateString: string | undefined) => {
  if (!dateString) return "—"
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(parseDateOnly(dateString))
}

const formatMatchTime = (timeString: string | undefined) => {
  if (!timeString) return "—"
  const [hours, minutes] = timeString.split(":")
  const date = new Date()
  date.setHours(parseInt(hours, 10), parseInt(minutes, 10))
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(date)
}

const getIntensityLabel = (level: number | null): string => {
  if (level === null) return "Not specified"
  const labels = ["Very Low", "Low", "Medium", "High", "Very High"]
  return labels[level - 1] || "Not specified"
}

const getOppositionLabel = (level: number | null): string => {
  if (level === null) return "Not specified"
  const labels = ["Very Weak", "Weak", "Average", "Strong", "Very Strong"]
  return labels[level - 1] || "Not specified"
}

export default function MatchDetailPage() {
  const params = useParams()
  const router = useRouter()
  const matchId = typeof params?.id === "string" ? params.id : ""

  const { user: currentUser } = useCurrentUser()
  const {
    data: match,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["match", matchId],
    queryFn: () => fetchMatchDetail(matchId),
    enabled: Boolean(matchId),
    staleTime: 1000 * 30,
  })

  // Fetch match stats to check if user has submitted
  const {
    stats: matchStats,
    isLoading: isStatsLoading,
    error: statsError,
  } = useMatchStats({
    matchId,
    enabled: Boolean(matchId) && Boolean(currentUser?.playerId),
  })

  // Check if current user is an attendee
  const isAttendee = match?.attendees?.some(
    (a) => a.player.id === currentUser?.playerId
  )

  // Check if user has already submitted stats
  const userStats = matchStats?.stats.find(
    (s) => s.playerId === currentUser?.playerId
  )
  const hasSubmitted = userStats?.hasSubmitted ?? false

  // Show CTA if user is attendee and hasn't submitted (and stats have loaded)
  const showSubmitCTA = isAttendee && !isStatsLoading && !hasSubmitted && !statsError

  return (
    <DashboardLayout navItems={NAV_ITEMS} activeNavKey="matches">
      <div className="space-y-6">
        {/* Back Navigation */}
        <Link href="/matches">
          <Button variant="ghost" size="sm" className="gap-1 pl-0">
            <Icon icon={ArrowLeft} size="sm" />
            Back to matches
          </Button>
        </Link>

        {isLoading && <MatchDetailSkeleton />}

        {error && (
          <Card className="border-rose-200 bg-rose-50/50">
            <CardContent className="py-8 text-center">
              <Typography variant="body" className="text-rose-700">
                {error.message || "Failed to load match details"}
              </Typography>
              <Button
                variant="secondary"
                size="sm"
                className="mt-4"
                onClick={() => router.refresh()}
              >
                Try again
              </Button>
            </CardContent>
          </Card>
        )}

        {!isLoading && !error && match && (
          <>
            {/* Submit My Stats CTA - Prominent for non-submitted attendees */}
            {showSubmitCTA && (
              <Card className="overflow-hidden border-teal-500/30 bg-gradient-to-r from-teal-500/10 to-teal-600/5">
                <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-500 text-white shadow-lg shadow-teal-500/20">
                      <Icon icon={ClipboardList} size="md" />
                    </div>
                    <div>
                      <Typography variant="h3" className="text-teal-950">
                        Submit Your Stats
                      </Typography>
                      <Typography variant="caption" className="text-teal-700">
                        Record your goals, assists, and positions for this match
                      </Typography>
                    </div>
                  </div>
                  <Link href={`/matches/${matchId}/stats/submit`}>
                    <Button size="lg" className="shadow-md">
                      Submit My Stats
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )}

            {/* User's Submitted Stats Summary - If already submitted */}
            {hasSubmitted && userStats && (
              <Card className="overflow-hidden border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 to-emerald-600/5">
                <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/20">
                      <Icon icon={CheckCircle2} size="md" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <Typography variant="h3" className="text-emerald-950">
                          Your Stats Submitted
                        </Typography>
                        <Badge
                          variant="default"
                          className="bg-emerald-500 text-white"
                        >
                          Done
                        </Badge>
                      </div>
                      <Typography variant="caption" className="text-emerald-700">
                        {userStats.goals} goal{userStats.goals !== 1 ? "s" : ""} •{" "}
                        {userStats.assists} assist{userStats.assists !== 1 ? "s" : ""}
                        {userStats.positions.length > 0 &&
                          ` • ${userStats.positions.join(", ")}`}
                      </Typography>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-700">
                    <Icon icon={CheckCircle2} size="sm" />
                    <Typography variant="caption" className="font-medium">
                      Submitted{" "}
                      {userStats.submittedAt
                        ? new Date(userStats.submittedAt).toLocaleDateString()
                        : ""}
                    </Typography>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Match Header Card */}
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                {/* Score Section */}
                <div className="bg-gradient-to-br from-teal-500 to-teal-600 px-6 py-8 text-white">
                  <div className="flex items-center justify-center gap-4">
                    <div className="text-center">
                      <Typography
                        variant="display"
                        className="text-5xl font-bold text-white"
                      >
                        {match.home_score ?? 0}
                      </Typography>
                      <Typography variant="caption" className="text-teal-100">
                        Us
                      </Typography>
                    </div>
                    <Typography
                      variant="h2"
                      className="text-3xl font-light text-teal-100"
                    >
                      —
                    </Typography>
                    <div className="text-center">
                      <Typography
                        variant="display"
                        className="text-5xl font-bold text-white"
                      >
                        {match.away_score ?? 0}
                      </Typography>
                      <Typography variant="caption" className="text-teal-100">
                        Them
                      </Typography>
                    </div>
                  </div>

                  {/* Match Meta Below Score */}
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-teal-100">
                    <div className="flex items-center gap-1.5">
                      <Icon icon={Calendar} size="xs" />
                      <Typography variant="caption">
                        {formatMatchDate(match.match_date)}
                      </Typography>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Icon icon={Clock} size="xs" />
                      <Typography variant="caption">
                        {formatMatchTime(match.match_time)}
                      </Typography>
                    </div>
                  </div>
                </div>

                {/* Match Details */}
                <div className="space-y-4 p-6">
                  {/* Venue */}
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-100/80">
                      <Icon
                        icon={MapPin}
                        size="sm"
                        className="text-teal-700"
                      />
                    </div>
                    <div>
                      <Typography variant="label" className="text-teal-700">
                        Venue
                      </Typography>
                      <Typography variant="body" className="text-teal-950">
                        {match.venue?.name ?? "Unknown venue"}
                      </Typography>
                      {match.venue?.location && (
                        <Typography
                          variant="caption"
                          className="text-teal-700/70"
                        >
                          {match.venue.location}
                        </Typography>
                      )}
                    </div>
                  </div>

                  {/* Format */}
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-100/80">
                      <Icon
                        icon={Users}
                        size="sm"
                        className="text-teal-700"
                      />
                    </div>
                    <div>
                      <Typography variant="label" className="text-teal-700">
                        Format
                      </Typography>
                      <Typography variant="body" className="text-teal-950">
                        {match.format}
                      </Typography>
                    </div>
                  </div>

                  {/* Intensity & Opposition */}
                  {(match.intensity_level !== null ||
                    match.opposition_level !== null) && (
                    <div className="grid gap-4 pt-2 sm:grid-cols-2">
                      {match.intensity_level !== null && (
                        <div className="flex items-start gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100/80">
                            <Icon
                              icon={Zap}
                              size="sm"
                              className="text-amber-700"
                            />
                          </div>
                          <div>
                            <Typography
                              variant="label"
                              className="text-teal-700"
                            >
                              Intensity
                            </Typography>
                            <Typography
                              variant="body"
                              className="text-teal-950"
                            >
                              {getIntensityLabel(match.intensity_level)}
                            </Typography>
                          </div>
                        </div>
                      )}

                      {match.opposition_level !== null && (
                        <div className="flex items-start gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-100/80">
                            <Icon
                              icon={Target}
                              size="sm"
                              className="text-violet-700"
                            />
                          </div>
                          <div>
                            <Typography
                              variant="label"
                              className="text-teal-700"
                            >
                              Opposition
                            </Typography>
                            <Typography
                              variant="body"
                              className="text-teal-950"
                            >
                              {getOppositionLabel(match.opposition_level)}
                            </Typography>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Attendees Section */}
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon icon={Users} size="sm" className="text-teal-600" />
                    <Typography variant="h3" className="text-teal-950">
                      Squad ({match.attendance_count})
                    </Typography>
                  </div>
                </div>

                {(match.attendees?.length ?? 0) === 0 ? (
                  <div className="rounded-xl border border-dashed border-teal-200/70 bg-teal-50/40 px-6 py-8 text-center">
                    <Typography
                      variant="body"
                      className="text-teal-700/70 italic"
                    >
                      No attendance recorded for this match.
                    </Typography>
                  </div>
                ) : (
                  <div className="grid gap-2 sm:grid-cols-2">
                    {(match.attendees ?? []).map((attendee) => (
                      <AttendeeItem
                        key={attendee.id}
                        name={attendee.player.name}
                        nickname={attendee.player.nickname}
                        avatarSrc={attendee.player.profile_picture}
                        isCurrentUser={attendee.player.id === currentUser?.playerId}
                      />
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Match Stats Overview */}
            <MatchStatsOverview
              matchId={matchId}
              currentPlayerId={currentUser?.playerId ?? undefined}
            />
          </>
        )}
      </div>
    </DashboardLayout>
  )
}

interface AttendeeItemProps {
  name: string
  nickname: string | null
  avatarSrc: string | null
  isCurrentUser?: boolean
}

function AttendeeItem({ name, nickname, avatarSrc, isCurrentUser }: AttendeeItemProps) {
  const displayName = nickname || name
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <div
      className={`flex items-center gap-3 rounded-lg border p-3 ${
        isCurrentUser
          ? "border-teal-500/50 bg-teal-50/50"
          : "border-teal-100/60 bg-white"
      }`}
    >
      {avatarSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatarSrc}
          alt={displayName}
          className="h-10 w-10 rounded-full object-cover"
        />
      ) : (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 text-sm font-semibold text-teal-700">
          {initials}
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <Typography variant="body" className="truncate font-medium">
            {displayName}
          </Typography>
          {isCurrentUser && (
            <Badge variant="outline" size="sm" className="shrink-0">
              You
            </Badge>
          )}
        </div>
        {nickname && (
          <Typography variant="micro" className="text-teal-700/70 truncate">
            {name}
          </Typography>
        )}
      </div>
    </div>
  )
}

function MatchDetailSkeleton() {
  return (
    <>
      {/* Score Card Skeleton */}
      <div className="overflow-hidden rounded-2xl border border-teal-100/60 bg-white/80 shadow-md">
        <div className="bg-gradient-to-br from-teal-500/50 to-teal-600/50 px-6 py-8">
          <div className="flex items-center justify-center gap-4">
            <Skeleton className="h-16 w-16" />
            <Skeleton className="h-8 w-8" />
            <Skeleton className="h-16 w-16" />
          </div>
          <div className="mt-4 flex justify-center gap-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-20" />
          </div>
        </div>
        <div className="space-y-4 p-6">
          <div className="flex items-start gap-3">
            <Skeleton className="h-8 w-8 rounded-lg" />
            <div className="flex-1 space-y-1">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Skeleton className="h-8 w-8 rounded-lg" />
            <div className="flex-1 space-y-1">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-4 w-24" />
            </div>
          </div>
        </div>
      </div>

      {/* Attendees Skeleton */}
      <div className="rounded-2xl border border-teal-100/60 bg-white/80 p-6 shadow-md">
        <Skeleton className="mb-4 h-5 w-32" />
        <div className="grid gap-2 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-lg border border-teal-100/60 p-3"
            >
              <Skeleton className="h-10 w-10 rounded-full" />
              <Skeleton className="h-4 w-24" />
            </div>
          ))}
        </div>
      </div>

      {/* Stats Skeleton */}
      <div className="rounded-2xl border border-teal-100/60 bg-white/80 p-6 shadow-md">
        <Skeleton className="mb-4 h-5 w-32" />
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center justify-between gap-4 rounded-lg border border-border/50 p-3 mb-2"
          >
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="space-y-1">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-16" />
              </div>
            </div>
            <Skeleton className="h-8 w-20" />
          </div>
        ))}
      </div>
    </>
  )
}
