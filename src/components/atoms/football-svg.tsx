"use client"

import { cn } from "@/lib/utils"

interface FootballSvgProps {
  /** Size variant: sm=24px, md=32px, lg=48px */
  size?: "sm" | "md" | "lg"
  className?: string
}

const sizeMap = {
  sm: 24,
  md: 32,
  lg: 48,
}

/**
 * SVG football/soccer ball with bronze/orange color scheme.
 * Matches the ball.png asset with hexagon and pentagon panels.
 */
export function FootballSvg({ size = "md", className }: FootballSvgProps) {
  const dimension = sizeMap[size]

  return (
    <svg
      width={dimension}
      height={dimension}
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Base circle with subtle gradient */}
      <defs>
        <radialGradient id="ballGradient" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fdecd6" />
          <stop offset="100%" stopColor="#fad5ac" />
        </radialGradient>
        <filter id="ballShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="1" dy="2" stdDeviation="1" floodOpacity="0.2" />
        </filter>
      </defs>

      {/* Main ball circle */}
      <circle
        cx="25"
        cy="25"
        r="23"
        fill="url(#ballGradient)"
        stroke="#933619"
        strokeWidth="1.5"
        filter="url(#ballShadow)"
      />

      {/* Center pentagon - rust color */}
      <path
        d="M25 12 L32 18 L30 27 L20 27 L18 18 Z"
        fill="#b84315"
        stroke="#933619"
        strokeWidth="1"
      />

      {/* Top hexagon - orange */}
      <path
        d="M25 3 L32 7 L32 15 L25 12 L18 15 L18 7 Z"
        fill="#f19141"
        stroke="#933619"
        strokeWidth="1"
      />

      {/* Top-right hexagon - orange */}
      <path
        d="M32 7 L40 10 L44 18 L40 23 L32 18 L32 15 Z"
        fill="#f19141"
        stroke="#933619"
        strokeWidth="1"
      />

      {/* Top-left hexagon - orange */}
      <path
        d="M18 7 L18 15 L10 18 L6 10 L10 5 L18 7 Z"
        fill="#f19141"
        stroke="#933619"
        strokeWidth="1"
      />

      {/* Right pentagon - rust color */}
      <path
        d="M40 23 L44 18 L47 25 L44 32 L38 30 Z"
        fill="#b84315"
        stroke="#933619"
        strokeWidth="1"
      />

      {/* Left pentagon - rust color */}
      <path
        d="M10 23 L6 18 L3 25 L6 32 L12 30 Z"
        fill="#b84315"
        stroke="#933619"
        strokeWidth="1"
      />

      {/* Bottom-right hexagon - orange */}
      <path
        d="M38 30 L44 32 L42 40 L35 43 L30 38 L30 27 L32 18 L40 23 Z"
        fill="#f19141"
        stroke="#933619"
        strokeWidth="1"
      />

      {/* Bottom-left hexagon - orange */}
      <path
        d="M12 30 L6 32 L8 40 L15 43 L20 38 L20 27 L18 18 L10 23 Z"
        fill="#f19141"
        stroke="#933619"
        strokeWidth="1"
      />

      {/* Bottom pentagon - rust color */}
      <path
        d="M20 38 L15 43 L25 47 L35 43 L30 38 L25 35 Z"
        fill="#b84315"
        stroke="#933619"
        strokeWidth="1"
      />

      {/* Center connection lines (seams) */}
      <line x1="25" y1="12" x2="32" y2="18" stroke="#933619" strokeWidth="1" />
      <line x1="25" y1="12" x2="18" y2="18" stroke="#933619" strokeWidth="1" />
      <line x1="30" y1="27" x2="38" y2="30" stroke="#933619" strokeWidth="1" />
      <line x1="20" y1="27" x2="12" y2="30" stroke="#933619" strokeWidth="1" />
      <line x1="30" y1="27" x2="30" y2="38" stroke="#933619" strokeWidth="1" />
      <line x1="20" y1="27" x2="20" y2="38" stroke="#933619" strokeWidth="1" />

      {/* Highlight for 3D effect */}
      <ellipse
        cx="18"
        cy="15"
        rx="4"
        ry="3"
        fill="white"
        opacity="0.3"
      />
    </svg>
  )
}

export type { FootballSvgProps }
