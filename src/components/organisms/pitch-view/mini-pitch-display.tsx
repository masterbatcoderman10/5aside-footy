"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { PitchBackground } from "./pitch-background"
import { HeatmapZone } from "./heatmap-zone"
import { PITCH_OVERLAY_INSET_PCT } from "@/lib/pitch-utils"

interface MiniPitchDisplayProps {
  /** Array of position strings to highlight (e.g., ["Left Forward", "Center Mid"]) */
  highlightedPositions: string[]
  className?: string
}

/**
 * Small read-only pitch display with highlighted zones.
 * Used in StatsSummaryCard to show selected positions.
 *
 * Part of the pitch-view organism ecosystem, sharing internal
 * components with PitchView.
 */
function MiniPitchDisplay({ highlightedPositions, className }: MiniPitchDisplayProps) {
  return (
    <div
      className={cn(
        "relative w-[150px] aspect-[2/3] bg-gradient-to-b from-primary/5 to-primary/10 rounded-xl overflow-hidden pointer-events-none select-none",
        className
      )}
      aria-label={`Pitch showing positions: ${highlightedPositions.join(", ") || "none selected"}`}
    >
      {/* Subtle grass texture overlay */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 8px,
            rgba(20, 184, 166, 0.03) 8px,
            rgba(20, 184, 166, 0.03) 16px
          )`,
        }}
        aria-hidden="true"
      />

      {/* Pitch markings */}
      <PitchBackground className="text-primary/40" />

      <div
        className="absolute"
        style={{
          left: `${PITCH_OVERLAY_INSET_PCT.x}%`,
          right: `${PITCH_OVERLAY_INSET_PCT.x}%`,
          top: `${PITCH_OVERLAY_INSET_PCT.y}%`,
          bottom: `${PITCH_OVERLAY_INSET_PCT.y}%`,
        }}
        aria-hidden="true"
      >
        <div className="relative h-full w-full">
          {/* Highlighted zones */}
          {highlightedPositions.map((position) => (
            <HeatmapZone
              key={position}
              position={position}
              className="bg-primary/40 animate-none"
            />
          ))}
        </div>
      </div>

      {/* Corner accent markers */}
      <div className="absolute top-1 left-1 w-2 h-2 border-l-2 border-t-2 border-primary/30 rounded-tl" aria-hidden="true" />
      <div className="absolute top-1 right-1 w-2 h-2 border-r-2 border-t-2 border-primary/30 rounded-tr" aria-hidden="true" />
      <div className="absolute bottom-1 left-1 w-2 h-2 border-l-2 border-b-2 border-primary/30 rounded-bl" aria-hidden="true" />
      <div className="absolute bottom-1 right-1 w-2 h-2 border-r-2 border-b-2 border-primary/30 rounded-br" aria-hidden="true" />
    </div>
  )
}

export { MiniPitchDisplay }
export type { MiniPitchDisplayProps }
