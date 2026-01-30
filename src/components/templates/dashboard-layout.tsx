"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Sidebar } from "@/components/organisms/sidebar"
import type { NavigationItem } from "@/types/navigation"
import { BottomTabBar } from "@/components/organisms/bottom-tab-bar"
import { DynamicNotch } from "@/components/organisms/dynamic-notch"
import { DesktopOnly, MobileOnly } from "@/components/templates/responsive-only"
import { ActionWidgetTemplate, type ActionWidgetTemplateProps } from "@/components/templates/action-widget-template"
import { getAdminNavItems } from "@/lib/navigation"
import { useCurrentUser } from "@/hooks/use-current-user"

interface DashboardLayoutProps {
  children: React.ReactNode
  className?: string
  // Notch props
  notchCollapsedContent?: React.ReactNode
  notchExpandedContent?: React.ReactNode
  isNotchExpanded?: boolean
  onNotchToggle?: () => void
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
  navItems,
  activeNavKey,
  showAdminSection,
  adminItems,
  actionWidgetProps,
}: DashboardLayoutProps) {
  const { user } = useCurrentUser()
  const resolvedAdminItems = adminItems ?? getAdminNavItems(user?.role)
  const resolvedShowAdminSection = showAdminSection ?? resolvedAdminItems.length > 0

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
        {/* Dynamic Notch */}
        {notchCollapsedContent && (
          <DynamicNotch
            isExpanded={isNotchExpanded}
            onToggle={onNotchToggle}
            collapsedContent={notchCollapsedContent}
            expandedContent={notchExpandedContent}
          />
        )}

        {/* Bottom Tab Bar */}
        <BottomTabBar items={navItems} activeKey={activeNavKey} />
      </MobileOnly>
    </div>
  )
}
