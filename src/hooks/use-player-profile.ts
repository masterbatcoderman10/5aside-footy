"use client"

import { useQuery } from "@tanstack/react-query"
import { supabaseClient } from "@/lib/supabase/client"

export type PreferredFooting = "left" | "right" | "both"

export interface PlayerProfile {
  id: string
  name: string
  nickname: string | null
  jerseyNumber: number | null
  preferredFooting: PreferredFooting | null
  profilePicture: string | null
}

interface PlayerRecord {
  id: string
  name: string
  nickname: string | null
  jersey_number: number | null
  preferred_footing: PreferredFooting | null
  profile_picture: string | null
}

async function fetchPlayerProfile(playerId: string): Promise<PlayerProfile | null> {
  const supabase = supabaseClient()

  const { data, error } = await supabase
    .from("players")
    .select("id, name, nickname, jersey_number, preferred_footing, profile_picture")
    .eq("id", playerId)
    .single()

  if (error || !data) {
    return null
  }

  const record = data as PlayerRecord

  return {
    id: record.id,
    name: record.name,
    nickname: record.nickname,
    jerseyNumber: record.jersey_number,
    preferredFooting: record.preferred_footing,
    profilePicture: record.profile_picture,
  }
}

export function usePlayerProfile(playerId: string | null) {
  const query = useQuery({
    queryKey: ["playerProfile", playerId],
    queryFn: () => (playerId ? fetchPlayerProfile(playerId) : Promise.resolve(null)),
    enabled: Boolean(playerId),
    staleTime: 1000 * 60 * 5,
  })

  return {
    profile: query.data ?? null,
    isLoading: query.isLoading,
    error: query.error,
  }
}
