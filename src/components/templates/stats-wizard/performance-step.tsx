"use client"

import { cn } from "@/lib/utils"
import { SplitCounter } from "@/components/organisms/split-counter"

interface PerformanceStepProps {
  /** Number of goals scored */
  goals: number
  /** Number of assists made */
  assists: number
  /** Match score for reference display */
  matchScore: { home: number; away: number }
  /** Callback when goals value changes */
  onGoalsChange: (goals: number) => void
  /** Callback when assists value changes */
  onAssistsChange: (assists: number) => void
  /** Additional class names */
  className?: string
}

/**
 * Performance step for the Stats Logging wizard (Screen 2).
 * Allows players to enter their goals and assists using a split counter layout.
 */
export function PerformanceStep({
  goals,
  assists,
  matchScore,
  onGoalsChange,
  onAssistsChange,
  className,
}: PerformanceStepProps) {
  return (
    <div className={cn("flex flex-col flex-1 min-h-0", className)}>
      <SplitCounter
        topLabel="Goals"
        topValue={goals}
        onTopChange={onGoalsChange}
        bottomLabel="Assists"
        bottomValue={assists}
        onBottomChange={onAssistsChange}
        matchScore={matchScore}
      />
    </div>
  )
}

export type { PerformanceStepProps }
