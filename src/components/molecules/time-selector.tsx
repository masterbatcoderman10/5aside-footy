"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Select, type SelectOption } from "@/components/atoms/select"
import { Typography } from "@/components/atoms/typography"

const buildTimeOptions = (intervalMinutes: number): SelectOption[] => {
  const options: SelectOption[] = []
  for (let minutes = 0; minutes < 24 * 60; minutes += intervalMinutes) {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    const value = `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`
    const labelHours = ((hours + 11) % 12) + 1
    const meridiem = hours >= 12 ? "PM" : "AM"
    const label = `${labelHours}:${String(mins).padStart(2, "0")} ${meridiem}`
    options.push({ value, label })
  }
  return options
}

function timeToMinutes(value: string): number | null {
  const [hoursPart, minutesPart] = value.split(":")
  const hours = Number(hoursPart)
  const minutes = Number(minutesPart)
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return null
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null
  return hours * 60 + minutes
}

interface TimeSelectorProps {
  /** Optional label for the time selector */
  label?: string
  /** Controlled value (24h format: "HH:MM") */
  value?: string
  /** Default value for uncontrolled mode */
  defaultValue?: string
  /** Minute interval between options */
  intervalMinutes?: number
  /** Optional minimum time (inclusive) in "HH:MM" format */
  minTime?: string
  /** Optional maximum time in "HH:MM" format */
  maxTime?: string
  /** Whether max time is inclusive */
  maxTimeInclusive?: boolean
  /** Callback when time changes */
  onChange?: (value: string) => void
  /** Whether the selector is disabled */
  disabled?: boolean
  /** Additional class names */
  className?: string
}

export function TimeSelector({
  label = "Time",
  value,
  defaultValue,
  intervalMinutes = 60,
  minTime,
  maxTime,
  maxTimeInclusive = true,
  onChange,
  disabled,
  className,
}: TimeSelectorProps) {
  const inputId = React.useId()
  const timeOptions = React.useMemo(
    () => {
      const options = buildTimeOptions(intervalMinutes)
      const minMinutes = minTime ? timeToMinutes(minTime) : null
      const maxMinutes = maxTime ? timeToMinutes(maxTime) : null
      return options.filter((option) => {
        const optionMinutes = timeToMinutes(option.value)
        if (optionMinutes === null) return false
        if (minMinutes !== null && optionMinutes < minMinutes) return false
        if (maxMinutes !== null) {
          return maxTimeInclusive ? optionMinutes <= maxMinutes : optionMinutes < maxMinutes
        }
        return true
      })
    },
    [intervalMinutes, minTime, maxTime, maxTimeInclusive]
  )
  const rawValue = value ?? defaultValue ?? timeOptions[0]?.value ?? "00:00"
  const selectValue =
    timeOptions.find((option) => option.value === rawValue)?.value ??
    timeOptions[0]?.value ??
    "00:00"

  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <Typography as="label" variant="caption" htmlFor={inputId}>
          {label}
        </Typography>
      )}
      <Select
        id={inputId}
        options={timeOptions}
        value={selectValue}
        onChange={onChange}
        disabled={disabled}
        placeholder="Select time"
        aria-label={label ? undefined : "Select time"}
        aria-labelledby={label ? inputId : undefined}
      />
    </div>
  )
}
