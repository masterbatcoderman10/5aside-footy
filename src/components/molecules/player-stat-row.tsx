"use client"

import * as React from "react"
import { Check, Goal, HandHelping, Pencil, Plus } from "@/components/atoms/icons"

import { AvatarImage } from "@/components/atoms/avatar-image"
import { Button } from "@/components/atoms/button"
import { Badge } from "@/components/atoms/badge"
import { Icon } from "@/components/atoms/icon"
import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"

interface PlayerStatRowProps extends React.HTMLAttributes<HTMLDivElement> {
  playerName: string
  avatarSrc?: string | null
  goals?: number
  assists?: number
  positions?: string[]
  hasSubmitted?: boolean
  isApproved?: boolean
  onApprove?: () => void
  onEdit?: () => void
  onAddStats?: () => void
  team?: "home" | "away" | null
}

function PlayerStatRow({
  playerName,
  avatarSrc,
  goals = 0,
  assists = 0,
  positions = [],
  hasSubmitted = true,
  isApproved = false,
  onApprove,
  onEdit,
  onAddStats,
  team,
  className,
  ...props
}: PlayerStatRowProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 rounded-lg p-3 transition-colors",
        hasSubmitted ? "bg-card" : "bg-background border-2 border-dashed border-muted",
        isApproved && "ring-2 ring-primary/20",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <AvatarImage src={avatarSrc ?? undefined} name={playerName} size="sm" />
        <div className="flex flex-col min-w-0 flex-1">
          <Typography variant="body" className="font-medium truncate">
            {playerName}
          </Typography>
          {team && (
            <Badge 
              variant="outline" 
              size="sm" 
              className={cn(
                "ml-2 shrink-0 border-0", 
                team === "home" ? "bg-teal-100 text-teal-700" : "bg-bronze-100 text-bronze-700"
              )}
            >
              {team === "home" ? "H" : "A"}
            </Badge>
          )}
          {hasSubmitted ? (
            <div className="flex items-center gap-3 mt-1">
              <div className="flex items-center gap-1.5">
                <Icon icon={Goal} size="xs" className="text-primary" />
                <Typography variant="micro" className="font-semibold tabular-nums">
                  {goals}
                </Typography>
              </div>
              <div className="flex items-center gap-1.5">
                <Icon icon={HandHelping} size="xs" className="text-primary" />
                <Typography variant="micro" className="font-semibold tabular-nums">
                  {assists}
                </Typography>
              </div>
              {positions.length > 0 && (
                <div className="hidden sm:flex items-center gap-1 flex-wrap">
                  {positions.slice(0, 2).map((pos) => (
                    <Badge key={pos} variant="outline" size="sm">
                      {pos}
                    </Badge>
                  ))}
                  {positions.length > 2 && (
                    <Typography variant="micro" className="text-muted-foreground">
                      +{positions.length - 2}
                    </Typography>
                  )}
                </div>
              )}
            </div>
          ) : (
            <Typography variant="caption" className="text-muted-foreground italic">
              No stats submitted
            </Typography>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {hasSubmitted ? (
          <>
            {onApprove && (
              <Button
                variant={isApproved ? "secondary" : "default"}
                size="sm"
                onClick={onApprove}
                disabled={isApproved}
                aria-label={isApproved ? "Approved" : "Approve stats"}
              >
                <Icon icon={Check} size="sm" />
                <span className="sr-only sm:not-sr-only sm:ml-1">
                  {isApproved ? "Approved" : "Approve"}
                </span>
              </Button>
            )}
            {onEdit && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onEdit}
                aria-label="Edit stats"
              >
                <Icon icon={Pencil} size="sm" />
              </Button>
            )}
          </>
        ) : (
          onAddStats && (
            <Button
              variant="default"
              size="sm"
              onClick={onAddStats}
              aria-label="Add stats for player"
            >
              <Icon icon={Plus} size="sm" />
              <span className="sr-only sm:not-sr-only sm:ml-1">Add Stats</span>
            </Button>
          )
        )}
      </div>
    </div>
  )
}

export { PlayerStatRow }
