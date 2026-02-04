"use client"

import * as React from "react"
import { getZoneBounds } from "@/lib/pitch-utils"
import { cn } from "@/lib/utils"

interface HeatmapZoneProps {
  /** Position string (e.g., "Left Mid") */
  position: string
  className?: string
}

/**
 * Transparent pulsing overlay for secondary positions in Focus Mode.
 * Shared by pitch view and mini pitch components.
 */
function HeatmapZone({ position, className }: HeatmapZoneProps) {
  const bounds = getZoneBounds(position)

  return (
    <div
      className={cn(
        "absolute rounded-xl bg-primary/20 animate-pulse pointer-events-none",
        className
      )}
      style={{
        left: `${bounds.x}%`,
        top: `${bounds.y}%`,
        width: `${bounds.width}%`,
        height: `${bounds.height}%`,
        transform: "translate(-50%, -50%)",
      }}
      aria-hidden="true"
    />
  )
}

export { HeatmapZone }
export type { HeatmapZoneProps }
