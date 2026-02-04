"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { AvatarImage } from "@/components/atoms/avatar-image"
import { Badge } from "@/components/atoms/badge"
import { Card, CardContent } from "@/components/atoms/card"
import { Typography } from "@/components/atoms/typography"
import { MiniPitchDisplay } from "@/components/molecules/mini-pitch-display"
import { cn } from "@/lib/utils"

interface StatsSummaryCardProps {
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
  className?: string
}

/**
 * Summary card displaying player stats for review before submission.
 * Shows avatar, mini pitch with positions, goals/assists, and best goal snippet.
 */
function StatsSummaryCard({
  playerName,
  playerAvatarUrl,
  positions,
  goals,
  assists,
  bestGoalDescription,
  className,
}: StatsSummaryCardProps) {
  // Truncate best goal description for display
  const truncatedDescription = React.useMemo(() => {
    if (!bestGoalDescription) return null
    if (bestGoalDescription.length <= 80) return bestGoalDescription
    return `${bestGoalDescription.slice(0, 77)}...`
  }, [bestGoalDescription])

  return (
    <Card
      className={cn(
        "overflow-hidden border-2 border-border bg-gradient-to-br from-card via-card to-muted/50",
        className
      )}
    >
      <CardContent className="p-0">
        {/* Header: Avatar + Name */}
        <motion.div
          className="flex items-center gap-3 px-5 py-4 border-b border-border/50 bg-muted/30"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <AvatarImage
            src={playerAvatarUrl}
            name={playerName}
            size="lg"
          />
          <div className="flex-1 min-w-0">
            <Typography variant="h3" className="truncate">
              {playerName}
            </Typography>
            <Typography variant="micro" className="text-muted-foreground">
              Stats Summary
            </Typography>
          </div>
        </motion.div>

        {/* Main: Pitch + Stats */}
        <motion.div
          className="flex items-center gap-5 px-5 py-5"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          {/* Mini Pitch */}
          <MiniPitchDisplay
            highlightedPositions={positions}
            className="flex-shrink-0"
          />

          {/* Stats Display */}
          <div className="flex-1 grid gap-4">
            {/* Goals */}
            <motion.div
              className="grid items-center gap-3 w-full"
              style={{ gridTemplateColumns: "auto 1fr" }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Typography
                  variant="display"
                  className="text-primary font-bold"
                >
                  {goals}
                </Typography>
              </div>
              <div className="text-left">
                <Typography variant="h4" className="text-foreground">
                  Goal{goals !== 1 ? "s" : ""}
                </Typography>
                <Typography variant="micro">
                  scored
                </Typography>
              </div>
            </motion.div>

            {/* Assists */}
            <motion.div
              className="grid items-center gap-3 w-full"
              style={{ gridTemplateColumns: "auto 1fr" }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                <Typography
                  variant="display"
                  className="text-accent font-bold"
                >
                  {assists}
                </Typography>
              </div>
              <div className="text-left">
                <Typography variant="h4" className="text-foreground">
                  Assist{assists !== 1 ? "s" : ""}
                </Typography>
                <Typography variant="micro">
                  provided
                </Typography>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Footer: Best Goal (if applicable) */}
        {truncatedDescription && (
          <motion.div
            className="px-5 py-4 border-t border-border/50 bg-muted/20"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
          >
            <div className="flex items-start gap-2">
              <Badge variant="secondary" size="sm" className="flex-shrink-0 mt-0.5">
                Best Goal
              </Badge>
              <Typography
                variant="caption"
                className="text-muted-foreground italic leading-relaxed"
              >
                &ldquo;{truncatedDescription}&rdquo;
              </Typography>
            </div>
          </motion.div>
        )}

        {/* Position pills */}
        {positions.length > 0 && (
          <motion.div
            className="px-5 pb-4 flex flex-wrap gap-1.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.5 }}
          >
            {positions.map((position, index) => (
              <motion.div
                key={position}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, delay: 0.5 + index * 0.05 }}
              >
                <Badge variant="outline" size="sm">
                  {position}
                </Badge>
              </motion.div>
            ))}
          </motion.div>
        )}
      </CardContent>
    </Card>
  )
}

export { StatsSummaryCard }
export type { StatsSummaryCardProps }
