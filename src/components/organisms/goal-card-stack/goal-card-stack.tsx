"use client"

import * as React from "react"
import { AnimatePresence } from "framer-motion"
import { Trophy } from "lucide-react"
import { Button } from "@/components/atoms/button"
import { Icon } from "@/components/atoms/icon"
import { ProgressBar } from "@/components/atoms/progress-bar"
import { Typography } from "@/components/atoms/typography"
import type { GoalEntry } from "@/types/voting"
import { cn } from "@/lib/utils"
import { GoalCard } from "./goal-card"

interface GoalCardStackProps {
  /** All goals available for voting */
  goals: GoalEntry[]
  /** Current user's ID for self-vote prevention */
  currentUserId: string
  /** Callback when user votes for a goal (swipe right) */
  onVote: (goalId: string) => void
  /** Callback when user skips a goal (swipe left) */
  onSkip: (goalId: string) => void
  /** Callback when all cards have been processed */
  onComplete: () => void
  /** Additional class names */
  className?: string
}

/**
 * GoalCardStack organism for Goal of the Match (GOTM) voting.
 *
 * Displays goals as swipeable cards. Users can:
 * - Swipe right to vote
 * - Swipe left to skip
 * - Use buttons as accessibility alternatives
 *
 * Self-goals are automatically filtered out.
 */
function GoalCardStack({
  goals,
  currentUserId,
  onVote,
  onSkip,
  onComplete,
  className,
}: GoalCardStackProps) {
  // Filter out goals from current user
  const eligibleGoals = React.useMemo(
    () => goals.filter((goal) => goal.playerId !== currentUserId),
    [goals, currentUserId]
  )

  // Track current card index
  const [currentIndex, setCurrentIndex] = React.useState(0)

  // Get remaining goals to display (show up to 3 cards in stack)
  const remainingGoals = eligibleGoals.slice(currentIndex)
  const visibleGoals = remainingGoals.slice(0, 3)
  const currentGoal = visibleGoals[0]

  // Calculate progress
  const total = eligibleGoals.length
  const current = Math.min(currentIndex + 1, total)

  // Advance to the next card and call appropriate callback
  const advanceCard = (goalId: string, isVote: boolean) => {
    if (isVote) {
      onVote(goalId)
    } else {
      onSkip(goalId)
    }
    const nextIndex = currentIndex + 1
    setCurrentIndex(nextIndex)
    if (nextIndex >= eligibleGoals.length) {
      onComplete()
    }
  }

  // Handle vote (swipe right)
  const handleVote = () => {
    if (currentGoal) {
      advanceCard(currentGoal.id, true)
    }
  }

  // Handle skip (swipe left)
  const handleSkip = () => {
    if (currentGoal) {
      advanceCard(currentGoal.id, false)
    }
  }

  // Empty state
  if (eligibleGoals.length === 0) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center p-8 text-center",
          className
        )}
      >
        <div className="mb-4 rounded-full bg-muted p-4">
          <Icon icon={Trophy} size="xl" className="text-muted-foreground" />
        </div>
        <Typography variant="h3" className="mb-2">
          No goals to vote on
        </Typography>
        <Typography variant="body" className="text-muted-foreground">
          Nil-nil thriller! Check back after the next match.
        </Typography>
      </div>
    )
  }

  // All cards processed
  if (currentIndex >= eligibleGoals.length) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center p-8 text-center",
          className
        )}
      >
        <div className="mb-4 rounded-full bg-primary/10 p-4">
          <Icon icon={Trophy} size="xl" className="text-primary" />
        </div>
        <Typography variant="h3" className="mb-2">
          Voting complete!
        </Typography>
        <Typography variant="body" className="text-muted-foreground">
          Thanks for voting on Goal of the Match.
        </Typography>
      </div>
    )
  }

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {/* Progress indicator */}
      <div className="flex items-center gap-3">
        <ProgressBar value={current} max={total} className="flex-1" />
        <Typography variant="caption" className="text-muted-foreground">
          {current} of {total}
        </Typography>
      </div>

      {/* Card stack */}
      <div className="relative aspect-[3/4] w-full">
        <AnimatePresence mode="popLayout">
          {visibleGoals.map((goal, index) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              isTop={index === 0}
              index={index}
              onSwipeLeft={handleSkip}
              onSwipeRight={handleVote}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Button controls (accessibility) */}
      <div className="flex gap-4">
        <Button
          variant="outline"
          className="flex-1"
          onClick={handleSkip}
          aria-label="Skip this goal"
        >
          Skip
        </Button>
        <Button
          variant="default"
          className="flex-1"
          onClick={handleVote}
          aria-label="Vote for this goal"
        >
          Vote
        </Button>
      </div>
    </div>
  )
}

export { GoalCardStack }
export type { GoalCardStackProps }
