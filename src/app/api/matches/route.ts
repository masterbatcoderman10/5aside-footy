import { NextRequest, NextResponse } from "next/server"
import { createSupabaseRouteClient } from "@/lib/supabase/server"

const VALID_FORMATS = ["5-a-side", "6-a-side", "7-a-side"] as const
type MatchFormat = (typeof VALID_FORMATS)[number]

interface CreateMatchRequest {
  match_date: string
  match_time: string
  venue_id: string
  format: MatchFormat
  intensity_level?: number
  opposition_level?: number
  home_score?: number
  away_score?: number
}

function isValidFormat(format: string): format is MatchFormat {
  return VALID_FORMATS.includes(format as MatchFormat)
}

function isValidLevel(level: unknown): level is number {
  return (
    typeof level === "number" &&
    Number.isInteger(level) &&
    level >= 1 &&
    level <= 5
  )
}

function isValidScore(score: unknown): score is number {
  return typeof score === "number" && Number.isInteger(score) && score >= 0
}

export async function POST(request: NextRequest) {
  try {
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
        { error: "Only admins can create matches" },
        { status: 403 }
      )
    }

    // Parse request body
    const body: CreateMatchRequest = await request.json()
    const {
      match_date,
      match_time,
      venue_id,
      format,
      intensity_level,
      opposition_level,
      home_score,
      away_score,
    } = body

    // Validate required fields
    if (!match_date || !match_time || !venue_id || !format) {
      return NextResponse.json(
        { error: "Missing required fields: match_date, match_time, venue_id, format" },
        { status: 400 }
      )
    }

    // Validate format
    if (!isValidFormat(format)) {
      return NextResponse.json(
        { error: `Invalid format. Must be one of: ${VALID_FORMATS.join(", ")}` },
        { status: 400 }
      )
    }

    // Validate optional fields if provided
    if (intensity_level !== undefined && !isValidLevel(intensity_level)) {
      return NextResponse.json(
        { error: "intensity_level must be an integer between 1 and 5" },
        { status: 400 }
      )
    }

    if (opposition_level !== undefined && !isValidLevel(opposition_level)) {
      return NextResponse.json(
        { error: "opposition_level must be an integer between 1 and 5" },
        { status: 400 }
      )
    }

    if (home_score !== undefined && !isValidScore(home_score)) {
      return NextResponse.json(
        { error: "home_score must be a non-negative integer" },
        { status: 400 }
      )
    }

    if (away_score !== undefined && !isValidScore(away_score)) {
      return NextResponse.json(
        { error: "away_score must be a non-negative integer" },
        { status: 400 }
      )
    }

    // Validate venue exists and is active
    const { data: venue, error: venueError } = await supabase
      .from("venues")
      .select("id, is_active")
      .eq("id", venue_id)
      .single()

    if (venueError || !venue) {
      return NextResponse.json(
        { error: "Venue not found" },
        { status: 400 }
      )
    }

    if (!venue.is_active) {
      return NextResponse.json(
        { error: "Venue is not active" },
        { status: 400 }
      )
    }

    // Get current active season
    const { data: activeSeason, error: seasonError } = await supabase
      .from("seasons")
      .select("id")
      .eq("is_active", true)
      .single()

    if (seasonError || !activeSeason) {
      return NextResponse.json(
        { error: "No active season found. Please create a season first." },
        { status: 400 }
      )
    }

    // Create match
    const { data: match, error: matchError } = await supabase
      .from("matches")
      .insert({
        match_date,
        match_time,
        venue_id,
        format,
        intensity_level: intensity_level ?? null,
        opposition_level: opposition_level ?? null,
        home_score: home_score ?? null,
        away_score: away_score ?? null,
        season_id: activeSeason.id,
        recorded_by_admin_id: authUser.id,
      })
      .select()
      .single()

    if (matchError) {
      console.error("Match creation error:", matchError)
      return NextResponse.json(
        { error: "Failed to create match" },
        { status: 500 }
      )
    }

    const response = NextResponse.json(
      {
        success: true,
        message: "Match created successfully",
        data: match,
      },
      { status: 201 }
    )

    return applyCookies(response)
  } catch (error) {
    console.error("Create match error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { supabase, applyCookies } = createSupabaseRouteClient(request)

    // Get current user (any authenticated user can view)
    const {
      data: { user: authUser },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Parse query parameters with sanitization
    const { searchParams } = new URL(request.url)
    const seasonId = searchParams.get("season_id")
    const rawLimit = parseInt(searchParams.get("limit") ?? "50", 10)
    const rawOffset = parseInt(searchParams.get("offset") ?? "0", 10)

    // Sanitize limit and offset
    const limit = Math.min(Math.max(1, Number.isNaN(rawLimit) ? 50 : rawLimit), 100)
    const offset = Math.max(0, Number.isNaN(rawOffset) ? 0 : rawOffset)

    // Determine which season to query
    let targetSeasonId = seasonId

    if (!targetSeasonId) {
      // Default to current active season
      const { data: activeSeason, error: activeSeasonError } = await supabase
        .from("seasons")
        .select("id")
        .eq("is_active", true)
        .single()

      if (activeSeasonError || !activeSeason) {
        return NextResponse.json(
          { error: "No active season found. Please specify a season_id." },
          { status: 400 }
        )
      }

      targetSeasonId = activeSeason.id
    }

    // Build base query
    const query = supabase
      .from("matches")
      .select(`
        *,
        venue:venues(id, name, location),
        season:seasons(id, name)
      `)
      .is("deleted_at", null)
      .eq("season_id", targetSeasonId)
      .order("match_date", { ascending: false })
      .order("match_time", { ascending: false })
      .range(offset, offset + limit - 1)

    const { data: matches, error: matchesError } = await query

    if (matchesError) {
      console.error("Matches fetch error:", matchesError)
      return NextResponse.json(
        { error: "Failed to fetch matches" },
        { status: 500 }
      )
    }

    // Get attendance counts for all matches
    const matchIds = matches?.map((m) => m.id) ?? []
    let attendanceCounts: Record<string, number> = {}

    if (matchIds.length > 0) {
      const { data: attendanceData, error: attendanceError } = await supabase
        .from("match_attendance")
        .select("match_id")
        .in("match_id", matchIds)
        .eq("attended", true)

      if (attendanceError) {
        console.error("Attendance count query error:", attendanceError)
        return NextResponse.json(
          { error: "Failed to fetch attendance counts" },
          { status: 500 }
        )
      }

      // Count attendance per match
      attendanceCounts = (attendanceData ?? []).reduce(
        (acc, { match_id }) => {
          acc[match_id] = (acc[match_id] || 0) + 1
          return acc
        },
        {} as Record<string, number>
      )
    }

    // Enrich matches with attendance count
    const enrichedMatches = matches?.map((match) => ({
      ...match,
      attendance_count: attendanceCounts[match.id] ?? 0,
    }))

    // Get total count for pagination
    const { count: totalCount, error: countError } = await supabase
      .from("matches")
      .select("*", { count: "exact", head: true })
      .is("deleted_at", null)
      .eq("season_id", targetSeasonId)

    if (countError) {
      console.error("Count query error:", countError)
      return NextResponse.json(
        { error: "Failed to fetch total count" },
        { status: 500 }
      )
    }

    const response = NextResponse.json({
      success: true,
      data: enrichedMatches ?? [],
      pagination: {
        limit,
        offset,
        total: totalCount ?? 0,
        has_more: offset + limit < (totalCount ?? 0),
      },
      season_id: targetSeasonId,
    })

    return applyCookies(response)
  } catch (error) {
    console.error("List matches error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
