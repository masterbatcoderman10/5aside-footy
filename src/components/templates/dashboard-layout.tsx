"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Sidebar, type NavItem } from "@/components/organisms/sidebar"
import { BottomTabBar } from "@/components/organisms/bottom-tab-bar"
import { DynamicNotch } from "@/components/organisms/dynamic-notch"
import { DesktopOnly, MobileOnly } from "@/components/templates/responsive-only"
import { ActionWidgetTemplate, type ActionWidgetTemplateProps } from "@/components/templates/action-widget-template"

interface DashboardLayoutProps {
  children: React.ReactNode
  className?: string
  // Notch props
  notchCollapsedContent?: React.ReactNode
  notchExpandedContent?: React.ReactNode
  isNotchExpanded?: boolean
  onNotchToggle?: () => void
  // Nav props (optional overrides)
  navItems?: NavItem[]
  activeNavKey?: NavItem["key"]
  showAdminSection?: boolean
  adminItems?: NavItem[]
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
  return (
    <div className={cn("min-h-screen bg-background", className)}>
      {/* Desktop Sidebar */}
      <DesktopOnly>
        <Sidebar
          className="fixed left-0 top-0 z-30"
          items={navItems}
          activeKey={activeNavKey}
          showAdminSection={showAdminSection}
          adminItems={adminItems}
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
        <div className="container mx-auto p-4 md:p-8">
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
