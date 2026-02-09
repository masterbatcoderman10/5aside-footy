"use client"

import { cn } from "@/lib/utils"

interface GoalpostSvgProps {
  width?: number | string
  height?: number | string
  className?: string
}

/**
 * SVG goalpost with 3D perspective and diamond net pattern.
 * Matches the teal theme of the application.
 */
export function GoalpostSvg({
  width = 200,
  height = 120,
  className,
}: GoalpostSvgProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("text-primary", className)}
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Diamond net pattern definition */}
      <defs>
        <pattern
          id="netPattern"
          patternUnits="userSpaceOnUse"
          width="12"
          height="12"
          patternTransform="rotate(45)"
        >
          <line
            x1="0"
            y1="0"
            x2="12"
            y2="0"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.3"
          />
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="12"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.3"
          />
        </pattern>

        {/* Gradient for 3D depth effect on posts */}
        <linearGradient id="postGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.9" />
          <stop offset="50%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.7" />
        </linearGradient>

        {/* Side panel gradient for 3D depth */}
        <linearGradient id="sidePanelGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.15" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* Back net - main area with diamond pattern */}
      <path
        d="M30 20 L170 20 L180 115 L20 115 Z"
        fill="url(#netPattern)"
        className="text-primary"
      />

      {/* Left side depth panel */}
      <path
        d="M20 115 L30 20 L15 25 L5 115 Z"
        fill="url(#sidePanelGradient)"
        className="text-primary"
      />

      {/* Right side depth panel */}
      <path
        d="M180 115 L170 20 L185 25 L195 115 Z"
        fill="url(#sidePanelGradient)"
        className="text-primary"
      />

      {/* Top depth panel */}
      <path
        d="M30 20 L170 20 L185 25 L15 25 Z"
        fill="url(#sidePanelGradient)"
        className="text-primary"
      />

      {/* Left side net panel */}
      <path
        d="M5 115 L15 25 L30 20 L20 115 Z"
        fill="url(#netPattern)"
        className="text-primary"
        opacity="0.6"
      />

      {/* Right side net panel */}
      <path
        d="M195 115 L185 25 L170 20 L180 115 Z"
        fill="url(#netPattern)"
        className="text-primary"
        opacity="0.6"
      />

      {/* Crossbar - top horizontal bar */}
      <rect
        x="15"
        y="15"
        width="170"
        height="10"
        rx="3"
        fill="url(#postGradient)"
        className="text-primary"
      />

      {/* Left post - vertical bar with perspective taper */}
      <path
        d="M15 15 L30 15 L25 115 L10 115 Z"
        fill="url(#postGradient)"
        className="text-primary"
      />

      {/* Right post - vertical bar with perspective taper */}
      <path
        d="M170 15 L185 15 L190 115 L175 115 Z"
        fill="url(#postGradient)"
        className="text-primary"
      />

      {/* Corner caps for polish */}
      <circle cx="22" cy="18" r="4" fill="currentColor" opacity="0.9" />
      <circle cx="178" cy="18" r="4" fill="currentColor" opacity="0.9" />

      {/* Ground line */}
      <line
        x1="5"
        y1="115"
        x2="195"
        y2="115"
        stroke="currentColor"
        strokeWidth="2"
        strokeOpacity="0.4"
      />
    </svg>
  )
}

export type { GoalpostSvgProps }
