import * as React from "react"
import { Input as ShadcnInput } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface InputProps extends Omit<React.ComponentProps<typeof ShadcnInput>, "size"> {
  error?: boolean
  hasError?: boolean
  size?: "sm" | "md" | "lg"
}

export function Input(props: InputProps) {
  const {
    className,
    error,
    hasError,
    size = "md",
    ...restProps
  } = props
  const sizeClasses = {
    sm: "h-8 text-xs",
    md: "h-10 text-sm",
    lg: "h-12 text-base"
  }
  const resolvedError = error ?? hasError ?? false

  return (
    <ShadcnInput
      className={cn(
        sizeClasses[size],
        resolvedError && "border-destructive focus-visible:ring-destructive/20",
        className
      )}
      aria-invalid={resolvedError}
      {...restProps}
    />
  )
}
