"use client"

import * as React from "react"

import { Button } from "@/components/atoms/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/atoms/card"
import { Typography } from "@/components/atoms/typography"
import { PlayerStatRow } from "@/components/molecules/player-stat-row"

interface PlayerStatSummary {
  playerId: string
  name: string
  avatar?: string
  goals: number
  assists: number
  positions: string[]
  hasSubmitted: boolean
  isApproved: boolean
}

interface MatchStatsSummaryProps {
  matchId: string
  matchDate: Date
  matchScore: { us: number; them: number }
  playerStats: PlayerStatSummary[]
  onApprove: (playerId: string) => void
  onEdit: (playerId: string) => void
  onAddStats: (playerId: string) => void
  onApproveAll: () => void
}

const formatMatchDate = (date: Date) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date)

export function MatchStatsSummary({
  matchId,
  matchDate,
  matchScore,
  playerStats,
  onApprove,
  onEdit,
  onAddStats,
  onApproveAll,
}: MatchStatsSummaryProps) {
  const missingCount = playerStats.filter((player) => !player.hasSubmitted).length
  const totalGoals = playerStats.reduce((sum, player) => sum + player.goals, 0)
  const goalMismatch = totalGoals > matchScore.us
  const hasSubmissions = playerStats.some((player) => player.hasSubmitted)

  return (
    <Card data-match-id={matchId}>
      <CardHeader className="space-y-2">
        <Typography variant="h2">Match Stats - {formatMatchDate(matchDate)}</Typography>
        {missingCount > 0 && (
          <div className="rounded-lg border border-border bg-muted/60 px-3 py-2">
            <Typography variant="caption" className="text-foreground">
              {missingCount} player{missingCount === 1 ? "" : "s"} have not submitted stats
            </Typography>
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-3">
        {playerStats.map((player) => (
          <PlayerStatRow
            key={player.playerId}
            playerName={player.name}
            avatarSrc={player.avatar}
            goals={player.goals}
            assists={player.assists}
            positions={player.positions}
            hasSubmitted={player.hasSubmitted}
            isApproved={player.isApproved}
            onApprove={player.hasSubmitted ? () => onApprove(player.playerId) : undefined}
            onEdit={player.hasSubmitted ? () => onEdit(player.playerId) : undefined}
            onAddStats={!player.hasSubmitted ? () => onAddStats(player.playerId) : undefined}
          />
        ))}

        {goalMismatch && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2">
            <Typography variant="caption" className="text-destructive">
              Warning: Total goals ({totalGoals}) exceeds match score ({matchScore.us})
            </Typography>
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-4">
        <Button onClick={onApproveAll} className="w-full" disabled={!hasSubmissions}>
          Approve All Stats
        </Button>
      </CardFooter>
    </Card>
  )
}
