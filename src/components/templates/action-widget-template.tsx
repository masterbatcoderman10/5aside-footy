"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { NotchContent, type NotchContentProps } from "@/components/organisms"

export interface ActionWidgetTemplateProps extends NotchContentProps {
  className?: string
}

/**
 * ActionWidgetTemplate - Desktop equivalent of the Dynamic Notch
 *
 * This template composes the NotchContent organism in a styled card container.
 * Used in DashboardLayout to display contextual actions on desktop viewports.
 *
 * Promoted from organisms layer to templates layer to comply with atomic design
 * rules (organisms cannot import other organisms).
 */
export function ActionWidgetTemplate({
  className,
  ...notchContentProps
}: ActionWidgetTemplateProps) {
  return (
    <section
      className={cn(
        "w-full rounded-2xl border border-border bg-card p-5 shadow-md",
        className
      )}
    >
      <NotchContent {...notchContentProps} />
    </section>
  )
}
