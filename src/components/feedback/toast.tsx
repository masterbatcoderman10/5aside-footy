"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"

const toastVariants = cva(
  "flex items-start gap-3 rounded-full px-4 py-3 shadow-lg transition-transform transition-opacity duration-200 ease-out",
  {
    variants: {
      variant: {
        success: "bg-teal-900 text-white",
        error: "bg-rose-700 text-white",
        info: "bg-teal-700 text-white",
      },
      state: {
        enter: "translate-y-0 opacity-100",
        exit: "translate-y-2 opacity-0",
      },
    },
    defaultVariants: {
      variant: "success",
      state: "enter",
    },
  }
)

interface ToastProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof toastVariants> {
  title?: string
  message: string
  icon?: React.ReactNode
  autoDismiss?: boolean
  duration?: number
  onDismiss?: () => void
  ariaLive?: "polite" | "assertive" | "off"
}

function Toast({
  title,
  message,
  icon,
  autoDismiss = false,
  duration = 3000,
  onDismiss,
  ariaLive,
  variant = "success",
  state = "enter",
  className,
  ...props
}: ToastProps) {
  React.useEffect(() => {
    if (!autoDismiss || !onDismiss) return
    const timeout = window.setTimeout(onDismiss, duration)
    return () => window.clearTimeout(timeout)
  }, [autoDismiss, duration, onDismiss])

  const resolvedAriaLive = ariaLive ?? (variant === "error" ? "assertive" : "polite")

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!onDismiss) return
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      onDismiss()
    }
  }

  return (
    <div
      role="status"
      aria-live={resolvedAriaLive}
      tabIndex={onDismiss ? 0 : undefined}
      onKeyDown={handleKeyDown}
      onClick={onDismiss}
      className={cn(toastVariants({ variant, state }), className)}
      {...props}
    >
      {icon && <span className="mt-0.5">{icon}</span>}
      <div className="flex flex-col gap-0.5">
        {title && (
          <Typography as="span" variant="caption" className="text-white">
            {title}
          </Typography>
        )}
        <Typography as="span" variant="micro" className="text-white/90">
          {message}
        </Typography>
      </div>
    </div>
  )
}

export { Toast, toastVariants }
