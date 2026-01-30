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

  // Generate tick positions
  const tickCount = Math.floor((max - min) / step) + 1
  const ticks = Array.from({ length: tickCount }, (_, i) => min + i * step)

  return (
    <div className={cn("w-full space-y-3", className)}>
      {(label || showValueLabel) && (
        <div className="flex items-center justify-between">
          {label && (
            <Typography as="label" variant="label" htmlFor={inputId}>
              {label}
            </Typography>
          )}
          {showValueLabel && (
            <Typography variant="caption" className="text-primary font-semibold">
              {value}
            </Typography>
          )}
        </div>
      )}
      
      {/* Slider Track Container */}
      <div className="relative h-8 flex items-center px-3">
        <input
          id={inputId}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleInputChange}
          aria-label={label ? undefined : "Slider"}
          className="w-full absolute inset-0 z-20 opacity-0 cursor-pointer"
        />
        
        {/* Custom Track */}
        <div className="w-full h-3 bg-muted rounded-full overflow-hidden relative z-10 shadow-inner">
          {/* Gradient filled portion */}
          <div
            className="h-full bg-gradient-to-r from-primary/80 to-primary transition-all duration-150 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
        
        {/* Custom Thumb */}
        <div
          className="absolute h-6 w-6 bg-background border-3 border-primary rounded-full shadow-lg z-10 pointer-events-none transition-all duration-150 ease-out hover:scale-110"
          style={{
            left: `calc(${percentage}% - 12px + 12px - ${percentage * 0.24}px)`, // Account for padding and thumb size
          }}
        />
      </div>
      
      {/* Tick Marks */}
      <div className="flex justify-between px-3">
        {ticks.map((tick) => (
          <div key={tick} className="flex flex-col items-center">
            <div 
              className={cn(
                "w-1 h-1 rounded-full transition-colors",
                tick <= value ? "bg-primary" : "bg-muted-foreground/40"
              )} 
            />
            <Typography 
              variant="micro" 
              className={cn(
                "mt-1 transition-colors",
                tick === value ? "text-primary font-semibold" : "text-muted-foreground"
              )}
            >
              {tick}
            </Typography>
          </div>
        ))}
      </div>
    </div>
  )
}
