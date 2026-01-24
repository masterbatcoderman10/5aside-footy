"use client"

import * as React from "react"

import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"

interface CalendarWidgetProps {
  selected?: Date
  onSelect: (date: Date | undefined) => void
  disabledDates?: Date[]
  highlightedDates?: Date[]
  className?: string
}

export function CalendarWidget({
  selected,
  onSelect,
  disabledDates,
  highlightedDates,
  className,
}: CalendarWidgetProps) {
  const modifiers = React.useMemo(
    () => (highlightedDates?.length ? { highlighted: highlightedDates } : undefined),
    [highlightedDates]
  )

  return (
    <Calendar
      mode="single"
      selected={selected}
      onSelect={onSelect}
      disabled={disabledDates}
      modifiers={modifiers}
      modifiersClassNames={{
        highlighted: "bg-secondary text-secondary-foreground",
      }}
      className={cn("rounded-xl border border-border bg-card", className)}
      classNames={{
        day_selected: "bg-primary text-primary-foreground",
        day_today: "bg-accent text-accent-foreground",
        day: "hover:bg-muted hover:text-foreground",
        button_previous: "text-muted-foreground hover:text-foreground",
        button_next: "text-muted-foreground hover:text-foreground",
      }}
    />
  )
}
