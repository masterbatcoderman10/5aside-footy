"use client"

import * as React from "react"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { supabaseClient } from "@/lib/supabase/client"

import { AdminListItem, type AdminItem } from "@/components/molecules/admin-list-item"
import { PlayerSelector, type PlayerOption } from "@/components/molecules/player-selector"
import { ConfirmationDialog } from "@/components/molecules/confirmation-dialog"
import { SectionHeader } from "@/components/molecules/section-header"
import { Button } from "@/components/atoms/button"
import { Card } from "@/components/atoms/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/atoms/tabs"
import { Typography } from "@/components/atoms/typography"
import { Badge } from "@/components/atoms/badge"
import { Icon } from "@/components/atoms/icon"
import { AlertCircle, Shield, Users } from "@/components/atoms/icons"
import { type UserRole } from "@/types/roles"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

const MAX_ADMINS = 2

interface UserWithPlayer {
  id: string
  role: UserRole
  player_id: string | null
  players: {
    id: string
    name: string
    nickname: string | null
    profile_picture: string | null
  } | null
}

interface AdminPromotionDialogProps {
  currentUserId: string
  onSuccess?: () => void
  className?: string
}

export function AdminPromotionDialog({
  currentUserId,
  onSuccess,
  className,
}: AdminPromotionDialogProps) {
  const [activeTab, setActiveTab] = React.useState<"admins" | "promote">("admins")
  const [selectedPlayerId, setSelectedPlayerId] = React.useState<string | null>(null)
  const [confirmDemote, setConfirmDemote] = React.useState<string | null>(null)
  const [searchQuery, setSearchQuery] = React.useState("")

  const queryClient = useQueryClient()

  // Fetch all admins and players
  const { data: admins, isLoading: isLoadingAdmins } = useQuery({
    queryKey: ["admins"],
    queryFn: async (): Promise<AdminItem[]> => {
      const supabase = supabaseClient()
      const { data, error } = await supabase
        .from("users")
        .select(`
          id,
          role,
          player_id,
          players (
            id,
            name,
            nickname,
            profile_picture
          )
        `)
        .in("role", ["admin", "super_admin"])

      if (error) throw error

      return (data as UserWithPlayer[])
        .filter((user) => user.players)
        .map((user) => ({
          id: user.player_id!,
          userId: user.id,
          name: user.players!.name,
          nickname: user.players!.nickname,
          role: user.role,
          avatarUrl: user.players!.profile_picture,
          isCurrentUser: user.id === currentUserId,
        }))
        .sort((a, b) => {
          if (a.role === "super_admin") return -1
          if (b.role === "super_admin") return 1
          return 0
        })
    },
  })

  const { data: players, isLoading: isLoadingPlayers } = useQuery({
    queryKey: ["players-for-promotion"],
    queryFn: async (): Promise<PlayerOption[]> => {
      const supabase = supabaseClient()
      const { data, error } = await supabase
        .from("users")
        .select(`
          id,
          role,
          player_id,
          players (
            id,
            name,
            nickname,
            profile_picture
          )
        `)
        .eq("role", "player")

      if (error) throw error

      return (data as UserWithPlayer[])
        .filter((user) => user.players)
        .map((user) => ({
          id: user.player_id!,
          userId: user.id,
          name: user.players!.name,
          nickname: user.players!.nickname,
          avatarUrl: user.players!.profile_picture,
        }))
        .sort((a, b) => a.name.localeCompare(b.name))
    },
  })

  // Promote mutation
  const promoteMutation = useMutation({
    mutationFn: async (playerId: string) => {
      const response = await fetch("/api/admin/promote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ playerId }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || "Failed to promote player")
      }

      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admins"] })
      queryClient.invalidateQueries({ queryKey: ["players-for-promotion"] })
      setSelectedPlayerId(null)
      setActiveTab("admins")
      toast.success("Player promoted to admin")
      onSuccess?.()
    },
    onError: (error) => {
      toast.error(error.message)
    },
  })

  // Demote mutation
  const demoteMutation = useMutation({
    mutationFn: async (adminUserId: string) => {
      const response = await fetch("/api/admin/demote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: adminUserId }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || "Failed to demote admin")
      }

      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admins"] })
      queryClient.invalidateQueries({ queryKey: ["players-for-promotion"] })
      setConfirmDemote(null)
      toast.success("Admin demoted to player")
      onSuccess?.()
    },
    onError: (error) => {
      toast.error(error.message)
    },
  })

  const adminCount = admins?.filter((a) => a.role === "admin").length || 0
  const canPromote = adminCount < MAX_ADMINS

  const handlePromote = () => {
    if (selectedPlayerId) {
      promoteMutation.mutate(selectedPlayerId)
    }
  }

  const handleDemote = (admin: AdminItem) => {
    if (admin.role === "super_admin") return

    // Cannot demote if it would leave only super admin
    const adminsWithoutSelf = admins?.filter(
      (a) => a.userId !== admin.userId
    )
    const hasOtherAdmins = adminsWithoutSelf?.some(
      (a) => a.role === "admin"
    )

    if (!hasOtherAdmins) {
      toast.error("Cannot demote the last admin")
      return
    }

    setConfirmDemote(admin.userId)
  }

  const handleConfirmDemote = () => {
    if (confirmDemote) {
      demoteMutation.mutate(confirmDemote)
    }
  }

  if (isLoadingAdmins || isLoadingPlayers) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Icon icon={Shield} size="lg" className="animate-pulse text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className={cn("space-y-6", className)}>
      <SectionHeader
        title="Admin Management"
        subtitle="Manage admin roles and permissions"
        action={
          <Badge variant="secondary" size="md">
            <div className="flex items-center gap-2">
              <Icon icon={Users} size="xs" />
              {adminCount}/{MAX_ADMINS} Admins
            </div>
          </Badge>
        }
      />

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "admins" | "promote")}>
        <TabsList>
          <TabsTrigger value="admins">Current Admins</TabsTrigger>
          <TabsTrigger value="promote" disabled={!canPromote}>
            Promote Player
          </TabsTrigger>
        </TabsList>

        <TabsContent value="admins" className="space-y-4">
          {admins && admins.length > 0 ? (
            <div className="space-y-3">
              {admins.map((admin) => (
                <AdminListItem
                  key={admin.id}
                  admin={admin}
                  onDemote={() => handleDemote(admin)}
                  isDemoting={demoteMutation.isPending}
                />
              ))}
            </div>
          ) : (
            <Card className="flex flex-col items-center justify-center p-8">
              <Icon icon={Shield} size="lg" className="mb-4 text-muted-foreground" />
              <Typography variant="h3" className="mb-2">
                No admins yet
              </Typography>
              <Typography variant="body" className="text-center text-muted-foreground">
                Promote players to admin to manage the team
              </Typography>
            </Card>
          )}

          {!canPromote && (
            <div className="mt-4 flex items-start gap-3 rounded-lg border border-warning/50 bg-warning/10 p-4">
              <Icon icon={AlertCircle} size="sm" className="mt-0.5 text-warning" />
              <div className="flex-1">
                <Typography variant="body" className="font-medium text-foreground">
                  Admin limit reached
                </Typography>
                <Typography variant="caption" className="text-muted-foreground">
                  Maximum {MAX_ADMINS} admins allowed. Demote an admin to promote a new one.
                </Typography>
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="promote" className="space-y-4">
          {!canPromote && (
            <div className="flex items-start gap-3 rounded-lg border border-warning/50 bg-warning/10 p-4">
              <Icon icon={AlertCircle} size="sm" className="mt-0.5 text-warning" />
              <div className="flex-1">
                <Typography variant="body" className="font-medium text-foreground">
                  Cannot promote more admins
                </Typography>
                <Typography variant="caption" className="text-muted-foreground">
                  Maximum {MAX_ADMINS} admins allowed. Switch to Current Admins tab to manage existing admins.
                </Typography>
              </div>
            </div>
          )}

          {canPromote && (
            <PlayerSelector
              players={players || []}
              selectedPlayerId={selectedPlayerId}
              onSelect={setSelectedPlayerId}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              isLoading={isLoadingPlayers}
              disabled={promoteMutation.isPending}
            />
          )}

          {canPromote && selectedPlayerId && (
            <div className="flex justify-end">
              <Button
                onClick={handlePromote}
                disabled={promoteMutation.isPending}
                isLoading={promoteMutation.isPending}
              >
                Promote to Admin
              </Button>
            </div>
          )}
        </TabsContent>
      </Tabs>

      <ConfirmationDialog
        open={confirmDemote !== null}
        onOpenChange={() => setConfirmDemote(null)}
        title="Remove admin privileges"
        message={
          "Are you sure you want to remove this user's admin access? They will no longer be able to access admin features."
        }
        confirmText="Remove Access"
        cancelText="Cancel"
        variant="destructive"
        onConfirm={handleConfirmDemote}
        isConfirming={demoteMutation.isPending}
      />
    </div>
  )
}
