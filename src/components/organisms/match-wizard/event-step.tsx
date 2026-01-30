"use client"

import * as React from "react"

import { Typography } from "@/components/atoms/typography"
import { TimeSelector } from "@/components/molecules/time-selector"
import { VenuePillGroup } from "@/components/molecules/venue-pill-group"
import { CalendarWidget } from "@/components/organisms/calendar-widget"
import { useVenues } from "@/hooks/use-venues"

function addHoursToTime(time: string, hoursToAdd: number): string {
  const [hoursPart, minutesPart] = time.split(":")
  const hours = Number(hoursPart ?? 0)
  const minutes = Number(minutesPart ?? 0)
  const totalMinutes = (hours * 60 + minutes + hoursToAdd * 60) % (24 * 60)
  const finalHours = Math.floor((totalMinutes + 24 * 60) % (24 * 60) / 60)
  const finalMinutes = totalMinutes % 60
  return `${String(finalHours).padStart(2, "0")}:${String(finalMinutes).padStart(2, "0")}`
}

interface EventStepProps {
  matchDate: Date | null
  matchTime: string | null
  matchEndTime: string | null
  venueId: string | null
  onDateChange: (date: Date | null) => void
  onTimeChange: (time: string) => void
  onEndTimeChange: (time: string) => void
  onVenueChange: (venueId: string) => void
}

export function EventStep({
  matchDate,
  matchTime,
  matchEndTime,
  venueId,
  onDateChange,
  onTimeChange,
  onEndTimeChange,
  onVenueChange,
}: EventStepProps) {
  const { venues, isLoading } = useVenues({ activeOnly: true })

  const handleDateSelect = (date: Date | undefined) => {
    onDateChange(date ?? null)
  }

  const startMaxTime = "22:00"
  const endMinTime = matchTime ? addHoursToTime(matchTime, 1) : undefined

  return (
    <div className="space-y-6">
      {/* When Section: Date & Time */}
      <section>
        <Typography variant="label" className="mb-2 block">
          When
        </Typography>
        <CalendarWidget
          selected={matchDate ?? undefined}
          onSelect={handleDateSelect}
          className="w-full"
        />
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <TimeSelector
            label="Start time"
            value={matchTime ?? undefined}
            onChange={onTimeChange}
            className="w-full"
            intervalMinutes={60}
            maxTime={startMaxTime}
          />
          <TimeSelector
            label="End time"
            value={matchEndTime ?? undefined}
            onChange={onEndTimeChange}
            className="w-full"
            intervalMinutes={60}
            minTime={endMinTime}
            maxTime="23:00"
          />
        </div>
      </section>

      {/* Where Section: Venue */}
      <section className="mt-6">
        <Typography variant="label" className="mb-2 block">
          Where
        </Typography>
        <VenuePillGroup
          venues={venues}
          selectedVenueId={venueId}
          onVenueSelect={onVenueChange}
          isLoading={isLoading}
        />
      </section>
    </div>
  )
}
