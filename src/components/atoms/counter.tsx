"use client"

import * as React from "react"
import { Minus, Plus } from "lucide-react"
import { cn } from "@/lib/utils"

interface CounterProps {
  min?: number
  max?: number
  step?: number
  value?: number
  defaultValue?: number
  onChange?: (value: number) => void
  className?: string
  label?: string
}

export function Counter({
  min = 0,
  max = 99,
  step = 1,
  value: controlledValue,
  defaultValue = 0,
  onChange,
  className,
  label,
}: CounterProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const isControlled = controlledValue !== undefined
  const value = isControlled ? controlledValue : internalValue

  const updateValue = (newValue: number) => {
    const clampedValue = Math.min(Math.max(newValue, min), max)
    if (!isControlled) {
      setInternalValue(clampedValue)
    }
    onChange?.(clampedValue)
  }

  const increment = () => updateValue(value + step)
  const decrement = () => updateValue(value - step)

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && <span className="text-sm font-medium text-muted-foreground">{label}</span>}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={decrement}
          disabled={value <= min}
          className={cn(
            "h-8 w-8 flex items-center justify-center rounded-full border border-input bg-background text-foreground shadow-sm hover:bg-accent hover:text-accent-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-colors",
            "active:scale-95"
          )}
          aria-label="Decrease value"
        >
          <Minus className="h-4 w-4" />
        </button>
        
        <div className="min-w-[2rem] text-center font-mono text-lg font-semibold tabular-nums">
          {value}
        </div>

        <button
          type="button"
          onClick={increment}
          disabled={value >= max}
          className={cn(
            "h-8 w-8 flex items-center justify-center rounded-full border border-input bg-background text-foreground shadow-sm hover:bg-accent hover:text-accent-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-colors",
            "active:scale-95"
          )}
          aria-label="Increase value"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
