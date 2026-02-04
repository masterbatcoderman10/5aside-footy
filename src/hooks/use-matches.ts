"use client"

import { useQuery } from "@tanstack/react-query"

export interface MatchVenue {
  id: string
  name: string
  location: string | null
}

export interface MatchSeason {
  id: string
  name: string | null
}

interface MatchRecord {
  id: string
  match_date: string
  match_time: string
  venue_id: string
  season_id: string
  format: string
  intensity_level: number | null
  opposition_level: number | null
  home_score: number | null
  away_score: number | null
  shareable_link: string | null
  created_at: string
  recorded_by_admin_id: string | null
  attendance_count?: number
  venue?: MatchVenue | null
  season?: MatchSeason | null
}

export interface MatchSummary {
  id: string
  matchDate: string
  matchTime: string
  venueId: string
  seasonId: string
  format: string
  intensityLevel: number | null
  oppositionLevel: number | null
  homeScore: number | null
  awayScore: number | null
  shareableLink: string | null
  createdAt: string
  recordedByAdminId: string | null
  attendanceCount: number
  venue: MatchVenue | null
  season: MatchSeason | null
}

export interface MatchesPagination {
  limit: number
  offset: number
  total: number
  hasMore: boolean
}

export interface UseMatchesOptions {
  seasonId?: string | null
  limit?: number
  offset?: number
}

interface MatchesResponse {
  success: boolean
  data: MatchRecord[]
  pagination: {
    limit: number
    offset: number
    total: number
    has_more: boolean
  }
  season_id: string | null
  error?: string
}

function mapMatch(record: MatchRecord): MatchSummary {
  return {
    id: record.id,
    matchDate: record.match_date,
    matchTime: record.match_time,
    venueId: record.venue_id,
    seasonId: record.season_id,
    format: record.format,
    intensityLevel: record.intensity_level,
    oppositionLevel: record.opposition_level,
    homeScore: record.home_score,
    awayScore: record.away_score,
    shareableLink: record.shareable_link,
    createdAt: record.created_at,
    recordedByAdminId: record.recorded_by_admin_id,
    attendanceCount: record.attendance_count ?? 0,
    venue: record.venue ?? null,
    season: record.season ?? null,
  }
}

async function fetchMatches(options: UseMatchesOptions): Promise<{
  matches: MatchSummary[]
  pagination: MatchesPagination
  seasonId: string | null
}> {
  const params = new URLSearchParams()

  if (options.seasonId) {
    params.set("season_id", options.seasonId)
  }

  if (typeof options.limit === "number") {
    params.set("limit", String(options.limit))
  }

  if (typeof options.offset === "number") {
    params.set("offset", String(options.offset))
  }

  const queryString = params.toString()
  const response = await fetch(`/api/matches${queryString ? `?${queryString}` : ""}`)
  let payload: MatchesResponse | null = null
  try {
    payload = (await response.json()) as MatchesResponse
  } catch {
    payload = null
  }

  if (!response.ok || !payload?.success) {
    const message = payload?.error || "Failed to fetch matches"
    throw new Error(message)
  }

  return {
    matches: payload.data.map(mapMatch),
    pagination: {
      limit: payload.pagination.limit,
      offset: payload.pagination.offset,
      total: payload.pagination.total,
      hasMore: payload.pagination.has_more,
    },
    seasonId: payload.season_id ?? null,
  }
}

export interface UseMatchesReturn {
  matches: MatchSummary[]
  pagination: MatchesPagination | null
  seasonId: string | null
  isLoading: boolean
  error: Error | null
  refetch: () => void
}

export function useMatches(options?: UseMatchesOptions): UseMatchesReturn {
  const resolvedOptions: UseMatchesOptions = {
    seasonId: options?.seasonId ?? null,
    limit: options?.limit,
    offset: options?.offset,
  }

  const query = useQuery({
    queryKey: ["matches", resolvedOptions],
    queryFn: () => fetchMatches(resolvedOptions),
    staleTime: 1000 * 30,
  })

  return {
    matches: query.data?.matches ?? [],
    pagination: query.data?.pagination ?? null,
    seasonId: query.data?.seasonId ?? resolvedOptions.seasonId ?? null,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  }
}
