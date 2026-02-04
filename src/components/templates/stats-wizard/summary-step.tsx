"use client"

import { AlertTriangle } from "@/components/atoms/icons"

import { Icon } from "@/components/atoms/icon"
import { Typography } from "@/components/atoms/typography"
import { SwipeToConfirm } from "@/components/molecules/swipe-to-confirm"
import { StatsSummaryCard } from "@/components/organisms/stats-summary-card"
import { cn } from "@/lib/utils"

interface SummaryStepProps {
  /** Player display name */
  playerName: string
  /** Player avatar URL */
  playerAvatarUrl?: string
  /** Array of position strings (e.g., ["Left Forward", "Center Mid"]) */
  positions: string[]
  /** Number of goals scored */
  goals: number
  /** Number of assists */
  assists: number
  /** Description of best goal (if applicable) */
  bestGoalDescription?: string
  /** Callback when swipe is completed */
  onConfirm: () => void
  /** Shows loading spinner on swipe thumb */
  isSubmitting: boolean
  /** Shows success checkmark with bounce animation */
  isSuccess: boolean
  className?: string
}

/**
 * Summary step for stats wizard (Screen 4).
 * Displays player stats for review before final submission.
 * Uses swipe-to-confirm to prevent accidental submissions.
 */
function SummaryStep({
  playerName,
  playerAvatarUrl,
  positions,
  goals,
  assists,
  bestGoalDescription,
  onConfirm,
  isSubmitting,
  isSuccess,
  className,
}: SummaryStepProps) {
  return (
    <div className={cn("space-y-6 py-4", className)}>
      {/* Warning Message */}
      <div className="flex items-start gap-3 p-4 rounded-lg bg-warning/10 border border-warning/20">
        <Icon
          icon={AlertTriangle}
          size="md"
          className="text-warning flex-shrink-0 mt-0.5"
        />
        <div>
          <Typography variant="label" className="text-warning">
            Review carefully
          </Typography>
          <Typography variant="caption" className="text-warning/80">
            Stats cannot be edited after submission
          </Typography>
        </div>
      </div>

      {/* Stats Summary Card */}
      <StatsSummaryCard
        playerName={playerName}
        playerAvatarUrl={playerAvatarUrl}
        positions={positions}
        goals={goals}
        assists={assists}
        bestGoalDescription={bestGoalDescription}
      />

      {/* Swipe to Confirm */}
      <div className="pt-4 flex justify-center">
        <SwipeToConfirm
          onConfirm={onConfirm}
          isLoading={isSubmitting}
          isSuccess={isSuccess}
          label="Swipe to submit"
          className="w-full max-w-md"
        />
      </div>
    </div>
  )
}

export { SummaryStep }
export type { SummaryStepProps }
