"use client"

import * as React from "react"
import { AlertTriangle } from "lucide-react"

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
        "flex items-start gap-2 rounded-lg border border-rose-700/40 bg-rose-700/10 px-3 py-2 text-rose-700",
        className
      )}
      {...props}
    >
      <Icon icon={AlertTriangle} size="sm" />
      <Typography as="span" variant="micro" className="text-rose-700">
        {message}
      </Typography>
    </div>
  )
}

export { ErrorMessage }
