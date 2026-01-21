import * as React from "react"

import { cn } from "@/lib/utils"
import { NotchContent } from "@/components/organisms/notch-content"

export type ActionWidgetProps = {
  title: string
  subtitle?: string
  detail?: string
  badgeLabel?: string
  badgeVariant?: "default" | "success" | "warning" | "error" | "outline"
  actionLabel?: string
  onAction?: () => void
  className?: string
}

export function ActionWidget({
  title,
  subtitle,
  detail,
  badgeLabel,
  badgeVariant,
  actionLabel,
  onAction,
  className,
}: ActionWidgetProps) {
  return (
    <section
      className={cn(
        "w-full rounded-2xl border border-teal-100/70 bg-teal-50/95 p-5 shadow-md backdrop-blur-xl",
        className,
      )}
    >
      <NotchContent
        title={title}
        subtitle={subtitle}
        detail={detail}
        badgeLabel={badgeLabel}
        badgeVariant={badgeVariant}
        actionLabel={actionLabel}
        onAction={onAction}
      />
    </section>
  )
}
