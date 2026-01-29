"use client"

import { useQuery } from "@tanstack/react-query"

import { supabaseClient } from "@/lib/supabase/client"
import type { Venue } from "@/types/venue"

interface VenueRecord {
  id: string
  name: string
  location: string | null
  is_active: boolean
  deactivated_at: string | null
}

async function fetchVenues(): Promise<Venue[]> {
  const supabase = supabaseClient()

  const { data, error } = await supabase
    .from("venues")
    .select("id, name, location, is_active, deactivated_at")
    .order("is_active", { ascending: false })
    .order("name")

  if (error) {
    throw new Error(`Failed to fetch venues: ${error.message}`)
  }

  return (data as VenueRecord[] | null)?.map((venue) => ({
    id: venue.id,
    name: venue.name,
    location: venue.location,
    isActive: venue.is_active,
    deactivatedAt: venue.deactivated_at,
  })) ?? []
}

export function useVenues() {
  const query = useQuery({
    queryKey: ["venues"],
    queryFn: fetchVenues,
    staleTime: 1000 * 60,
  })

  return {
    venues: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  }
}
