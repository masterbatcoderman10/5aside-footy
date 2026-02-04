import { NextRequest, NextResponse } from "next/server"
import { createSupabaseRouteClient } from "@/lib/supabase/server"

// Valid position strings matching the pitch zones
const VALID_POSITIONS = [
  "Left Forward",
  "Center Forward",
  "Right Forward",
  "Left Mid",
  "Center Mid",
  "Right Mid",
  "Left Defense",
  "Center Defense",
  "Right Defense",
  "Goalie",
] as const

type ValidPosition = (typeof VALID_POSITIONS)[number]

interface UpdateStatsRequest {
  goals?: number
  assists?: number
  positions?: string[]
}

interface RouteParams {
  params: Promise<{ id: string; playerId: string }>
}

function isValidPosition(position: string): position is ValidPosition {
  return VALID_POSITIONS.includes(position as ValidPosition)
}

function validatePositions(positions: unknown): { valid: boolean; error?: string } {
  if (!Array.isArray(positions)) {
    return { valid: false, error: "positions must be an array" }
  }
  if (positions.length === 0) {
    return { valid: false, error: "At least one position is required" }
  }
  for (const pos of positions) {
    if (typeof pos !== "string" || !isValidPosition(pos)) {
      return { valid: false, error: `Invalid position: ${pos}. Valid positions are: ${VALID_POSITIONS.join(", ")}` }
    }
  }
  return { valid: true }
}

/**
 * PATCH /api/matches/[id]/stats/[playerId]
 * Admin-only endpoint to update a player's stats
 */
