"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface PillProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onToggle"> {
  label: string
  selected?: boolean
  onSelectionChange?: (selected: boolean) => void
}

export function Pill({
  label,
  selected = false,
  onSelectionChange,
  className,
  onClick,
  ...props
}: PillProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onSelectionChange?.(!selected)
    onClick?.(e)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={selected}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-3 py-1 text-sm font-medium transition-all duration-200 ease-in-out ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        // Base styles for unselected state
        "bg-muted/60 text-muted-foreground hover:bg-muted/80",
        // Selected state styles
        selected && "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm scale-105",
        className
      )}
      {...props}
    >
      {label}
    </button>
  )
}
