"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Target, Zap, TrendingUp, Crosshair, Star } from "lucide-react"
import { AvatarImage } from "@/components/atoms/avatar-image"
import { Button } from "@/components/atoms/button"
import { Card, CardContent } from "@/components/atoms/card"
import { Typography } from "@/components/atoms/typography"
import { IconRating } from "@/components/molecules/icon-rating"
import type { PlayerToRate, RatingCategory } from "@/types/voting"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface RatingCardProps {
  player: PlayerToRate
  ratings: Record<RatingCategory, number>
  onRatingChange: (category: RatingCategory, value: number) => void
  onSubmit: () => void
  className?: string
}

const CATEGORY_CONFIG: Record<
  RatingCategory,
  { icon: LucideIcon; label: string }
> = {
  passing: { icon: Target, label: "Passing" },
  dribbling: { icon: Zap, label: "Dribbling" },
  impact: { icon: TrendingUp, label: "Impact" },
  shooting: { icon: Crosshair, label: "Shooting" },
  overall: { icon: Star, label: "Overall" },
}

const CATEGORY_ORDER: RatingCategory[] = [
  "passing",
  "dribbling",
  "impact",
  "shooting",
  "overall",
]

/**
 * Individual rating card for a player.
 * Internal component used by RatingCardStack.
 */
function RatingCard({
  player,
  ratings,
  onRatingChange,
  onSubmit,
  className,
}: RatingCardProps) {
  return (
    <motion.div
      className={cn("w-full", className)}
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -300, opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <Card className="overflow-hidden">
        <CardContent className="p-6">
          {/* Player header */}
          <div className="mb-6 flex flex-col items-center text-center">
            <AvatarImage
              src={player.avatarUrl}
              name={player.name}
              size="xl"
            />
            <Typography variant="h3" className="mt-3">
              {player.name}
            </Typography>
          </div>

          {/* Rating categories */}
          <div className="space-y-5">
            {CATEGORY_ORDER.map((category) => {
              const config = CATEGORY_CONFIG[category]
              return (
                <div key={category} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Typography
                      variant="caption"
                      className="font-medium text-foreground"
                    >
                      {config.label}
                    </Typography>
                    <Typography
                      variant="caption"
                      className="text-muted-foreground"
                    >
                      {ratings[category]}/5
                    </Typography>
                  </div>
                  <IconRating
                    value={ratings[category]}
                    onChange={(value) => onRatingChange(category, value)}
                    icon={config.icon}
                    count={5}
                  />
                </div>
              )
            })}
          </div>

          {/* Submit button */}
          <Button className="mt-6 w-full" onClick={onSubmit}>
            Done
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export { RatingCard }
export type { RatingCardProps }
