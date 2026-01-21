"use client"

import * as React from "react"
import { Goal, HandHelping, Check, Pencil, Plus } from "lucide-react"

import { AvatarImage } from "@/components/atoms/avatar-image"
import { Button } from "@/components/atoms/button"
import { Typography } from "@/components/atoms/typography"
import { PositionPill } from "@/components/molecules/position-pill"
import { StatDisplay } from "@/components/molecules/stat-display"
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
        <AvatarImage src={avatarSrc} name={playerName} size="sm" />
        <div className="flex flex-col min-w-0 flex-1">
          <Typography variant="body" className="font-medium truncate">
            {playerName}
          </Typography>
          {hasSubmitted ? (
            <div className="flex items-center gap-3 mt-1">
              <StatDisplay icon={Goal} value={goals} size="sm" />
              <StatDisplay icon={HandHelping} value={assists} size="sm" />
              {positions.length > 0 && (
                <div className="hidden sm:flex items-center gap-1 flex-wrap">
                  {positions.slice(0, 2).map((pos) => (
                    <PositionPill key={pos} position={pos} />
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
                <Check className="h-4 w-4" />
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
                <Pencil className="h-4 w-4" />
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
              <Plus className="h-4 w-4" />
              <span className="sr-only sm:not-sr-only sm:ml-1">Add Stats</span>
            </Button>
          )
        )}
      </div>
    </div>
  )
}

export { PlayerStatRow }
