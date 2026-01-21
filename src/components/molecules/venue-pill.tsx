import * as React from "react"

import { cn } from "@/lib/utils"

interface VenuePillProps {
  label: string
  selected?: boolean
  onSelect?: (selected: boolean) => void
  className?: string
}

export function VenuePill({
  label,
  selected = false,
  onSelect,
  className,
}: VenuePillProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect?.(!selected)}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
        "ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        selected
          ? "bg-primary text-primary-foreground hover:bg-primary/90"
          : "bg-muted text-muted-foreground hover:bg-muted/80",
        className
      )}
    >
      {label}
    </button>
  )
}
