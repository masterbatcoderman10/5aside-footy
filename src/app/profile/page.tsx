"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { CalendarDays, ChartNoAxesColumn, Pencil, Settings, User } from "lucide-react"

import { DashboardLayout } from "@/components/templates/dashboard-layout"
import { AvatarImage } from "@/components/atoms/avatar-image"
import { Badge } from "@/components/atoms/badge"
import { Button } from "@/components/atoms/button"
import { Icon } from "@/components/atoms/icon"
import { Skeleton } from "@/components/atoms/skeleton"
import { StatDisplay } from "@/components/molecules/stat-display"
import { Typography } from "@/components/atoms/typography"
import { EditProfileModal } from "@/components/profile/edit-profile-modal"
import { cn } from "@/lib/utils"
import { useCurrentUser } from "@/hooks/use-current-user"
import { usePlayerProfile } from "@/hooks/use-player-profile"
import type { NavigationItem } from "@/types/navigation"

const navItems: NavigationItem[] = [
  { key: "matches", label: "Matches", href: "/matches", icon: CalendarDays },
  { key: "progress", label: "Progress", href: "/progress", icon: ChartNoAxesColumn },
  { key: "profile", label: "Profile", href: "/profile", icon: User },
]

function formatFooting(footing: string | null) {
  if (!footing) return "Not set"
  return footing === "both" ? "Both feet" : `${footing[0].toUpperCase()}${footing.slice(1)} foot`
}

export default function ProfilePage() {
  const { user, isLoading: userLoading } = useCurrentUser()
  const { profile, isLoading: profileLoading } = usePlayerProfile(user?.playerId ?? null)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)

  const displayName = useMemo(() => {
    if (!profile) return null
    return profile.nickname || profile.name
  }, [profile])

  const isLoading = userLoading || profileLoading

  return (
    <DashboardLayout navItems={navItems} activeNavKey="profile">
      <div className="space-y-6">
        <div className="rounded-2xl border border-teal-100/60 bg-white/80 p-6 shadow-sm">
          {isLoading ? (
            <div className="flex items-center gap-4">
              <Skeleton className="h-16 w-16 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-4 w-28" />
              </div>
            </div>
          ) : profile ? (
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <AvatarImage
                  src={profile.profilePicture}
                  name={profile.name}
                  size="lg"
                  className="h-16 w-16"
                />
                <div>
                  <Typography variant="h2" className="text-teal-950">
                    {displayName}
                  </Typography>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-teal-700/80">
                    <span>{profile.name}</span>
                    <span className="text-teal-200">•</span>
                    <span>Jersey {profile.jerseyNumber ?? "—"}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-center">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsEditModalOpen(true)}
                  className="gap-1.5"
                >
                  <Icon icon={Pencil} size="sm" />
                  Edit
                </Button>
                <Link href="/settings">
                  <Button variant="ghost" size="sm" className="gap-1.5">
                    <Icon icon={Settings} size="sm" />
                    Settings
                  </Button>
                </Link>
                <Badge variant="success">
                  {user?.role ?? "player"}
                </Badge>
              </div>
            </div>
          ) : (
            <Typography variant="body" className="text-teal-700/80">
              Profile details are unavailable right now.
            </Typography>
          )}
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <section className="rounded-2xl border border-teal-100/60 bg-white/80 p-6 shadow-sm">
            <Typography variant="h3" className="text-teal-950">
              Player details
            </Typography>
            <div className="mt-4 space-y-3 text-sm text-teal-800/80">
              <div className="flex items-center justify-between">
                <span>Preferred foot</span>
                <span className="font-medium text-teal-900">
                  {profile ? formatFooting(profile.preferredFooting) : "—"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Nickname</span>
                <span className={cn("font-medium text-teal-900", !profile?.nickname && "text-teal-500/70")}>
                  {profile?.nickname ?? "Not set"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Player ID</span>
                <span className="font-mono text-xs text-teal-600/80">
                  {profile?.id ?? "—"}
                </span>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-teal-100/60 bg-white/80 p-6 shadow-sm">
            <Typography variant="h3" className="text-teal-950">
              Stats summary
            </Typography>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <StatDisplay icon={ChartNoAxesColumn} value="—" label="Goals" showLabel />
              <StatDisplay icon={ChartNoAxesColumn} value="—" label="Assists" showLabel />
              <StatDisplay icon={ChartNoAxesColumn} value="—" label="Avg rating" showLabel />
              <StatDisplay icon={ChartNoAxesColumn} value="—" label="MOTM" showLabel />
            </div>
            <Typography variant="micro" className="mt-4 text-teal-600/70">
              Stats will appear once matches are recorded.
            </Typography>
          </section>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {profile && user && (
        <EditProfileModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          profile={profile}
          userId={user.id}
        />
      )}
    </DashboardLayout>
  )
}
