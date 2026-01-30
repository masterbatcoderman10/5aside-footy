"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Pill } from "@/components/atoms/pill"

interface Venue {
  id: string
  name: string
  location: string | null
  isActive: boolean
}

interface VenuePillGroupProps {
  venues: Venue[]
  selectedVenueId: string | null
  onVenueSelect: (venueId: string) => void
  isLoading?: boolean
  className?: string
}

export function VenuePillGroup({
  venues,
  selectedVenueId,
  onVenueSelect,
  isLoading = false,
  className,
}: VenuePillGroupProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [showLeftFade, setShowLeftFade] = React.useState(false)
  const [showRightFade, setShowRightFade] = React.useState(false)

  const checkOverflow = React.useCallback(() => {
    const container = containerRef.current
    if (!container) return

    const hasOverflowLeft = container.scrollLeft > 0
    const hasOverflowRight =
      container.scrollLeft < container.scrollWidth - container.clientWidth

    setShowLeftFade(hasOverflowLeft)
    setShowRightFade(hasOverflowRight)
  }, [])

  React.useEffect(() => {
    checkOverflow()
    window.addEventListener("resize", checkOverflow)
    return () => window.removeEventListener("resize", checkOverflow)
  }, [checkOverflow, venues])

  const handleScroll = () => {
    checkOverflow()
  }

  if (isLoading) {
    return (
      <div className={cn("relative", className)}>
        <div className="flex flex-row gap-2 overflow-x-auto py-2 scrollbar-hide">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-7 w-24 animate-pulse rounded-full bg-muted"
            />
          ))}
        </div>
      </div>
    )
  }

  if (venues.length === 0) {
    return (
      <div className={cn("py-2", className)}>
        <p className="text-sm italic text-muted-foreground">
          No active venues available
        </p>
      </div>
    )
  }

  return (
    <div className={cn("relative", className)}>
      {/* Left fade indicator */}
      {showLeftFade && (
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-8 bg-gradient-to-r from-background to-transparent" />
      )}

      {/* Right fade indicator */}
      {showRightFade && (
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-8 bg-gradient-to-l from-background to-transparent" />
      )}

      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="flex flex-row gap-2 overflow-x-auto py-2 scrollbar-hide"
      >
        {venues.map((venue) => (
          <Pill
            key={venue.id}
            label={venue.name}
            selected={selectedVenueId === venue.id}
            onSelectionChange={() => onVenueSelect(venue.id)}
          />
        ))}
      </div>
    </div>
  )
}
