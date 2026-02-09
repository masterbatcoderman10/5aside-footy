"use client"

import { useQuery } from "@tanstack/react-query"

export interface PlayerBestGoal {
  goalNumber: number
  footUsed: string | null
  description: string
}

export interface PlayerMatchStat {
  playerId: string
  playerName: string
  playerAvatar: string | null
  goals: number
  assists: number
  positions: string[]
  hasSubmitted: boolean
  submittedAt: string | null
  team: "home" | "away" | null
  bestGoal?: PlayerBestGoal
}

export interface MatchStatsSummary {
  matchId: string
  homeScore: number | null
  awayScore: number | null
  totalReportedGoals: number
  remainingGoalsToReport: number
  stats: PlayerMatchStat[]
}

interface MatchStatsResponse {
  matchId: string
  homeScore: number | null
  awayScore: number | null
  totalReportedGoals: number
  remainingGoalsToReport: number
  stats: PlayerMatchStat[]
  error?: string
}

async function fetchMatchStats(matchId: string): Promise<MatchStatsSummary> {
  const response = await fetch(`/api/matches/${matchId}/stats`)
  let payload: MatchStatsResponse | null = null
  try {
    payload = (await response.json()) as MatchStatsResponse
  } catch {
    payload = null
  }

  if (!response.ok) {
    const message = payload?.error || "Failed to fetch match stats"
    throw new Error(message)
  }

  if (!payload) {
    throw new Error("Invalid response from server")
  }

  return {
    matchId: payload.matchId,
    homeScore: payload.homeScore,
    awayScore: payload.awayScore,
    totalReportedGoals: payload.totalReportedGoals,
    remainingGoalsToReport: payload.remainingGoalsToReport,
    stats: payload.stats || [],
  }
}

export interface UseMatchStatsOptions {
  matchId: string
  enabled?: boolean
}

export interface UseMatchStatsReturn {
  stats: MatchStatsSummary | null
  isLoading: boolean
  error: Error | null
  refetch: () => void
  /** Number of players who have submitted stats */
  submittedCount: number
  /** Number of total attendees */
  totalCount: number
  /** Whether all attendees have submitted stats */
  isComplete: boolean
  /** Whether there are unreported goals (goals remaining to be assigned) */
  hasUnreportedGoals: boolean
}

export function useMatchStats(options: UseMatchStatsOptions): UseMatchStatsReturn {
  const { matchId, enabled = true } = options

  const query = useQuery({
    queryKey: ["match-stats", matchId],
    queryFn: () => fetchMatchStats(matchId),
    enabled: enabled && Boolean(matchId),
    staleTime: 1000 * 30, // 30 seconds
  })

  const stats = query.data ?? null
  const submittedCount = stats?.stats.filter((s) => s.hasSubmitted).length ?? 0
  const totalCount = stats?.stats.length ?? 0
  const isComplete = totalCount > 0 && submittedCount === totalCount
  const hasUnreportedGoals = (stats?.remainingGoalsToReport ?? 0) > 0

  return {
    stats,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    submittedCount,
    totalCount,
    isComplete,
    hasUnreportedGoals,
  }
}
