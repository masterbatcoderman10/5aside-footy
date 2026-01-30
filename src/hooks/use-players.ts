"use client"

import { useQuery } from "@tanstack/react-query"

import { supabaseClient } from "@/lib/supabase/client"

interface PlayerRecord {
  id: string
  name: string
  nickname: string | null
  jersey_number: number | null
  profile_picture: string | null
  is_archived: boolean
}

export interface Player {
  id: string
  name: string
  nickname: string | null
  jerseyNumber: number | null
  profilePicture: string | null
  isArchived: boolean
}

export interface UsePlayersOptions {
  includeArchived?: boolean
}

export interface UsePlayersReturn {
  players: Player[]
  isLoading: boolean
  error: Error | null
  refetch: () => void
}

async function fetchPlayers(includeArchived: boolean): Promise<Player[]> {
  const supabase = supabaseClient()

  let query = supabase
    .from("players")
    .select("id, name, nickname, jersey_number, profile_picture, is_archived")
    .order("name")

  if (!includeArchived) {
    query = query.eq("is_archived", false)
  }

  const { data, error } = await query

  if (error) {
    throw new Error(`Failed to fetch players: ${error.message}`)
  }

  return (data as PlayerRecord[] | null)?.map((player) => ({
    id: player.id,
    name: player.name,
    nickname: player.nickname,
    jerseyNumber: player.jersey_number,
    profilePicture: player.profile_picture,
    isArchived: player.is_archived,
  })) ?? []
}

export function usePlayers(options?: UsePlayersOptions): UsePlayersReturn {
  const includeArchived = options?.includeArchived ?? false

  const query = useQuery({
    queryKey: ["players", { includeArchived }],
    queryFn: () => fetchPlayers(includeArchived),
    staleTime: 1000 * 60,
  })

  return {
    players: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  }
}
