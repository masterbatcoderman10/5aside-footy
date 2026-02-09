"use client"

import * as React from "react"
import { AlertCircle, CheckCircle2, Clock, Goal } from "@/components/atoms/icons"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/atoms/card"
import { Icon } from "@/components/atoms/icon"
import { Typography } from "@/components/atoms/typography"
import { Skeleton } from "@/components/atoms/skeleton"
import { PlayerStatRow } from "@/components/molecules/player-stat-row"
import { useMatchStats } from "@/hooks/use-match-stats"
import { cn } from "@/lib/utils"

interface MatchStatsOverviewProps {
  matchId: string
  currentPlayerId?: string
  onPlayerClick?: (playerId: string) => void
  onAddStats?: (playerId: string) => void
  className?: string
}

export function MatchStatsOverview({
  matchId,
  currentPlayerId,
  onPlayerClick,
  onAddStats,
  className,
}: MatchStatsOverviewProps) {
  const {
    stats,
    isLoading,
    error,
    submittedCount,
    totalCount,
    isComplete,
    hasUnreportedGoals,
  } = useMatchStats({ matchId })

  if (isLoading) {
    return <MatchStatsOverviewSkeleton className={className} />
  }

  if (error) {
    return (
      <Card className={cn("border-rose-200 bg-rose-50/50", className)}>
        <CardContent className="py-8 text-center">
          <Icon
            icon={AlertCircle}
            size="md"
            className="mx-auto mb-2 text-rose-500"
          />
          <Typography variant="body" className="text-rose-700">
            Failed to load match stats
          </Typography>
          <Typography variant="caption" className="text-rose-600/70">
            {error.message}
          </Typography>
        </CardContent>
      </Card>
    )
  }

  if (!stats || stats.stats.length === 0) {
    return (
      <Card className={className}>
        <CardContent className="py-8 text-center">
          <Typography
            variant="body"
            className="text-muted-foreground italic"
          >
            No attendance recorded for this match.
          </Typography>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={className}>
      <CardHeader className="pb-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <CardTitle>Match Stats</CardTitle>
            <StatusBadge
              submittedCount={submittedCount}
              totalCount={totalCount}
              isComplete={isComplete}
            />
          </div>
          {hasUnreportedGoals && stats.homeScore !== null && (
            <GoalValidationAlert
              totalReported={stats.totalReportedGoals}
              matchScore={stats.homeScore}
              remaining={stats.homeScore - stats.totalReportedGoals}
            />
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Home Team */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-teal-100">
              <Typography variant="h4" className="text-teal-800">
                Home Team
              </Typography>
              <div className="px-2 py-0.5 rounded-full bg-teal-100 text-teal-700 text-xs font-semibold">
                {stats.stats.filter(s => s.team === 'home').length}
              </div>
            </div>
            {stats.stats.filter(s => s.team === 'home').map((playerStat) => (
              <PlayerStatRow
                key={playerStat.playerId}
                playerName={playerStat.playerName}
                avatarSrc={playerStat.playerAvatar}
                goals={playerStat.goals}
                assists={playerStat.assists}
                positions={playerStat.positions}
                hasSubmitted={playerStat.hasSubmitted}
                team="home"
                isApproved={false}
                onAddStats={
                  !playerStat.hasSubmitted && onAddStats
                    ? () => onAddStats(playerStat.playerId)
                    : undefined
                }
                onClick={
                  onPlayerClick
                    ? () => onPlayerClick(playerStat.playerId)
                    : undefined
                }
                className={cn(
                  playerStat.playerId === currentPlayerId &&
                    "ring-2 ring-teal-500/30"
                )}
              />
            ))}
            {stats.stats.filter(s => s.team === 'home').length === 0 && (
              <Typography variant="caption" className="text-muted-foreground italic pl-2">
                No players assigned to home team
              </Typography>
            )}
          </div>

          {/* Away Team */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-bronze-200">
              <Typography variant="h4" className="text-bronze-800">
                Away Team
              </Typography>
              <div className="px-2 py-0.5 rounded-full bg-bronze-100 text-bronze-700 text-xs font-semibold">
                {stats.stats.filter(s => s.team === 'away').length}
              </div>
            </div>
            {stats.stats.filter(s => s.team === 'away').map((playerStat) => (
              <PlayerStatRow
                key={playerStat.playerId}
                playerName={playerStat.playerName}
                avatarSrc={playerStat.playerAvatar}
                goals={playerStat.goals}
                assists={playerStat.assists}
                positions={playerStat.positions}
                hasSubmitted={playerStat.hasSubmitted}
                team="away"
                isApproved={false}
                onAddStats={
                  !playerStat.hasSubmitted && onAddStats
                    ? () => onAddStats(playerStat.playerId)
                    : undefined
                }
                onClick={
                  onPlayerClick
                    ? () => onPlayerClick(playerStat.playerId)
                    : undefined
                }
                className={cn(
                  playerStat.playerId === currentPlayerId &&
                    "ring-2 ring-bronze-500/30"
                )}
              />
            ))}
             {stats.stats.filter(s => s.team === 'away').length === 0 && (
              <Typography variant="caption" className="text-muted-foreground italic pl-2">
                No players assigned to away team
              </Typography>
            )}
          </div>
        </div>

        {/* Unassigned Players (fallback) */}
        {stats.stats.filter(s => !s.team).length > 0 && (
           <div className="space-y-3 mt-6 pt-4 border-t border-slate-100">
            <Typography variant="h4" className="text-slate-600">
              Unassigned
            </Typography>
            {stats.stats.filter(s => !s.team).map((playerStat) => (
              <PlayerStatRow
                key={playerStat.playerId}
                playerName={playerStat.playerName}
                avatarSrc={playerStat.playerAvatar}
                goals={playerStat.goals}
                assists={playerStat.assists}
                positions={playerStat.positions}
                hasSubmitted={playerStat.hasSubmitted}
                isApproved={false}
                onAddStats={
                  !playerStat.hasSubmitted && onAddStats
                    ? () => onAddStats(playerStat.playerId)
                    : undefined
                }
                onClick={
                  onPlayerClick
                    ? () => onPlayerClick(playerStat.playerId)
                    : undefined
                }
                className={cn(
                  playerStat.playerId === currentPlayerId &&
                    "ring-2 ring-slate-500/30"
                )}
              />
             ))}
           </div>
        )}
      </CardContent>
    </Card>
  )
}

interface StatusBadgeProps {
  submittedCount: number
  totalCount: number
  isComplete: boolean
}

function StatusBadge({ submittedCount, totalCount, isComplete }: StatusBadgeProps) {
  if (isComplete) {
    return (
      <div className="flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-700">
        <Icon icon={CheckCircle2} size="xs" />
        <Typography variant="micro" className="font-medium">
          All submitted
        </Typography>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-amber-700">
      <Icon icon={Clock} size="xs" />
      <Typography variant="micro" className="font-medium">
        {submittedCount}/{totalCount} submitted
      </Typography>
    </div>
  )
}

interface GoalValidationAlertProps {
  totalReported: number
  matchScore: number
  remaining: number
}

function GoalValidationAlert({
  totalReported,
  matchScore,
  remaining,
}: GoalValidationAlertProps) {
  const isOverReported = totalReported > matchScore

  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-lg px-3 py-2 text-sm",
        isOverReported
          ? "bg-rose-100 text-rose-700"
          : "bg-amber-50 text-amber-700"
      )}
    >
      <Icon icon={Goal} size="xs" />
      <Typography variant="micro" className="font-medium">
        {isOverReported
          ? `Goals exceed match score! (${totalReported}/${matchScore})`
          : `${remaining} goal${remaining !== 1 ? "s" : ""} remaining to report`}
      </Typography>
    </div>
  )
}

interface MatchStatsOverviewSkeletonProps {
  className?: string
}

function MatchStatsOverviewSkeleton({ className }: MatchStatsOverviewSkeletonProps) {
  return (
    <Card className={className}>
      <CardHeader className="pb-4">
        <Skeleton className="h-6 w-32" />
      </CardHeader>
      <CardContent className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center justify-between gap-4 rounded-lg border border-border/50 p-3"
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
      </CardContent>
    </Card>
  )
}

