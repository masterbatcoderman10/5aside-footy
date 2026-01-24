"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/atoms/button"
import { Icon } from "@/components/atoms/icon"
import { Typography } from "@/components/atoms/typography"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { X } from "@/components/atoms/icons"

interface ModalLayoutProps {
  isOpen: boolean
  onClose: () => void
  title: string
  description?: string
  children: React.ReactNode
  footer?: React.ReactNode
  className?: string
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "full"
}

const maxWidthClasses = {
  sm: "sm:max-w-sm",
  md: "sm:max-w-md",
  lg: "sm:max-w-lg",
  xl: "sm:max-w-xl",
  "2xl": "sm:max-w-2xl",
  full: "sm:max-w-full sm:mx-4",
}

/**
 * ModalLayout - Accessible modal dialog template
 *
 * Integrates shadcn Dialog primitives (Radix UI) for proper accessibility:
 * - Focus trapping
 * - Keyboard navigation (Escape to close)
 * - Screen reader announcements
 * - Proper ARIA attributes
 *
 * Maintains the existing API for backward compatibility.
 */
export function ModalLayout({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  className,
  maxWidth = "md",
}: ModalLayoutProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        className={cn(
          "overflow-hidden rounded-2xl p-0 shadow-xl ring-1 ring-black/5",
          maxWidthClasses[maxWidth],
          className
        )}
      >
        {/* Header */}
        <DialogHeader className="flex flex-row items-start justify-between border-b p-6">
          <div className="space-y-1 pr-8">
            <DialogTitle asChild>
              <Typography variant="h2" className="text-lg font-semibold leading-none tracking-tight">
                {title}
              </Typography>
            </DialogTitle>
            {description && (
              <DialogDescription asChild>
                <Typography variant="caption" className="text-sm text-muted-foreground">
                  {description}
                </Typography>
              </DialogDescription>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-4 h-8 w-8 rounded-full"
            onClick={onClose}
          >
            <Icon icon={X} size="md" />
            <span className="sr-only">Close</span>
          </Button>
        </DialogHeader>

        {/* Content */}
        <div className="p-6">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <DialogFooter className="flex items-center justify-end gap-2 border-t bg-muted/50 p-6">
            {footer}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  )
}
