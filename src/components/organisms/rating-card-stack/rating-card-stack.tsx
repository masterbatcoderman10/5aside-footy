"use client"

import * as React from "react"
import { AnimatePresence } from "framer-motion"
import { Star } from "lucide-react"
import { Icon } from "@/components/atoms/icon"
import { ProgressBar } from "@/components/atoms/progress-bar"
import { Typography } from "@/components/atoms/typography"
import type { PlayerToRate, RatingCategory } from "@/types/voting"
import { RATING_CATEGORIES } from "@/types/voting"
import { cn } from "@/lib/utils"
import { RatingCard } from "./rating-card"

interface RatingCardStackProps {
  /** All players available for rating */
  players: PlayerToRate[]
  /** Current user's ID for self-rating prevention */
  currentUserId: string
  /** Callback when ratings are submitted for a player */
  onSubmitRatings: (
    playerId: string,
    ratings: Record<RatingCategory, number>
  ) => void
  /** Callback when all players have been rated */
  onComplete: () => void
  /** Additional class names */
  className?: string
}

const DEFAULT_RATING = 3

function createDefaultRatings(): Record<RatingCategory, number> {
  return RATING_CATEGORIES.reduce(
    (acc, category) => {
      acc[category] = DEFAULT_RATING
      return acc
    },
    {} as Record<RatingCategory, number>
  )
}

/**
 * RatingCardStack organism for player ratings.
 *
 * Displays one player at a time with 5 rating categories:
 * - Passing
 * - Dribbling
 * - Impact
 * - Shooting
 * - Overall
 *
 * Self-rating is automatically prevented.
 */
function RatingCardStack({
  players,
  currentUserId,
  onSubmitRatings,
  onComplete,
  className,
}: RatingCardStackProps) {
  // Filter out current user
  const eligiblePlayers = React.useMemo(
    () => players.filter((player) => player.id !== currentUserId),
    [players, currentUserId]
  )

  // Track current player index
  const [currentIndex, setCurrentIndex] = React.useState(0)

  // Track current ratings
  const [ratings, setRatings] = React.useState<Record<RatingCategory, number>>(
    createDefaultRatings
  )

  // Get current player
  const currentPlayer = eligiblePlayers[currentIndex]

  // Calculate progress
  const total = eligiblePlayers.length
  const current = Math.min(currentIndex + 1, total)

  // Handle rating change
  const handleRatingChange = React.useCallback(
    (category: RatingCategory, value: number) => {
      setRatings((prev) => ({
        ...prev,
        [category]: value,
      }))
    },
    []
  )

  // Handle submit
  const handleSubmit = React.useCallback(() => {
    if (!currentPlayer) return

    onSubmitRatings(currentPlayer.id, ratings)

    const nextIndex = currentIndex + 1
    if (nextIndex >= eligiblePlayers.length) {
      onComplete()
    } else {
      setCurrentIndex(nextIndex)
      // Reset ratings for next player
      setRatings(createDefaultRatings())
    }
  }, [
    currentPlayer,
    currentIndex,
    eligiblePlayers.length,
    ratings,
    onSubmitRatings,
    onComplete,
  ])

  // Empty state
  if (eligiblePlayers.length === 0) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center p-8 text-center",
          className
        )}
      >
        <div className="mb-4 rounded-full bg-muted p-4">
          <Icon icon={Star} size="xl" className="text-muted-foreground" />
        </div>
        <Typography variant="h3" className="mb-2">
          No players to rate
        </Typography>
        <Typography variant="body" className="text-muted-foreground">
          There are no other players to rate for this match.
        </Typography>
      </div>
    )
  }

  // All players rated
  if (currentIndex >= eligiblePlayers.length) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center p-8 text-center",
          className
        )}
      >
        <div className="mb-4 rounded-full bg-primary/10 p-4">
          <Icon icon={Star} size="xl" className="text-primary" />
        </div>
        <Typography variant="h3" className="mb-2">
          Ratings complete!
        </Typography>
        <Typography variant="body" className="text-muted-foreground">
          Thanks for rating your teammates.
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
          {current} of {total} players rated
        </Typography>
      </div>

      {/* Rating card with animation */}
      <AnimatePresence mode="wait">
        {currentPlayer && (
          <RatingCard
            key={currentPlayer.id}
            player={currentPlayer}
            ratings={ratings}
            onRatingChange={handleRatingChange}
            onSubmit={handleSubmit}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export { RatingCardStack }
export type { RatingCardStackProps }
