"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { GoalCarousel } from "@/components/organisms/goal-carousel"
import { GoalDetailInput } from "@/components/organisms/goal-detail-input"

interface BestGoalStepProps {
  goalCount: number
  selectedGoalNumber: number | null
  description: string
  footUsed: "left" | "right" | "header" | null
  onSelectGoal: (num: number) => void
  onDescriptionChange: (desc: string) => void
  onFootChange: (foot: "left" | "right" | "header" | null) => void
  error?: string
  className?: string
}

/**
 * Best Goal step for Stats Wizard (Screen 3).
 * Only shown if goals >= 1.
 *
 * - If goalCount === 1: Shows only GoalDetailInput
 * - If goalCount > 1: Shows GoalCarousel + GoalDetailInput
 */
export function BestGoalStep({
  goalCount,
  selectedGoalNumber,
  description,
  footUsed,
  onSelectGoal,
  onDescriptionChange,
  onFootChange,
  error,
  className,
}: BestGoalStepProps) {
  // Auto-select goal 1 when only one goal scored
  React.useEffect(() => {
    if (goalCount === 1 && selectedGoalNumber === null) {
      onSelectGoal(1)
    }
  }, [goalCount, selectedGoalNumber, onSelectGoal])

  if (goalCount <= 0) {
    return null
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Goal Carousel - only show when multiple goals */}
      {goalCount > 1 && (
        <GoalCarousel
          goalCount={goalCount}
          selectedGoalNumber={selectedGoalNumber}
          onSelectGoal={onSelectGoal}
        />
      )}

      {/* Goal Detail Input - always shown */}
      <GoalDetailInput
        description={description}
        footUsed={footUsed}
        onDescriptionChange={onDescriptionChange}
        onFootChange={onFootChange}
        error={error}
      />
    </div>
  )
}

export type { BestGoalStepProps }
