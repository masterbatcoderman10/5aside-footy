"use client"

import { useQuery } from "@tanstack/react-query"

import { supabaseClient } from "@/lib/supabase/client"

interface SeasonRecord {
  id: string
  name: string
  start_date: string
  end_date: string | null
  is_active: boolean | null
}

export interface Season {
  id: string
  name: string
  startDate: string
  endDate: string | null
  isActive: boolean
}

async function fetchSeasons(): Promise<Season[]> {
  const supabase = supabaseClient()

  const { data, error } = await supabase
    .from("seasons")
    .select("id, name, start_date, end_date, is_active")
    .order("start_date", { ascending: false })

  if (error) {
    throw new Error(`Failed to fetch seasons: ${error.message}`)
  }

  return (data as SeasonRecord[] | null)?.map((season) => ({
    id: season.id,
    name: season.name,
    startDate: season.start_date,
    endDate: season.end_date,
    isActive: Boolean(season.is_active),
  })) ?? []
}

export interface UseSeasonsReturn {
  seasons: Season[]
  activeSeason: Season | null
  isLoading: boolean
  error: Error | null
  refetch: () => void
}

export function useSeasons(): UseSeasonsReturn {
  const query = useQuery({
    queryKey: ["seasons"],
    queryFn: fetchSeasons,
    staleTime: 1000 * 60,
  })

  const seasons = query.data ?? []
  const activeSeason = seasons.find((season) => season.isActive) ?? null

  return {
    seasons,
    activeSeason,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  }
}
