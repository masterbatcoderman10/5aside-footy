"use client"

import * as React from "react"
import { PitchView } from "@/components/organisms/pitch-view"
import { Typography } from "@/components/atoms/typography"
import { Badge } from "@/components/atoms/badge"
import { cn } from "@/lib/utils"

interface PositionsStepProps {
  selectedPositions: string[]
  onTogglePosition: (position: string) => void
  className?: string
}

/**
 * PositionsStep for the Stats Logging wizard (Screen 1).
 *
 * Allows players to select the zones/positions they played during a match.
 * Uses PitchView in zone-selection mode for an interactive pitch display.
 */
function PositionsStep({
  selectedPositions,
  onTogglePosition,
  className,
}: PositionsStepProps) {
  return (
    <div className={cn("flex flex-1 flex-col gap-4 min-h-0", className)}>
      {/* Header */}
      <Typography variant="h3" className="text-center flex-shrink-0">
        Tap the zones you played
      </Typography>

      {/* Pitch container - fills available space, centers pitch */}
      <div className="flex-1 min-h-0 flex items-center justify-center overflow-hidden">
        <PitchView
          mode="zone-selection"
          selectedZones={selectedPositions}
          onZoneToggle={onTogglePosition}
          className="w-full max-w-md"
        />
      </div>

      {/* Selected Positions Chips */}
      {selectedPositions.length > 0 && (
        <div className="flex-shrink-0 flex flex-wrap items-center gap-2">
          <Typography variant="caption" className="mr-1">
            Selected:
          </Typography>
          {selectedPositions.map((position) => (
            <Badge key={position} variant="secondary" size="md">
              {position}
            </Badge>
          ))}
        </div>
      )}
    </div>
  )
}

export { PositionsStep }
export type { PositionsStepProps }
