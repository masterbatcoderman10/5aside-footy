"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { Button, type ButtonProps } from "@/components/atoms/button"
import { Icon } from "@/components/atoms/icon"
import { cn } from "@/lib/utils"

interface InlineConfirmationProps extends Omit<ButtonProps, "children" | "onClick"> {
  label: string
  successLabel?: string
  duration?: number
  onConfirm?: (event: React.MouseEvent<HTMLButtonElement>) => Promise<void> | void
  onComplete?: () => void
}

function InlineConfirmation({
  label,
  successLabel = "Done",
  duration = 1500,
  onConfirm,
  onComplete,
  className,
  disabled,
  ...props
}: InlineConfirmationProps) {
  const [confirmed, setConfirmed] = React.useState(false)
  const [pending, setPending] = React.useState(false)

  React.useEffect(() => {
    if (!confirmed) return
    const timeout = window.setTimeout(() => {
      setConfirmed(false)
      onComplete?.()
    }, duration)
    return () => window.clearTimeout(timeout)
  }, [confirmed, duration, onComplete])

  const handleClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || pending || confirmed) return
    setPending(true)
    try {
      await onConfirm?.(event)
      setConfirmed(true)
    } finally {
      setPending(false)
    }
  }

  return (
    <Button
      data-confirmed={confirmed ? "true" : "false"}
      className={cn(
        "relative overflow-hidden transition-colors",
        "data-[confirmed=true]:bg-teal-400 data-[confirmed=true]:text-teal-900",
        className
      )}
      onClick={handleClick}
      disabled={disabled || pending || confirmed}
      {...props}
    >
      <span className="sr-only">{confirmed ? successLabel : label}</span>
      <span aria-hidden className={cn("transition-opacity duration-200", confirmed ? "opacity-0" : "opacity-100")}>
        {label}
      </span>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 flex items-center justify-center transition-opacity duration-200",
          confirmed ? "opacity-100" : "opacity-0"
        )}
      >
        <Icon icon={Check} size="md" />
      </span>
    </Button>
  )
}

export { InlineConfirmation }
