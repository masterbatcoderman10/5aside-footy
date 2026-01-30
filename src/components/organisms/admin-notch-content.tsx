"use client"

import * as React from "react"
import { PlusCircle } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/atoms/button"
import { Typography } from "@/components/atoms/typography"
import { Icon } from "@/components/atoms/icon"

export interface AdminNotchContentProps {
  onRecordMatch?: () => void
  className?: string
}

/**
 * Admin-specific content for the Dynamic Notch.
 * Shows "Record Match" quick action when expanded.
 * 
 * @deprecated Use RoleAwareNotchContent or ExtensibleNotchContent from notch-content.tsx instead.
 * Part of Stream C - Dynamic Notch Integration (Phase 5).
 */
export function AdminNotchContent({
  onRecordMatch,
  className,
}: AdminNotchContentProps) {
  return (
    <div className={cn("flex flex-col gap-4 text-left", className)}>
      <div className="space-y-1">
        <Typography variant="h3" className="text-foreground">
          Admin Quick Actions
        </Typography>
        <Typography variant="caption" className="text-muted-foreground">
          Fast access to admin tools
        </Typography>
      </div>

      <div className="flex flex-col gap-2">
        {/* Only render button if onRecordMatch is provided */}
        {onRecordMatch && (
          <Button
            size="sm"
            onClick={onRecordMatch}
            className="w-full justify-start gap-2"
          >
            <Icon icon={PlusCircle} size="sm" />
            Record Match
          </Button>
        )}
      </div>
    </div>
  )
}
