import { NextRequest, NextResponse } from "next/server"
import { createSupabaseRouteClient } from "@/lib/supabase/server"

interface CreateGoalDetailRequest {
  goalNumber: number
  footUsed?: "left" | "right" | "header"
  description: string
}

interface RouteParams {
  params: Promise<{ id: string }>
}

const VALID_FOOT_VALUES = ["left", "right", "header"] as const

/**
 * POST /api/matches/[id]/stats/goals
 * Create or update goal details for a player's best goal (for GOTM)
 */
export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: matchId } = await params
    const { supabase, applyCookies } = createSupabaseRouteClient(request)

    // Get current user
    const {
      data: { user: authUser },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get the player_id linked to this user
    const { data: userRecord, error: userError } = await supabase
      .from("users")
      .select("player_id")
      .eq("id", authUser.id)
      .single()

    if (userError || !userRecord?.player_id) {
      return NextResponse.json(
        { error: "No player profile found for this user" },
        { status: 403 }
      )
    }

    const playerId = userRecord.player_id

    // Get the player's match stats
    const { data: matchStat, error: matchStatError } = await supabase
      .from("match_stats")
      .select("id, goals")
      .eq("match_id", matchId)
      .eq("player_id", playerId)
      .single()

    if (matchStatError || !matchStat) {
      return NextResponse.json(
        { error: "No stats found for this match. Please submit your stats first." },
        { status: 404 }
      )
    }

    // Parse request body
    const body: CreateGoalDetailRequest = await request.json()

    // Validate goalNumber
    if (typeof body.goalNumber !== "number" || body.goalNumber < 1) {
      return NextResponse.json(
        { error: "goalNumber must be a positive integer" },
        { status: 400 }
      )
    }

    if (body.goalNumber > (matchStat.goals ?? 0)) {
      return NextResponse.json(
        { error: `goalNumber (${body.goalNumber}) cannot exceed your goals count (${matchStat.goals ?? 0})` },
        { status: 400 }
      )
    }

    // Validate description
    if (!body.description || typeof body.description !== "string") {
      return NextResponse.json(
        { error: "description is required" },
        { status: 400 }
      )
    }

    const description = body.description.trim()
    if (description.length < 3) {
      return NextResponse.json(
        { error: "description must be at least 3 characters" },
        { status: 400 }
      )
    }

    // Validate footUsed if provided
    if (body.footUsed !== undefined && !VALID_FOOT_VALUES.includes(body.footUsed)) {
      return NextResponse.json(
        { error: `footUsed must be one of: ${VALID_FOOT_VALUES.join(", ")}` },
        { status: 400 }
      )
    }

    // Check if goal_details already exists for this match_stat
    // NO EDITS: Once goal details are submitted, they cannot be changed
    const { data: existingGoalDetail } = await supabase
      .from("goal_details")
      .select("id")
      .eq("match_stat_id", matchStat.id)
      .single()

    if (existingGoalDetail) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "ALREADY_SUBMITTED",
            message: "Goal details have already been submitted for this match. Stats cannot be edited after submission.",
          },
        },
        { status: 409 }
      )
    }

    // Create new goal detail
    const { data: newGoalDetail, error: insertError } = await supabase
      .from("goal_details")
      .insert({
        match_stat_id: matchStat.id,
        player_id: playerId,
        match_id: matchId,
        goal_number: body.goalNumber,
        foot_used: body.footUsed || null,
        description,
      })
      .select("id")
      .single()

    if (insertError) {
      console.error("Goal detail insert error:", insertError)
      return NextResponse.json(
        { error: "Failed to create goal details" },
        { status: 500 }
      )
    }

    const goalDetailId = newGoalDetail.id

    const response = NextResponse.json({
      success: true,
      goalDetailId,
      message: "Goal details submitted successfully",
    })

    return applyCookies(response)
  } catch (error) {
    console.error("Create goal detail error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

/**
 * GET /api/matches/[id]/stats/goals
 * Get all goal details for GOTM voting for a match
 */
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: matchId } = await params
    const { supabase, applyCookies } = createSupabaseRouteClient(request)

    // Get current user (any authenticated user can view)
    const {
      data: { user: authUser },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get all goal details for this match with player info
    const { data: goalDetails, error: goalDetailsError } = await supabase
      .from("goal_details")
      .select(`
        id,
        goal_number,
        foot_used,
        description,
        created_at,
        player:players(id, name, nickname, profile_picture)
      `)
      .eq("match_id", matchId)

    if (goalDetailsError) {
      console.error("Goal details fetch error:", goalDetailsError)
      return NextResponse.json(
        { error: "Failed to fetch goal details" },
        { status: 500 }
      )
    }

    const goals = (goalDetails || []).map((g) => {
      const playerData = g.player as { id: string; name: string; nickname: string | null; profile_picture: string | null } | null

      return {
        id: g.id,
        goalNumber: g.goal_number,
        footUsed: g.foot_used,
        description: g.description,
        createdAt: g.created_at,
        player: {
          id: playerData?.id,
          name: playerData?.nickname || playerData?.name || "Unknown",
          avatar: playerData?.profile_picture || null,
        },
      }
    })

    const response = NextResponse.json({
      matchId,
      goals,
      totalGoals: goals.length,
    })

    return applyCookies(response)
  } catch (error) {
    console.error("Get goal details error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