export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: matchId, playerId } = await params
    const { supabase, applyCookies } = createSupabaseRouteClient(request)

    // Get current user
    const {
      data: { user: authUser },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Check if user is admin or super_admin
    const { data: currentUser, error: userError } = await supabase
      .from("users")
      .select("role")
      .eq("id", authUser.id)
      .single()

    if (userError || !currentUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    if (currentUser.role !== "admin" && currentUser.role !== "super_admin") {
      return NextResponse.json(
        { error: "Only admins can update player stats" },
        { status: 403 }
      )
    }

    // Check if match exists
    const { data: match, error: matchError } = await supabase
      .from("matches")
      .select("home_score, away_score")
      .eq("id", matchId)
      .is("deleted_at", null)
      .single()

    if (matchError || !match) {
      return NextResponse.json({ error: "Match not found" }, { status: 404 })
    }

    // Check if player exists
    const { data: player, error: playerError } = await supabase
      .from("players")
      .select("id")
      .eq("id", playerId)
      .single()

    if (playerError || !player) {
      return NextResponse.json({ error: "Player not found" }, { status: 404 })
    }

    // Check if player attended the match
    const { data: attendance, error: attendanceError } = await supabase
      .from("match_attendance")
      .select("id")
      .eq("match_id", matchId)
      .eq("player_id", playerId)
      .eq("attended", true)
      .single()

    if (attendanceError || !attendance) {
      return NextResponse.json(
        { error: "Player did not attend this match" },
        { status: 400 }
      )
    }

    // Parse request body
    const body: UpdateStatsRequest = await request.json()

    // Build update object
    const updateData: Record<string, unknown> = {
      recorded_by_admin_id: authUser.id,
    }

    if (body.goals !== undefined) {
      if (typeof body.goals !== "number" || body.goals < 0) {
        return NextResponse.json(
          { error: "goals must be a non-negative integer" },
          { status: 400 }
        )
      }
      updateData.goals = body.goals
    }

    if (body.assists !== undefined) {
      if (typeof body.assists !== "number" || body.assists < 0) {
        return NextResponse.json(
          { error: "assists must be a non-negative integer" },
          { status: 400 }
        )
      }
      updateData.assists = body.assists
    }

    if (body.positions !== undefined) {
      const positionValidation = validatePositions(body.positions)
      if (!positionValidation.valid) {
        return NextResponse.json(
          { error: positionValidation.error },
          { status: 400 }
        )
      }
      updateData.positions = body.positions
    }

    // If updating goals, validate total doesn't exceed match score
    if (body.goals !== undefined) {
      // Get current stats for this match (excluding the player being updated)
      const { data: currentStats, error: statsQueryError } = await supabase
        .from("match_stats")
        .select("goals, player_id")
        .eq("match_id", matchId)

      if (statsQueryError) {
        console.error("Stats query error:", statsQueryError)
        return NextResponse.json(
          { error: "Failed to validate goal count" },
          { status: 500 }
        )
      }

      // Calculate total excluding the player being updated
      const otherPlayersGoals = (currentStats || [])
        .filter((s) => s.player_id !== playerId)
        .reduce((sum, s) => sum + (s.goals || 0), 0)

      const newTotalGoals = otherPlayersGoals + body.goals
      const matchHomeScore = match.home_score || 0

      // BLOCKING: Reject if total goals exceed match score
      if (newTotalGoals > matchHomeScore) {
        return NextResponse.json(
          {
            success: false,
            error: {
              code: "GOALS_EXCEED_MATCH_SCORE",
              message: `Total reported goals (${newTotalGoals}) would exceed match score (${matchHomeScore}). Please adjust the goal count.`,
              details: {
                totalReportedGoals: otherPlayersGoals,
                matchHomeScore,
                yourGoals: body.goals,
              },
            },
          },
          { status: 400 }
        )
      }
    }

    // Check if stats exist for this player
    const { data: existingStats } = await supabase
      .from("match_stats")
      .select("id")
      .eq("match_id", matchId)
      .eq("player_id", playerId)
      .single()

    let matchStatId: string

    if (existingStats) {
      // Update existing stats
      const { data: updatedStats, error: updateError } = await supabase
        .from("match_stats")
        .update(updateData)
        .eq("id", existingStats.id)
        .select("id")
        .single()

      if (updateError) {
        console.error("Stats update error:", updateError)
        return NextResponse.json(
          { error: "Failed to update stats" },
          { status: 500 }
        )
      }

      matchStatId = updatedStats.id
    } else {
      // Create new stats (admin creating on behalf of player)
      if (body.goals === undefined || body.assists === undefined || body.positions === undefined) {
        return NextResponse.json(
          { error: "goals, assists, and positions are required when creating new stats" },
          { status: 400 }
        )
      }

      const { data: newStats, error: insertError } = await supabase
        .from("match_stats")
        .insert({
          match_id: matchId,
          player_id: playerId,
          goals: body.goals,
          assists: body.assists,
          positions: body.positions,
          recorded_by_admin_id: authUser.id,
        })
        .select("id")
        .single()

      if (insertError) {
        console.error("Stats insert error:", insertError)

        // Check for unique constraint violation
        if (insertError.code === "23505") {
          // Race condition: stats were created after our check
          // Just return success and let them try again
          return NextResponse.json(
            { error: "Stats were just created by another process. Please try again." },
            { status: 409 }
          )
        }

        return NextResponse.json(
          { error: "Failed to create stats" },
          { status: 500 }
        )
      }

      matchStatId = newStats.id
    }

    const response = NextResponse.json({
      success: true,
      matchStatId,
      message: existingStats ? "Stats updated successfully" : "Stats created successfully",
    })

    return applyCookies(response)
  } catch (error) {
    console.error("Update stats error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

/**
 * GET /api/matches/[id]/stats/[playerId]
 * Get stats for a specific player in a match
 */
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: matchId, playerId } = await params
    const { supabase, applyCookies } = createSupabaseRouteClient(request)

    // Get current user (any authenticated user can view)
    const {
      data: { user: authUser },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get player details
    const { data: player, error: playerError } = await supabase
      .from("players")
      .select("id, name, nickname, profile_picture")
      .eq("id", playerId)
      .single()

    if (playerError || !player) {
      return NextResponse.json({ error: "Player not found" }, { status: 404 })
    }

    // Get stats for this player in this match
    const { data: stats, error: statsError } = await supabase
      .from("match_stats")
      .select(`
        id,
        goals,
        assists,
        positions,
        created_at,
        goal_details(
          goal_number,
          foot_used,
          description
        )
      `)
      .eq("match_id", matchId)
      .eq("player_id", playerId)
      .single()

    if (statsError && statsError.code !== "PGRST116") {
      console.error("Stats fetch error:", statsError)
      return NextResponse.json(
        { error: "Failed to fetch stats" },
        { status: 500 }
      )
    }

    const goalDetails = stats?.goal_details?.[0] as { goal_number: number; foot_used: string | null; description: string } | undefined

    const response = NextResponse.json({
      playerId,
      playerName: player.nickname || player.name,
      playerAvatar: player.profile_picture,
      hasSubmitted: !!stats,
      stats: stats
        ? {
            goals: stats.goals,
            assists: stats.assists,
            positions: stats.positions,
            submittedAt: stats.created_at,
            bestGoal: goalDetails
              ? {
                  goalNumber: goalDetails.goal_number,
                  footUsed: goalDetails.foot_used,
                  description: goalDetails.description,
                }
              : undefined,
          }
        : null,
    })

    return applyCookies(response)
  } catch (error) {
    console.error("Get player stats error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
