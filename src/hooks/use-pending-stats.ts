"use client"

import { useQuery } from "@tanstack/react-query"
import { supabaseClient } from "@/lib/supabase/client"
import { useCurrentUser } from "@/hooks/use-current-user"

export interface PendingStatsMatch {
  id: string
  match_date: string
  venue_name: string
}

export function usePendingStats() {
  const { user } = useCurrentUser()
  const supabase = supabaseClient()

  return useQuery({
    queryKey: ["pendingStats", user?.id],
    queryFn: async (): Promise<PendingStatsMatch[]> => {
      if (!user?.playerId) return []

      // First, get match IDs where the player has already submitted stats
      const { data: submittedStats } = await supabase
        .from("match_stats")
        .select("match_id")
        .eq("player_id", user.playerId)

      const submittedMatchIds = (submittedStats ?? []).map((s) => s.match_id)

      // Build query for attended matches
      let query = supabase
        .from("match_attendance")
        .select(`
          match_id,
          matches!inner(
            match_date,
            venues!inner(name)
          )
        `)
        .eq("player_id", user.playerId)
        .eq("attended", true)
        .order("match_id", { ascending: false })
        .limit(5)

      // Exclude matches where stats have already been submitted
      if (submittedMatchIds.length > 0) {
        query = query.not("match_id", "in", `(${submittedMatchIds.join(",")})`)
      }

      const { data, error } = await query

      if (error) {
        console.error("Error fetching pending stats:", error)
        return []
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (data ?? []).map((item: any) => ({
        id: item.match_id,
        match_date: item.matches?.match_date ?? "",
        venue_name: item.matches?.venues?.name ?? "Unknown",
      }))
    },
    enabled: !!user?.playerId,
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}
