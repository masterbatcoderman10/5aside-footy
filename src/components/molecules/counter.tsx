"use client"

import * as React from "react"
import { Minus, Plus } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/atoms/button"
import { Icon } from "@/components/atoms/icon"
import { Typography } from "@/components/atoms/typography"

interface CounterProps {
  /** Minimum allowed value */
  min?: number
  /** Maximum allowed value */
  max?: number
  /** Step increment/decrement amount */
  step?: number
  /** Controlled value */
  value?: number
  /** Default value for uncontrolled mode */
  defaultValue?: number
  /** Callback when value changes */
  onChange?: (value: number) => void
  /** Additional class names */
  className?: string
  /** Optional label above the counter */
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
      {label && (
        <Typography variant="caption" className="text-muted-foreground">
          {label}
        </Typography>
      )}
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={decrement}
          disabled={value <= min}
          aria-label="Decrease value"
          className="h-8 w-8 rounded-full active:scale-95"
        >
          <Icon icon={Minus} size="sm" />
        </Button>

        <Typography
          variant="body"
          as="div"
          className="min-w-[2rem] text-center font-mono text-lg font-semibold tabular-nums"
        >
          {value}
        </Typography>

        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={increment}
          disabled={value >= max}
          aria-label="Increase value"
          className="h-8 w-8 rounded-full active:scale-95"
        >
          <Icon icon={Plus} size="sm" />
        </Button>
      </div>
    </div>
  )
}
