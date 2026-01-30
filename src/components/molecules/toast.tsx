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
        success: "bg-foreground text-background",
        error: "bg-destructive text-background",
        info: "bg-muted-foreground text-background",
        warning: "bg-warning text-background",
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

import { LucideIcon } from "lucide-react"
import { Icon } from "@/components/atoms/icon"

interface ToastProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof toastVariants> {
  title?: string
  message: string
  icon?: LucideIcon
  autoDismiss?: boolean
  duration?: number
  onDismiss?: () => void
  ariaLive?: "polite" | "assertive" | "off"
}

function Toast({
  title,
  message,
  icon: IconComponent,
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
      {IconComponent && <Icon icon={IconComponent} size="sm" className="mt-0.5" />}
      <div className="flex flex-col gap-0.5">
        {title && (
          <Typography
            as="span"
            variant="caption"
            className="font-semibold text-background"
          >
            {title}
          </Typography>
        )}
        <Typography as="span" variant="micro" className="text-background">
          {message}
        </Typography>
      </div>
    </div>
  )
}

export { Toast, toastVariants }
export type { ToastProps }
