import * as React from "react"

import { Input } from "@/components/atoms/input"
import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"

interface FormFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string
  inputProps?: React.ComponentPropsWithoutRef<typeof Input>
  description?: string
  error?: string
  required?: boolean
}

function FormField({
  label,
  inputProps,
  description,
  error,
  required = false,
  className,
  ...props
}: FormFieldProps) {
  const autoId = React.useId()
  const {
    id: providedId,
    "aria-describedby": providedDescribedBy,
    hasError: providedHasError,
    ...restInputProps
  } = inputProps ?? {}
  const resolvedHasError = Boolean(error) || Boolean(providedHasError)
  const inputId = providedId ?? `field-${autoId}`
  const descriptionId = description ? `${inputId}-description` : undefined
  const errorId = error ? `${inputId}-error` : undefined
  const describedBy = [providedDescribedBy, descriptionId, errorId].filter(Boolean).join(" ")

  return (
    <div className={cn("flex flex-col gap-1.5", className)} {...props}>
      <label htmlFor={inputId} className="flex items-center gap-1">
        <Typography as="span" variant="caption" className="text-foreground">
          {label}
        </Typography>
        {required && (
          <Typography as="span" variant="caption" className="text-rose-700">
            *
          </Typography>
        )}
      </label>
      <Input
        id={inputId}
        aria-describedby={describedBy || undefined}
        hasError={resolvedHasError}
        {...restInputProps}
      />
      {description && (
        <Typography id={descriptionId} variant="micro" className="text-muted-foreground">
          {description}
        </Typography>
      )}
      {error && (
        <Typography id={errorId} variant="micro" className="text-rose-700">
          {error}
        </Typography>
      )}
    </div>
  )
}

export { FormField }
