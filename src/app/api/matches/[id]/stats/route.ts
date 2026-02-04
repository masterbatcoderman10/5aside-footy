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

interface SubmitStatsRequest {
  goals: number
  assists: number
  positions: string[]
  bestGoal?: {
    goalNumber: number
    footUsed?: "left" | "right" | "header"
    description: string
  }
}

interface RouteParams {
  params: Promise<{ id: string }>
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
 * POST /api/matches/[id]/stats
 * Submit player's own stats for a match they attended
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
        {
          success: false,
          error: {
            code: "NOT_ATTENDED",
            message: "No player profile found for this user",
          },
        },
        { status: 403 }
      )
    }

    const playerId = userRecord.player_id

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
        {
          success: false,
          error: {
            code: "NOT_ATTENDED",
            message: "You did not attend this match",
          },
        },
        { status: 403 }
      )
    }

    // Check if player already submitted stats
    const { data: existingStats } = await supabase
      .from("match_stats")
      .select("id")
      .eq("match_id", matchId)
      .eq("player_id", playerId)
      .single()

    if (existingStats) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "ALREADY_SUBMITTED",
            message: "Stats have already been submitted for this match. Stats cannot be edited after submission.",
          },
        },
        { status: 409 }
      )
    }

    // Get match details for goal validation
    const { data: match, error: matchError } = await supabase
      .from("matches")
      .select("home_score, away_score")
      .eq("id", matchId)
      .is("deleted_at", null)
      .single()

    if (matchError || !match) {
      return NextResponse.json({ error: "Match not found" }, { status: 404 })
    }

    // Parse request body
    const body: SubmitStatsRequest = await request.json()

    // Validate goals and assists
    if (typeof body.goals !== "number" || body.goals < 0) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "INVALID_INPUT",
            message: "goals must be a non-negative integer",
          },
        },
        { status: 400 }
      )
    }

    if (typeof body.assists !== "number" || body.assists < 0) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "INVALID_INPUT",
            message: "assists must be a non-negative integer",
          },
        },
        { status: 400 }
      )
    }

    // Validate positions
    const positionValidation = validatePositions(body.positions)
    if (!positionValidation.valid) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "INVALID_POSITIONS",
            message: positionValidation.error,
          },
        },
        { status: 400 }
      )
    }

    // Validate best goal is provided when goals >= 1
    if (body.goals >= 1) {
      if (!body.bestGoal) {
        return NextResponse.json(
          {
            success: false,
            error: {
              code: "MISSING_BEST_GOAL",
              message: "Best goal description is required when goals >= 1",
            },
          },
          { status: 400 }
        )
      }

      if (!body.bestGoal.description || body.bestGoal.description.trim().length < 3) {
        return NextResponse.json(
          {
            success: false,
            error: {
              code: "MISSING_BEST_GOAL",
              message: "Best goal description must be at least 3 characters",
            },
          },
          { status: 400 }
        )
      }

      if (body.bestGoal.goalNumber < 1 || body.bestGoal.goalNumber > body.goals) {
        return NextResponse.json(
          {
            success: false,
            error: {
              code: "INVALID_INPUT",
              message: "goalNumber must be between 1 and the number of goals scored",
            },
          },
          { status: 400 }
        )
      }
    }

    // Get current total reported goals for this match
    const { data: currentStats, error: statsQueryError } = await supabase
      .from("match_stats")
      .select("goals")
      .eq("match_id", matchId)

    if (statsQueryError) {
      console.error("Stats query error:", statsQueryError)
      return NextResponse.json(
        { error: "Failed to validate goal count" },
        { status: 500 }
      )
    }

    const currentTotalGoals = (currentStats || []).reduce((sum, s) => sum + (s.goals || 0), 0)
    const newTotalGoals = currentTotalGoals + body.goals
    const matchHomeScore = match.home_score || 0

    // BLOCKING: Reject if total goals exceed match score
    if (newTotalGoals > matchHomeScore) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "GOALS_EXCEED_MATCH_SCORE",
            message: `Total reported goals (${newTotalGoals}) would exceed match score (${matchHomeScore}). Please adjust your goal count.`,
            details: {
              totalReportedGoals: currentTotalGoals,
              matchHomeScore,
              yourGoals: body.goals,
            },
          },
        },
        { status: 400 }
      )
    }

    // Create match_stats record
    const { data: matchStat, error: insertError } = await supabase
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
      console.error("Match stats insert error:", insertError)
      return NextResponse.json(
        { error: "Failed to save stats" },
        { status: 500 }
      )
    }

    // Create goal_details record if goals >= 1
    if (body.goals >= 1 && body.bestGoal) {
      const { error: goalDetailsError } = await supabase
        .from("goal_details")
        .insert({
          match_stat_id: matchStat.id,
          player_id: playerId,
          match_id: matchId,
          goal_number: body.bestGoal.goalNumber,
          foot_used: body.bestGoal.footUsed || null,
          description: body.bestGoal.description.trim(),
        })

      if (goalDetailsError) {
        console.error("Goal details insert error:", goalDetailsError)
        // Don't fail the whole request, stats are saved
      }
    }

    const response = NextResponse.json({
      success: true,
      matchStatId: matchStat.id,
    })

    return applyCookies(response)
  } catch (error) {
    console.error("Submit stats error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

/**
 * GET /api/matches/[id]/stats
 * Get all stats for a match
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

    // Get match details
    const { data: match, error: matchError } = await supabase
      .from("matches")
      .select("id, home_score, away_score")
      .eq("id", matchId)
      .is("deleted_at", null)
      .single()

    if (matchError || !match) {
      return NextResponse.json({ error: "Match not found" }, { status: 404 })
    }

    // Get all attending players
    const { data: attendees, error: attendeesError } = await supabase
      .from("match_attendance")
      .select(`
        player_id,
        player:players(id, name, nickname, profile_picture)
      `)
      .eq("match_id", matchId)
      .eq("attended", true)

    if (attendeesError) {
      console.error("Attendees fetch error:", attendeesError)
      return NextResponse.json(
        { error: "Failed to fetch attendees" },
        { status: 500 }
      )
    }

    // Get all stats for this match
    const { data: stats, error: statsError } = await supabase
      .from("match_stats")
      .select(`
        id,
        player_id,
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

    if (statsError) {
      console.error("Stats fetch error:", statsError)
      return NextResponse.json(
        { error: "Failed to fetch stats" },
        { status: 500 }
      )
    }

    // Build stats map for quick lookup
    const statsMap = new Map(stats?.map((s) => [s.player_id, s]) || [])

    // Calculate totals
    const totalReportedGoals = (stats || []).reduce((sum, s) => sum + (s.goals || 0), 0)
    const matchHomeScore = match.home_score || 0
    const remainingGoalsToReport = Math.max(0, matchHomeScore - totalReportedGoals)

    // Build response with all attendees and their stats
    const playerStats = (attendees || []).map((a) => {
      const playerData = a.player as { id: string; name: string; nickname: string | null; profile_picture: string | null } | null
      const stat = statsMap.get(a.player_id)
      const goalDetails = stat?.goal_details?.[0] as { goal_number: number; foot_used: string | null; description: string } | undefined

      return {
        playerId: a.player_id,
        playerName: playerData?.nickname || playerData?.name || "Unknown",
        playerAvatar: playerData?.profile_picture || null,
        goals: stat?.goals || 0,
        assists: stat?.assists || 0,
        positions: stat?.positions || [],
        hasSubmitted: !!stat,
        submittedAt: stat?.created_at || null,
        bestGoal: goalDetails
          ? {
              goalNumber: goalDetails.goal_number,
              footUsed: goalDetails.foot_used,
              description: goalDetails.description,
            }
          : undefined,
      }
    })

    const response = NextResponse.json({
      matchId,
      homeScore: match.home_score,
      awayScore: match.away_score,
      totalReportedGoals,
      remainingGoalsToReport,
      stats: playerStats,
    })

    return applyCookies(response)
  } catch (error) {
    console.error("Get stats error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
