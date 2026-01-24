"use client"

import * as React from "react"

import { Badge } from "@/components/atoms/badge"
import { Card, CardContent } from "@/components/atoms/card"
import { Icon } from "@/components/atoms/icon"
import { CheckCircle2, Clock, Users } from "@/components/atoms/icons"
import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"

interface MatchCardData {
  id: string
  date: Date
  venue: string
  scoreUs: number
  scoreThem: number
  attendanceCount: number
  approvalCount: number
  isFinalized: boolean
}

interface MatchCardProps {
  match: MatchCardData
  onClick?: () => void
}

const formatMatchDate = (date: Date) =>
  new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(date)

const formatMatchTime = (date: Date) =>
  new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(date)

export function MatchCard({ match, onClick }: MatchCardProps) {
  const isClickable = Boolean(onClick)
  const attendanceLabel = match.attendanceCount === 1 ? "player" : "players"
  const approvalLabel = match.isFinalized
    ? `Approved ${match.approvalCount}/2`
    : `Approval ${match.approvalCount}/2`
  const ApprovalIcon = match.isFinalized ? CheckCircle2 : Clock

  return (
    <Card
      role={isClickable ? "button" : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(event) => {
        if (!isClickable) return
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          onClick?.()
        }
      }}
      className={cn(
        "transition-colors",
        isClickable &&
          "cursor-pointer hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      )}
      aria-label={
        isClickable ? `${match.venue} match on ${formatMatchDate(match.date)}` : undefined
      }
    >
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <Typography variant="caption">{formatMatchDate(match.date)}</Typography>
          <Typography variant="caption">{formatMatchTime(match.date)}</Typography>
        </div>

        <Typography variant="body" className="text-foreground">
          {match.venue}
        </Typography>

        <div className="flex items-center justify-center gap-3 py-2">
          <Typography variant="display" className="leading-none">
            {match.scoreUs}
          </Typography>
          <Typography variant="h3" className="text-muted-foreground">
            -
          </Typography>
          <Typography variant="display" className="leading-none">
            {match.scoreThem}
          </Typography>
        </div>

        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="gap-1">
            <Icon icon={Users} size="xs" />
            {match.attendanceCount} {attendanceLabel}
          </Badge>
          <Badge variant={match.isFinalized ? "default" : "outline"} className="gap-1">
            <Icon icon={ApprovalIcon} size="xs" />
            {approvalLabel}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
