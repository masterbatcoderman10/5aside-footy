"use client"

import { Users } from "lucide-react"

import { Card, CardContent } from "@/components/atoms/card"
import { Icon } from "@/components/atoms/icon"
import { Typography } from "@/components/atoms/typography"
import { ScoreDisplay } from "@/components/organisms/score-display"

interface OutcomeStepProps {
  homeScore: number
  awayScore: number
  attendingCount: number
  onHomeScoreChange: (score: number) => void
  onAwayScoreChange: (score: number) => void
}

export function OutcomeStep({
  homeScore,
  awayScore,
  attendingCount,
  onHomeScoreChange,
  onAwayScoreChange,
}: OutcomeStepProps) {
  return (
    <div className="space-y-8 py-4">
      {/* Match Summary Card */}
      <Card>
        <CardContent className="flex items-center gap-3 p-4">
          <Icon icon={Users} size="lg" className="text-muted-foreground" />
          <div>
            <Typography variant="h4">Match Summary</Typography>
            <Typography variant="caption">
              <span className="text-primary font-semibold">{attendingCount}</span>{" "}
              players attending
            </Typography>
          </div>
        </CardContent>
      </Card>

      {/* Score Display */}
      <div className="flex justify-center py-8">
        <ScoreDisplay
          homeScore={homeScore}
          awayScore={awayScore}
          onHomeScoreChange={onHomeScoreChange}
          onAwayScoreChange={onAwayScoreChange}
          className="w-full max-w-md"
        />
      </div>

      {/* Instructional Text */}
      <Typography
        variant="caption"
        className="text-center block text-muted-foreground"
      >
        Set the final score
      </Typography>
    </div>
  )
}

export type { OutcomeStepProps }
