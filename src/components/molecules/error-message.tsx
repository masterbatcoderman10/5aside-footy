"use client"

import * as React from "react"
import { AlertTriangle } from "@/components/atoms/icons"

import { Icon } from "@/components/atoms/icon"
import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"

interface ErrorMessageProps extends React.HTMLAttributes<HTMLDivElement> {
  message: string
}

function ErrorMessage({ message, className, ...props }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className={cn(
        "flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-destructive",
        className
      )}
      {...props}
    >
      <Icon icon={AlertTriangle} size="sm" className="mt-0.5" />
      <Typography as="span" variant="micro" className="text-destructive font-medium">
        {message}
      </Typography>
    </div>
  )
}

export { ErrorMessage }
