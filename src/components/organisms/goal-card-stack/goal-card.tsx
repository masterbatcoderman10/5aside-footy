"use client"

import * as React from "react"
import { motion, useMotionValue, useTransform, type PanInfo } from "framer-motion"
import { AvatarImage } from "@/components/atoms/avatar-image"
import { Badge } from "@/components/atoms/badge"
import { Card } from "@/components/atoms/card"
import { Typography } from "@/components/atoms/typography"
import type { GoalEntry } from "@/types/voting"
import { cn } from "@/lib/utils"

interface GoalCardProps {
  goal: GoalEntry
  onSwipeLeft: () => void
  onSwipeRight: () => void
  isTop: boolean
  index: number
}

const SWIPE_THRESHOLD = 100

/**
 * Individual swipeable goal card.
 * Internal component used by GoalCardStack.
 */
function GoalCard({
  goal,
  onSwipeLeft,
  onSwipeRight,
  isTop,
  index,
}: GoalCardProps) {
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-200, 0, 200], [-15, 0, 15])
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0.5, 1, 1, 1, 0.5])

  // Visual feedback for swipe direction
  const voteOpacity = useTransform(x, [0, 100], [0, 1])
  const skipOpacity = useTransform(x, [-100, 0], [1, 0])

  const handleDragEnd = React.useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (info.offset.x > SWIPE_THRESHOLD) {
        onSwipeRight()
      } else if (info.offset.x < -SWIPE_THRESHOLD) {
        onSwipeLeft()
      }
    },
    [onSwipeLeft, onSwipeRight]
  )

  // Calculate stack offset
  const stackOffset = isTop ? 0 : index * 4
  const stackScale = isTop ? 1 : 1 - index * 0.05

  return (
    <motion.div
      className={cn(
        "absolute inset-0 cursor-grab active:cursor-grabbing",
        !isTop && "pointer-events-none"
      )}
      style={{
        x: isTop ? x : 0,
        rotate: isTop ? rotate : 0,
        opacity: isTop ? opacity : 1,
        y: stackOffset,
        scale: stackScale,
        zIndex: 10 - index,
      }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragEnd={handleDragEnd}
      initial={{ scale: 0.95, opacity: 0, y: 20 }}
      animate={{
        scale: stackScale,
        opacity: 1,
        y: stackOffset,
      }}
      exit={{
        x: 300,
        opacity: 0,
        transition: { duration: 0.3 },
      }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      <Card className="h-full border-border bg-gradient-to-br from-card to-muted">
        <div className="flex h-full flex-col items-center justify-center p-6 text-center">
          {/* Swipe indicators (only visible on top card) */}
          {isTop && (
            <>
              <motion.div
                className="absolute left-4 top-4 rounded-full bg-destructive/20 px-3 py-1"
                style={{ opacity: skipOpacity }}
              >
                <Typography variant="micro" className="text-destructive font-medium">
                  SKIP
                </Typography>
              </motion.div>
              <motion.div
                className="absolute right-4 top-4 rounded-full bg-primary/20 px-3 py-1"
                style={{ opacity: voteOpacity }}
              >
                <Typography variant="micro" className="text-primary font-medium">
                  VOTE
                </Typography>
              </motion.div>
            </>
          )}

          {/* Player avatar */}
          <div className="mb-4">
            <AvatarImage
              src={goal.playerAvatarUrl}
              name={goal.playerName}
              size="xl"
            />
          </div>

          {/* Player name */}
          <Typography variant="h3" className="mb-4">
            {goal.playerName}
          </Typography>

          {/* Goal description (quote style) */}
          <div className="relative mb-4 max-w-xs">
            <Typography
              variant="body"
              className="italic text-muted-foreground before:content-['\201C'] after:content-['\201D']"
            >
              {goal.description}
            </Typography>
          </div>

          {/* Goal badges */}
          <div className="flex gap-2">
            {goal.goalType && (
              <Badge variant="secondary">{goal.goalType}</Badge>
            )}
            {goal.foot && (
              <Badge variant="outline">
                {goal.foot === "left" ? "Left Foot" : "Right Foot"}
              </Badge>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

export { GoalCard }
export type { GoalCardProps }
