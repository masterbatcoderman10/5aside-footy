"use client"

import { useQuery } from "@tanstack/react-query"

import { supabaseClient } from "@/lib/supabase/client"
import type { RosterPlayer, PreferredFooting } from "@/types/roster"
import type { UserRole } from "@/types/roles"

interface PlayerRecord {
  id: string
  name: string
  nickname: string | null
  jersey_number: number | null
  preferred_footing: PreferredFooting | null
  profile_picture: string | null
  is_archived: boolean
}

interface UserRecord {
  id: string
  role: UserRole
  player_id: string | null
}

async function fetchRosterPlayers(): Promise<RosterPlayer[]> {
  const supabase = supabaseClient()

  const { data: users, error: usersError } = await supabase
    .from("users")
    .select("id, role, player_id")
    .not("player_id", "is", null)

  if (usersError) {
    throw new Error(`Failed to fetch claimed players: ${usersError.message}`)
  }

  const { data: players, error: playersError } = await supabase
    .from("players")
    .select("id, name, nickname, jersey_number, preferred_footing, profile_picture, is_archived")
    .order("name")

  if (playersError) {
    throw new Error(`Failed to fetch roster: ${playersError.message}`)
  }

  const claimedMap = new Map<string, { userId: string; role: UserRole }>()
  ;(users as UserRecord[] | null)?.forEach((user) => {
    if (!user.player_id) return
    claimedMap.set(user.player_id, { userId: user.id, role: user.role })
  })

  return (players as PlayerRecord[] | null)?.map((player) => {
    const claimed = claimedMap.get(player.id)

    return {
      id: player.id,
      name: player.name,
      nickname: player.nickname,
      jerseyNumber: player.jersey_number,
      preferredFooting: player.preferred_footing,
      profilePicture: player.profile_picture,
      isArchived: player.is_archived,
      claimedUserId: claimed?.userId ?? null,
      claimedRole: claimed?.role ?? null,
    }
  }) ?? []
}

export function useRosterPlayers() {
  const query = useQuery({
    queryKey: ["rosterPlayers"],
    queryFn: fetchRosterPlayers,
    staleTime: 1000 * 60,
  })

  return {
    players: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  }
}
