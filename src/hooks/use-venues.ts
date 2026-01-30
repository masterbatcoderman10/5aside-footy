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

interface UseVenuesOptions {
  activeOnly?: boolean
}

async function fetchVenues(options?: UseVenuesOptions): Promise<Venue[]> {
  const supabase = supabaseClient()

  let query = supabase
    .from("venues")
    .select("id, name, location, is_active, deactivated_at")

  if (options?.activeOnly) {
    query = query.eq("is_active", true)
  }

  const { data, error } = await query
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

interface UseVenuesReturn {
  venues: Venue[]
  isLoading: boolean
  error: Error | null
  refetch: () => void
}

export function useVenues(options?: UseVenuesOptions): UseVenuesReturn {
  const query = useQuery({
    queryKey: ["venues", options?.activeOnly],
    queryFn: () => fetchVenues(options),
    staleTime: 1000 * 60,
  })

  return {
    venues: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  }
}
