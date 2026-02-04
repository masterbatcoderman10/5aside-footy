"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface PitchBackgroundProps {
  className?: string
}

/**
 * SVG rendering of football pitch markings (lines, center circle, goal boxes).
 * Shared by pitch view and mini pitch components.
 */
function PitchBackground({ className }: PitchBackgroundProps) {
  return (
    <svg
      viewBox="0 0 100 150"
      className={cn("absolute inset-0 h-full w-full", className)}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      {/* Pitch outline */}
      <rect
        x="2"
        y="2"
        width="96"
        height="146"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        className="text-border"
        rx="2"
      />

      {/* Center line */}
      <line
        x1="2"
        y1="75"
        x2="98"
        y2="75"
        stroke="currentColor"
        strokeWidth="0.3"
        className="text-border"
      />

      {/* Center circle */}
      <circle
        cx="50"
        cy="75"
        r="12"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.3"
        className="text-border"
      />

      {/* Top goal box (large) */}
      <rect
        x="20"
        y="2"
        width="60"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.3"
        className="text-border"
      />

      {/* Top goal box (small) */}
      <rect
        x="35"
        y="2"
        width="30"
        height="8"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.3"
        className="text-border"
      />

      {/* Bottom goal box (large) */}
      <rect
        x="20"
        y="130"
        width="60"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.3"
        className="text-border"
      />

      {/* Bottom goal box (small) */}
      <rect
        x="35"
        y="140"
        width="30"
        height="8"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.3"
        className="text-border"
      />
    </svg>
  )
}

export { PitchBackground }
export type { PitchBackgroundProps }
