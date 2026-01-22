"use client"

import { useQuery } from "@tanstack/react-query"
import { supabaseClient } from "@/lib/supabase/client"

export interface UnclaimedPlayer {
  id: string
  name: string
  nickname: string | null
  profilePicture: string | null
}

interface PlayerRecord {
  id: string
  name: string
  nickname: string | null
  profile_picture: string | null
}

async function fetchUnclaimedPlayers(): Promise<UnclaimedPlayer[]> {
  const supabase = supabaseClient()

  // First, get all player_ids that have been claimed
  const { data: claimedUsers, error: claimedError } = await supabase
    .from("users")
    .select("player_id")
    .not("player_id", "is", null)

  if (claimedError) {
    throw new Error(`Failed to fetch claimed players: ${claimedError.message}`)
  }

  const claimedPlayerIds = claimedUsers?.map((u) => u.player_id) ?? []

  // Fetch all active players that are not claimed
  let query = supabase
    .from("players")
    .select("id, name, nickname, profile_picture")
    .eq("is_archived", false)
    .order("name")

  // Only filter if there are claimed players
  if (claimedPlayerIds.length > 0) {
    const quotedIds = claimedPlayerIds.map((id) => `"${id}"`).join(",")
    query = query.not("id", "in", `(${quotedIds})`)
  }

  const { data: players, error: playersError } = await query

  if (playersError) {
    throw new Error(`Failed to fetch players: ${playersError.message}`)
  }

  return (players as PlayerRecord[]).map((player) => ({
    id: player.id,
    name: player.name,
    nickname: player.nickname,
    profilePicture: player.profile_picture,
  }))
}

export function useUnclaimedPlayers() {
  const query = useQuery({
    queryKey: ["unclaimedPlayers"],
    queryFn: fetchUnclaimedPlayers,
    staleTime: 1000 * 30, // 30 seconds - refresh more often to catch race conditions
  })

  return {
    players: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  }
}
