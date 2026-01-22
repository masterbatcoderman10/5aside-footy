"use client"

import { useState } from "react"
import Link from "next/link"
import {
  CalendarDays,
  ChartNoAxesColumn,
  ExternalLink,
  LogOut,
  Settings,
  Shield,
  User,
} from "lucide-react"

import { DashboardLayout } from "@/components/templates/dashboard-layout"
import { ModalLayout } from "@/components/templates/modal-layout"
import { Button } from "@/components/atoms/button"
import { Icon } from "@/components/atoms/icon"
import { Typography } from "@/components/atoms/typography"
import type { NavigationItem } from "@/types/navigation"

const navItems: NavigationItem[] = [
  { key: "matches", label: "Matches", href: "/matches", icon: CalendarDays },
  { key: "progress", label: "Progress", href: "/progress", icon: ChartNoAxesColumn },
  { key: "profile", label: "Profile", href: "/profile", icon: User },
]

export default function SettingsPage() {
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      await fetch("/api/auth/logout", { method: "POST" })
      window.location.href = "/auth/sign-in"
    } catch {
      setIsLoggingOut(false)
      setShowLogoutConfirm(false)
    }
  }

  return (
    <DashboardLayout navItems={navItems} activeNavKey="profile">
      <div className="space-y-6">
        <div className="rounded-2xl border border-teal-100/60 bg-white/80 p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100/80">
              <Settings className="h-6 w-6 text-teal-700" />
            </div>
            <div>
              <Typography variant="h2" className="text-teal-950">
                Settings
              </Typography>
              <Typography variant="caption" className="text-teal-700/70">
                Manage your account and app preferences.
              </Typography>
            </div>
          </div>
        </div>

        <section className="rounded-2xl border border-teal-100/60 bg-white/80 p-6 shadow-sm">
          <Typography variant="h3" className="text-teal-950">
            Account
          </Typography>
          <div className="mt-4 flex flex-col gap-3">
            <div className="flex items-center justify-between rounded-xl border border-teal-100/60 bg-teal-50/60 p-4">
              <div>
                <Typography variant="body" className="font-medium text-teal-950">
                  Sign out
                </Typography>
                <Typography variant="caption" className="text-teal-700/70">
                  You will need to sign in again to continue.
                </Typography>
              </div>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setShowLogoutConfirm(true)}
              >
                <Icon icon={LogOut} size="sm" />
                Logout
              </Button>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-teal-100/60 bg-white/80 p-6 shadow-sm">
          <Typography variant="h3" className="text-teal-950">
            App info
          </Typography>
          <div className="mt-4 space-y-3 text-sm text-teal-800/80">
            <div className="flex items-center justify-between">
              <span>Version</span>
              <span className="font-medium text-teal-900">0.1.0</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Access</span>
              <span className="font-medium text-teal-900">Closed Beta</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Build</span>
              <span className="font-medium text-teal-900">MVP</span>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-teal-100/60 bg-white/80 p-6 shadow-sm">
          <Typography variant="h3" className="text-teal-950">
            Legal
          </Typography>
          <div className="mt-4 flex flex-col gap-2">
            <Link
              href="/privacy-policy"
              className="flex items-center justify-between rounded-xl border border-teal-100/60 bg-teal-50/30 p-4 transition-colors hover:bg-teal-50/60"
            >
              <div className="flex items-center gap-3">
                <Icon icon={Shield} size="md" className="text-teal-600" />
                <Typography variant="body" className="text-teal-900">
                  Privacy Policy
                </Typography>
              </div>
              <Icon icon={ExternalLink} size="sm" className="text-teal-500" />
            </Link>
            <Link
              href="/terms-of-service"
              className="flex items-center justify-between rounded-xl border border-teal-100/60 bg-teal-50/30 p-4 transition-colors hover:bg-teal-50/60"
            >
              <div className="flex items-center gap-3">
                <Icon icon={Shield} size="md" className="text-teal-600" />
                <Typography variant="body" className="text-teal-900">
                  Terms of Service
                </Typography>
              </div>
              <Icon icon={ExternalLink} size="sm" className="text-teal-500" />
            </Link>
          </div>
        </section>
      </div>

      {/* Logout Confirmation Modal */}
      <ModalLayout
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        title="Sign out?"
        description="Are you sure you want to sign out? You will need to sign in again to access your account."
        footer={
          <>
            <Button
              variant="ghost"
              onClick={() => setShowLogoutConfirm(false)}
              disabled={isLoggingOut}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleLogout}
              isLoading={isLoggingOut}
            >
              Sign out
            </Button>
          </>
        }
      >
        <div className="flex items-center justify-center py-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-100">
            <Icon icon={LogOut} size="lg" className="text-teal-600" />
          </div>
        </div>
      </ModalLayout>
    </DashboardLayout>
  )
}
