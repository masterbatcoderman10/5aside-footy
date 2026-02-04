"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { PlusCircle, CalendarDays, BarChart3 } from "lucide-react"

import { cn } from "@/lib/utils"
import { Sidebar } from "@/components/organisms/sidebar"
import type { NavigationItem } from "@/types/navigation"
import type { NotchActionItem } from "@/types/notch"
import { BottomTabBar } from "@/components/organisms/bottom-tab-bar"
import { DynamicNotch } from "@/components/organisms/dynamic-notch"
import { RoleAwareNotchContent } from "@/components/organisms/notch-content"
import { DesktopOnly, MobileOnly } from "@/components/templates/responsive-only"
import { ActionWidgetTemplate, type ActionWidgetTemplateProps } from "@/components/templates/action-widget-template"
import { getAdminNavItems } from "@/lib/navigation"
import { useCurrentUser } from "@/hooks/use-current-user"
import { isAdmin } from "@/lib/roles"
import { Icon } from "@/components/atoms/icon"
import { usePendingStats } from "@/hooks/use-pending-stats"

interface DashboardLayoutProps {
  children: React.ReactNode
  className?: string
  // Notch props - can be overridden by page components
  notchCollapsedContent?: React.ReactNode
  notchExpandedContent?: React.ReactNode
  isNotchExpanded?: boolean
  onNotchToggle?: () => void
  // Notch action items for extensible content
  adminNotchActions?: NotchActionItem[]
  playerNotchActions?: NotchActionItem[]
  // Nav props (optional overrides)
  navItems?: NavigationItem[]
  activeNavKey?: string
  showAdminSection?: boolean
  adminItems?: NavigationItem[]
  actionWidgetProps?: ActionWidgetTemplateProps
}

export function DashboardLayout({
  children,
  className,
  notchCollapsedContent,
  notchExpandedContent,
  isNotchExpanded,
  onNotchToggle,
  adminNotchActions,
  playerNotchActions,
  navItems,
  activeNavKey,
  showAdminSection,
  adminItems,
  actionWidgetProps,
}: DashboardLayoutProps) {
  const router = useRouter()
  const { user } = useCurrentUser()
  const [internalNotchExpanded, setInternalNotchExpanded] = React.useState(false)
  const { data: pendingStats } = usePendingStats()

  const resolvedAdminItems = adminItems ?? getAdminNavItems(user?.role)
  const resolvedShowAdminSection = showAdminSection ?? resolvedAdminItems.length > 0
  const userIsAdmin = isAdmin(user)

  // Default admin actions for notch
  const defaultAdminActions: NotchActionItem[] = React.useMemo(() => [
    {
      id: "record-match",
      label: "Record Match",
      icon: PlusCircle,
      onClick: () => router.push("/admin/matches/new"),
      priority: 10,
      variant: "primary",
      role: "admin",
    },
  ], [router])

  // Default player actions with pending stats
  const defaultPlayerActions: NotchActionItem[] = React.useMemo(() => {
    if (!pendingStats || pendingStats.length === 0) return []

    const latestMatch = pendingStats[0]
    return [
      {
        id: `submit-stats-${latestMatch.id}`,
        label: "Submit your stats",
        icon: BarChart3,
        onClick: () => router.push(`/matches/${latestMatch.id}/stats/submit`),
        priority: 10,
        variant: "primary",
        role: "player",
      },
    ]
  }, [pendingStats, router])

  // Use provided actions or fall back to defaults
  const resolvedAdminActions = adminNotchActions ?? defaultAdminActions
  const resolvedPlayerActions = playerNotchActions ?? defaultPlayerActions
  
  // Default collapsed content with Icon atom instead of emoji
  const defaultCollapsedContent = (
    <span className="flex items-center gap-1.5">
      <Icon icon={userIsAdmin ? PlusCircle : CalendarDays} size="sm" />
      {userIsAdmin ? "Quick Actions" : "Quick Actions"}
    </span>
  )
  
  // Default expanded content using the new role-aware component
  const defaultExpandedContent = (
    <RoleAwareNotchContent
      userRole={user?.role}
      adminActions={resolvedAdminActions}
      playerActions={resolvedPlayerActions}
    />
  )
  
  // Use provided content or fall back to defaults
  const resolvedCollapsedContent = notchCollapsedContent ?? defaultCollapsedContent
  const resolvedExpandedContent = notchExpandedContent ?? defaultExpandedContent
  const resolvedIsExpanded = isNotchExpanded ?? internalNotchExpanded
  const resolvedOnToggle = onNotchToggle ?? (() => setInternalNotchExpanded(prev => !prev))

  return (
    <div className={cn("min-h-screen bg-background", className)}>
      {/* Desktop Sidebar */}
      <DesktopOnly>
        <Sidebar
          className="fixed left-0 top-0 z-30"
          items={navItems}
          activeKey={activeNavKey}
          showAdminSection={resolvedShowAdminSection}
          adminItems={resolvedAdminItems}
        />
      </DesktopOnly>

      {/* Main Content Area */}
      <main
        className={cn(
          "flex-1 transition-all duration-300 ease-in-out",
          "md:ml-64", // Sidebar offset on desktop
          "pb-32 md:pb-8" // Bottom padding for mobile nav/notch
        )}
      >
        <div className="mx-auto w-full max-w-5xl p-4 md:p-6 lg:p-8">
          {actionWidgetProps && (
            <DesktopOnly className="mb-6">
              <ActionWidgetTemplate {...actionWidgetProps} />
            </DesktopOnly>
          )}
          {children}
        </div>
      </main>

      {/* Mobile Navigation & Notch */}
      <MobileOnly>
        {/* Dynamic Notch - shows role-aware quick actions by default */}
        <DynamicNotch
          isExpanded={resolvedIsExpanded}
          onToggle={resolvedOnToggle}
          collapsedContent={resolvedCollapsedContent}
          expandedContent={resolvedExpandedContent}
        />

        {/* Bottom Tab Bar */}
        <BottomTabBar items={navItems} activeKey={activeNavKey} />
      </MobileOnly>
    </div>
  )
}
