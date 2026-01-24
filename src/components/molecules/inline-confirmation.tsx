"use client"

import * as React from "react"
import { Check } from "@/components/atoms/icons"

import { Button, type ButtonProps } from "@/components/atoms/button"
import { Icon } from "@/components/atoms/icon"
import { Typography } from "@/components/atoms/typography"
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
  variant,
  ...props
}: InlineConfirmationProps) {
  const [confirmed, setConfirmed] = React.useState(false)
  const [pending, setPending] = React.useState(false)
  const resolvedVariant = variant ?? "secondary"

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
        "data-[confirmed=true]:bg-foreground data-[confirmed=true]:text-background",
        className
      )}
      onClick={handleClick}
      disabled={disabled || pending || confirmed}
      isLoading={pending}
      variant={resolvedVariant}
      {...props}
    >
      <Typography as="span" variant="micro" className="sr-only text-current">
        {confirmed ? successLabel : label}
      </Typography>
      <Typography 
        as="span" 
        variant="caption" 
        aria-hidden 
        className={cn(
          "transition-opacity duration-200 text-current",
          confirmed ? "opacity-0" : "opacity-100"
        )}
      >
        {label}
      </Typography>
      <Typography
        as="span"
        aria-hidden
        className={cn(
          "absolute inset-0 flex items-center justify-center transition-opacity duration-200",
          confirmed ? "opacity-100" : "opacity-0"
        )}
      >
        <Icon icon={Check} size="md" className="text-current" />
      </Typography>
    </Button>
  )
}

export { InlineConfirmation }
