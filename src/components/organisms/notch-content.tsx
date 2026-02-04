import * as React from "react"
import { PlusCircle } from "lucide-react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/atoms/badge"
import { Button } from "@/components/atoms/button"
import { Typography } from "@/components/atoms/typography"
import { Icon } from "@/components/atoms/icon"
import type { NotchActionItem } from "@/types/notch"

export type NotchContentProps = {
  title: string
  subtitle?: string
  detail?: string
  badgeLabel?: string
  badgeVariant?: "default" | "secondary" | "destructive" | "outline"
  actionLabel?: string
  onAction?: () => void
  className?: string
}

export function NotchContent({
  title,
  subtitle,
  detail,
  badgeLabel,
  badgeVariant = "default",
  actionLabel,
  onAction,
  className,
}: NotchContentProps) {
  return (
    <div className={cn("flex flex-col gap-3 text-left", className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <Typography variant="h3" className="text-foreground">
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="caption" className="text-muted-foreground">
              {subtitle}
            </Typography>
          )}
        </div>
        {badgeLabel && <Badge variant={badgeVariant}>{badgeLabel}</Badge>}
      </div>

      {detail && (
        <Typography variant="body" className="text-sm text-foreground/80">
          {detail}
        </Typography>
      )}

      {actionLabel && onAction && (
        <Button size="sm" onClick={onAction} className="self-start">
          {actionLabel}
        </Button>
      )}
    </div>
  )
}

// ============================================================================
// Extensible Notch Content for Stream C
// ============================================================================

export interface ExtensibleNotchContentProps {
  title: string
  subtitle?: string
  actions: NotchActionItem[]
  className?: string
}

/**
 * Extensible notch content component that renders actions based on priority.
 * Supports both admin and player contexts with a unified API.
 * 
 * Part of Stream C - Dynamic Notch Integration (Phase 5).
 */
export function ExtensibleNotchContent({
  title,
  subtitle,
  actions,
  className,
}: ExtensibleNotchContentProps) {
  // Sort actions by priority (higher = more prominent/first)
  const sortedActions = React.useMemo(() => {
    return [...actions].sort((a, b) => b.priority - a.priority)
  }, [actions])

  return (
    <div className={cn("flex flex-col gap-4 text-left", className)}>
      <div className="space-y-1">
        <Typography variant="h3" className="text-foreground">
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="caption" className="text-muted-foreground">
            {subtitle}
          </Typography>
        )}
      </div>

      {sortedActions.length > 0 && (
        <div className="flex flex-col gap-2">
          {sortedActions.map((action) => (
            <Button
              key={action.id}
              size="sm"
              onClick={action.onClick}
              variant={action.variant === "primary" ? "default" : action.variant === "secondary" ? "secondary" : "default"}
              className="w-full justify-start gap-2"
            >
              <Icon icon={action.icon} size="sm" />
              {action.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  )
}

// ============================================================================
// Role-Aware Notch Content Resolver
// ============================================================================

export interface RoleAwareNotchContentProps {
  userRole: "admin" | "super_admin" | "player" | null | undefined
  adminActions: NotchActionItem[]
  playerActions: NotchActionItem[]
  className?: string
}

/**
 * Role-aware notch content that shows different actions based on user role.
 *
 * For admins who also have player actions (e.g., pending stats):
 * - Player actions shown first (higher priority)
 * - Admin actions shown below in separate section
 * - Scrollable when content overflows
 *
 * Part of Stream C - Dynamic Notch Integration (Phase 5/6).
 */
export function RoleAwareNotchContent({
  userRole,
  adminActions,
  playerActions,
  className,
}: RoleAwareNotchContentProps) {
  const isAdminUser = userRole === "admin" || userRole === "super_admin"
  const hasPlayerActions = playerActions.length > 0
  const hasAdminActions = adminActions.length > 0

  // Sort actions by priority (higher = first)
  const sortedPlayerActions = React.useMemo(() => {
    return [...playerActions].sort((a, b) => b.priority - a.priority)
  }, [playerActions])

  const sortedAdminActions = React.useMemo(() => {
    return [...adminActions].sort((a, b) => b.priority - a.priority)
  }, [adminActions])

  // Admin with player actions: show both sections (player first, admin below)
  if (isAdminUser && hasPlayerActions) {
    return (
      <div className={cn("flex flex-col gap-4 text-left max-h-64 overflow-y-auto", className)}>
        {/* Player actions section (priority) */}
        <div className="space-y-1">
          <Typography variant="h3" className="text-foreground">
            Quick Actions
          </Typography>
          <Typography variant="caption" className="text-muted-foreground">
            Things you can do now
          </Typography>
        </div>

        <div className="flex flex-col gap-2">
          {sortedPlayerActions.map((action) => (
            <Button
              key={action.id}
              size="sm"
              onClick={action.onClick}
              variant={action.variant === "primary" ? "default" : action.variant === "secondary" ? "secondary" : "default"}
              className="w-full justify-start gap-2"
            >
              <Icon icon={action.icon} size="sm" />
              {action.label}
            </Button>
          ))}
        </div>

        {/* Divider */}
        {hasAdminActions && (
          <>
            <div className="border-t border-border/50 pt-3">
              <Typography variant="caption" className="text-muted-foreground">
                Admin Tools
              </Typography>
            </div>

            <div className="flex flex-col gap-2">
              {sortedAdminActions.map((action) => (
                <Button
                  key={action.id}
                  size="sm"
                  onClick={action.onClick}
                  variant="secondary"
                  className="w-full justify-start gap-2"
                >
                  <Icon icon={action.icon} size="sm" />
                  {action.label}
                </Button>
              ))}
            </div>
          </>
        )}
      </div>
    )
  }

  // Admin without player actions: show admin actions only
  if (isAdminUser && hasAdminActions) {
    return (
      <ExtensibleNotchContent
        title="Admin Quick Actions"
        subtitle="Fast access to admin tools"
        actions={adminActions}
        className={className}
      />
    )
  }

  // Player with actions
  if (hasPlayerActions) {
    return (
      <ExtensibleNotchContent
        title="Quick Actions"
        subtitle="Things you can do now"
        actions={playerActions}
        className={className}
      />
    )
  }

  // Default content when no actions provided
  return (
    <div className={cn("flex flex-col gap-3 text-left", className)}>
      <div className="space-y-1">
        <Typography variant="h3" className="text-foreground">
          No pending actions
        </Typography>
        <Typography variant="caption" className="text-muted-foreground">
          Check back after the next match
        </Typography>
      </div>
    </div>
  )
}

// ============================================================================
// Admin Notch Content (Legacy compatibility wrapper)
// ============================================================================

export interface AdminNotchContentProps {
  onRecordMatch?: () => void
  className?: string
}

/**
 * Admin-specific content for the Dynamic Notch.
 * Shows "Record Match" quick action when expanded.
 * 
 * @deprecated Use RoleAwareNotchContent or ExtensibleNotchContent instead.
 * Part of Stream C - Dynamic Notch Integration (Phase 5).
 */
export function AdminNotchContent({
  onRecordMatch,
  className,
}: AdminNotchContentProps) {
  const actions: NotchActionItem[] = React.useMemo(() => {
    if (!onRecordMatch) return []
    
    return [
      {
        id: "record-match",
        label: "Record Match",
        icon: PlusCircle,
        onClick: onRecordMatch,
        priority: 10,
        variant: "primary",
        role: "admin",
      },
    ]
  }, [onRecordMatch])

  return (
    <ExtensibleNotchContent
      title="Admin Quick Actions"
      subtitle="Fast access to admin tools"
      actions={actions}
      className={className}
    />
  )
}
