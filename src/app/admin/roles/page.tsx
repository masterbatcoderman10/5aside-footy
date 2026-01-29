"use client"

import { DashboardLayout } from "@/components/templates/dashboard-layout"
import { AdminPromotionDialog } from "@/components/organisms/admin-promotion-dialog"
import { SuperAdminGuard } from "@/components/templates/role-guards"
import { Shield } from "lucide-react"
import { Icon } from "@/components/atoms/icon"
import { useCurrentUser } from "@/hooks/use-current-user"

export default function AdminRolesPage() {
  const { user, isLoading } = useCurrentUser()

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Icon icon={Shield} size="lg" className="animate-pulse text-muted-foreground" />
      </div>
    )
  }

  return (
    <SuperAdminGuard>
      <DashboardLayout>
        <div className="space-y-6 p-6">
          <AdminPromotionDialog
            currentUserId={user?.id || ""}
            onSuccess={() => {
              // Refresh user data after role change
              window.location.reload()
            }}
          />
        </div>
      </DashboardLayout>
    </SuperAdminGuard>
  )
}
