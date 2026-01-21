import * as React from "react"

import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"

const buildTimeOptions = (intervalMinutes: number) => {
  const options: { value: string; label: string }[] = []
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

const timeOptions = buildTimeOptions(15)

interface TimeSelectorProps {
  label?: string
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  className?: string
}

export function TimeSelector({
  label = "Time",
  value,
  defaultValue,
  onChange,
  className,
}: TimeSelectorProps) {
  const inputId = React.useId()
  const selectValue =
    value ?? defaultValue ?? timeOptions[0]?.value ?? "00:00"

  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <Typography as="label" variant="caption" htmlFor={inputId}>
          {label}
        </Typography>
      )}
      <div className="relative">
        <select
          id={inputId}
          value={selectValue}
          onChange={(event) => onChange?.(event.target.value)}
          className={cn(
            "h-11 w-full appearance-none rounded-xl border border-input bg-transparent px-3 pr-10 text-sm text-foreground",
            "placeholder:text-muted-foreground transition-colors focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            "disabled:cursor-not-allowed disabled:opacity-50"
          )}
        >
          {timeOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
          ▾
        </span>
      </div>
    </div>
  )
}
