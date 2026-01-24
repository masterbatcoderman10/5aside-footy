"use client"

import * as React from "react"

import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"

interface SliderProps {
  min?: number
  max?: number
  step?: number
  value?: number
  defaultValue?: number
  onChange?: (value: number) => void
  className?: string
  label?: string
  showValueLabel?: boolean
}

export function Slider({
  min = 1,
  max = 5,
  step = 1,
  value: controlledValue,
  defaultValue = 3,
  onChange,
  className,
  label,
  showValueLabel = true,
}: SliderProps) {
  const inputId = React.useId()
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const isControlled = controlledValue !== undefined
  const value = isControlled ? controlledValue : internalValue

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value)
    if (!isControlled) {
      setInternalValue(newValue)
    }
    onChange?.(newValue)
  }

  // Calculate percentage for the gradient background (primary fill)
  const percentage = max > min ? ((value - min) / (max - min)) * 100 : 0

  return (
    <div className={cn("w-full space-y-2", className)}>
      {(label || showValueLabel) && (
        <div className="flex items-center justify-between">
          {label && (
            <Typography as="label" variant="label" htmlFor={inputId}>
              {label}
            </Typography>
          )}
          {showValueLabel && (
            <Typography variant="caption" className="text-primary">
              {value}
            </Typography>
          )}
        </div>
      )}
      <div className="relative h-6 flex items-center">
        <input
          id={inputId}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleInputChange}
          aria-label={label ? undefined : "Slider"}
          className="w-full absolute z-20 opacity-0 cursor-pointer h-full"
        />
        {/* Custom Track */}
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden relative z-10">
          <div
            className="h-full bg-primary transition-all duration-150 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
        {/* Custom Thumb (Visual only, positioned by percentage) */}
        <div
          className="absolute h-5 w-5 bg-background border-2 border-primary rounded-full shadow-md z-10 pointer-events-none transition-all duration-150 ease-out"
          style={{
            left: `calc(${percentage}% - 10px)`, // -10px is half the thumb width
          }}
        />
      </div>
      <div className="flex justify-between px-1">
        <Typography variant="micro">{min}</Typography>
        <Typography variant="micro">{max}</Typography>
      </div>
    </div>
  )
}
