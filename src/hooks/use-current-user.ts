"use client"

import { useQuery } from "@tanstack/react-query"
import { supabaseClient } from "@/lib/supabase/client"

export type UserRole = "super_admin" | "admin" | "player"

export interface CurrentUser {
  id: string
  role: UserRole
  playerId: string | null
  onboardingCompleted: boolean
  playerName: string | null
  playerNickname: string | null
  playerAvatarUrl: string | null
}

interface UserRecord {
  id: string
  role: string
  player_id: string | null
  onboarding_completed: boolean
  players: {
    name: string
    nickname: string | null
    profile_picture: string | null
  } | null
}

async function fetchCurrentUser(): Promise<CurrentUser | null> {
  const supabase = supabaseClient()

  const {
    data: { user: authUser },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !authUser) {
    return null
  }

  const { data: userRecord, error: userError } = await supabase
    .from("users")
    .select(
      `
      id,
      role,
      player_id,
      onboarding_completed,
      players (
        name,
        nickname,
        profile_picture
      )
    `
    )
    .eq("id", authUser.id)
    .single()

  if (userError || !userRecord) {
    // User authenticated but no record in users table yet
    return {
      id: authUser.id,
      role: "player",
      playerId: null,
      onboardingCompleted: false,
      playerName: null,
      playerNickname: null,
      playerAvatarUrl: null,
    }
  }

  const record = userRecord as unknown as UserRecord

  return {
    id: record.id,
    role: record.role as UserRole,
    playerId: record.player_id,
    onboardingCompleted: record.onboarding_completed,
    playerName: record.players?.name ?? null,
    playerNickname: record.players?.nickname ?? null,
    playerAvatarUrl: record.players?.profile_picture ?? null,
  }
}

export function useCurrentUser() {
  const query = useQuery({
    queryKey: ["currentUser"],
    queryFn: fetchCurrentUser,
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 1,
  })

  return {
    user: query.data ?? null,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  }
}
