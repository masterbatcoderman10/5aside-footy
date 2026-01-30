"use client"

import * as React from "react"
import { Minus, Plus } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/atoms/button"
import { Icon } from "@/components/atoms/icon"
import { Typography } from "@/components/atoms/typography"

interface ScoreDisplayProps {
  /** "Us" score (home) */
  homeScore: number
  /** "Them" score (away) */
  awayScore: number
  /** Callback when home score changes */
  onHomeScoreChange: (score: number) => void
  /** Callback when away score changes */
  onAwayScoreChange: (score: number) => void
  /** Minimum score (defaults to 0) */
  minScore?: number
  /** Maximum score (defaults to 20) */
  maxScore?: number
  /** Additional class names */
  className?: string
}

export function ScoreDisplay({
  homeScore,
  awayScore,
  onHomeScoreChange,
  onAwayScoreChange,
  minScore = 0,
  maxScore = 20,
  className,
}: ScoreDisplayProps) {
  const handleHomeDecrement = () => {
    if (homeScore > minScore) {
      onHomeScoreChange(homeScore - 1)
    }
  }

  const handleHomeIncrement = () => {
    if (homeScore < maxScore) {
      onHomeScoreChange(homeScore + 1)
    }
  }

  const handleAwayDecrement = () => {
    if (awayScore > minScore) {
      onAwayScoreChange(awayScore - 1)
    }
  }

  const handleAwayIncrement = () => {
    if (awayScore < maxScore) {
      onAwayScoreChange(awayScore + 1)
    }
  }

  return (
    <div
      className={cn(
        "flex flex-row items-center justify-between gap-8",
        className
      )}
    >
      {/* Home Side (Us) */}
      <div className="flex flex-col items-center gap-3">
        <Typography
          variant="caption"
          className="text-sm uppercase tracking-wider text-muted-foreground"
        >
          Us
        </Typography>
        <div className="flex items-center gap-4">
          <div className="flex flex-col gap-2">
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handleHomeDecrement}
              disabled={homeScore <= minScore}
              aria-label="Decrease home score"
              className="h-12 w-12"
            >
              <Icon icon={Minus} size="md" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handleHomeIncrement}
              disabled={homeScore >= maxScore}
              aria-label="Increase home score"
              className="h-12 w-12"
            >
              <Icon icon={Plus} size="md" />
            </Button>
          </div>
          <Typography
            variant="display"
            as="div"
            className="text-6xl font-bold text-primary tabular-nums"
          >
            {homeScore}
          </Typography>
        </div>
      </div>

      {/* VS Divider */}
      <Typography
        variant="body"
        as="div"
        className="text-lg font-medium text-muted-foreground"
      >
        VS
      </Typography>

      {/* Away Side (Them) */}
      <div className="flex flex-col items-center gap-3">
        <Typography
          variant="caption"
          className="text-sm uppercase tracking-wider text-muted-foreground"
        >
          Them
        </Typography>
        <div className="flex items-center gap-4">
          <Typography
            variant="display"
            as="div"
            className="text-6xl font-bold text-primary tabular-nums"
          >
            {awayScore}
          </Typography>
          <div className="flex flex-col gap-2">
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handleAwayDecrement}
              disabled={awayScore <= minScore}
              aria-label="Decrease away score"
              className="h-12 w-12"
            >
              <Icon icon={Minus} size="md" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handleAwayIncrement}
              disabled={awayScore >= maxScore}
              aria-label="Increase away score"
              className="h-12 w-12"
            >
              <Icon icon={Plus} size="md" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
