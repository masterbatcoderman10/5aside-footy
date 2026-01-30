import { NextRequest, NextResponse } from "next/server"
import { createSupabaseRouteClient } from "@/lib/supabase/server"

const VALID_FORMATS = ["5-a-side", "6-a-side", "7-a-side"] as const
type MatchFormat = (typeof VALID_FORMATS)[number]

interface UpdateMatchRequest {
  match_date?: string
  match_time?: string
  venue_id?: string
  format?: MatchFormat
  intensity_level?: number | null
  opposition_level?: number | null
  home_score?: number | null
  away_score?: number | null
}

function isValidFormat(format: string): format is MatchFormat {
  return VALID_FORMATS.includes(format as MatchFormat)
}

function isValidLevel(level: unknown): boolean {
  return level === null || (typeof level === "number" && level >= 1 && level <= 5)
}

function isValidScore(score: unknown): boolean {
  return score === null || (typeof score === "number" && score >= 0)
}

interface RouteParams {
  params: Promise<{ id: string }>
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params
    const { supabase, applyCookies } = createSupabaseRouteClient(request)

    // Get current user (any authenticated user can view)
    const {
      data: { user: authUser },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get match with venue details
    const { data: match, error: matchError } = await supabase
      .from("matches")
      .select(`
        *,
        venue:venues(id, name, location),
        season:seasons(id, name)
      `)
      .eq("id", id)
      .is("deleted_at", null)
      .single()

    if (matchError || !match) {
      return NextResponse.json({ error: "Match not found" }, { status: 404 })
    }

    // Get attendance list with player details
    const { data: attendance, error: attendanceError } = await supabase
      .from("match_attendance")
      .select(`
        id,
        attended,
        player:players(id, name, nickname, profile_picture)
      `)
      .eq("match_id", id)
      .eq("attended", true)

    if (attendanceError) {
      console.error("Attendance fetch error:", attendanceError)
      return NextResponse.json(
        { error: "Failed to fetch attendance" },
        { status: 500 }
      )
    }

    const response = NextResponse.json({
      success: true,
      data: {
        ...match,
        attendance_count: attendance?.length ?? 0,
        attendees: attendance ?? [],
      },
    })

    return applyCookies(response)
  } catch (error) {
    console.error("Get match error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params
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
        { error: "Only admins can update matches" },
        { status: 403 }
      )
    }

    // Check if match exists and is not deleted
    const { data: existingMatch, error: existingMatchError } = await supabase
      .from("matches")
      .select("id")
      .eq("id", id)
      .is("deleted_at", null)
      .single()

    if (existingMatchError || !existingMatch) {
      return NextResponse.json({ error: "Match not found" }, { status: 404 })
    }

    // Parse request body
    const body: UpdateMatchRequest = await request.json()

    // Build update object with only provided fields
    const updateData: Record<string, unknown> = {}

    if (body.match_date !== undefined) {
      updateData.match_date = body.match_date
    }

    if (body.match_time !== undefined) {
      updateData.match_time = body.match_time
    }

    if (body.venue_id !== undefined) {
      // Validate venue exists and is active
      const { data: venue, error: venueError } = await supabase
        .from("venues")
        .select("id, is_active")
        .eq("id", body.venue_id)
        .single()

      if (venueError || !venue) {
        return NextResponse.json({ error: "Venue not found" }, { status: 400 })
      }

      if (!venue.is_active) {
        return NextResponse.json(
          { error: "Venue is not active" },
          { status: 400 }
        )
      }

      updateData.venue_id = body.venue_id
    }

    if (body.format !== undefined) {
      if (!isValidFormat(body.format)) {
        return NextResponse.json(
          { error: `Invalid format. Must be one of: ${VALID_FORMATS.join(", ")}` },
          { status: 400 }
        )
      }
      updateData.format = body.format
    }

    if (body.intensity_level !== undefined) {
      if (!isValidLevel(body.intensity_level)) {
        return NextResponse.json(
          { error: "intensity_level must be an integer between 1 and 5, or null" },
          { status: 400 }
        )
      }
      updateData.intensity_level = body.intensity_level
    }

    if (body.opposition_level !== undefined) {
      if (!isValidLevel(body.opposition_level)) {
        return NextResponse.json(
          { error: "opposition_level must be an integer between 1 and 5, or null" },
          { status: 400 }
        )
      }
      updateData.opposition_level = body.opposition_level
    }

    if (body.home_score !== undefined) {
      if (!isValidScore(body.home_score)) {
        return NextResponse.json(
          { error: "home_score must be a non-negative integer, or null" },
          { status: 400 }
        )
      }
      updateData.home_score = body.home_score
    }

    if (body.away_score !== undefined) {
      if (!isValidScore(body.away_score)) {
        return NextResponse.json(
          { error: "away_score must be a non-negative integer, or null" },
          { status: 400 }
        )
      }
      updateData.away_score = body.away_score
    }

    // Check if there's anything to update
    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        { error: "No valid fields to update" },
        { status: 400 }
      )
    }

    // Update match
    const { data: match, error: matchError } = await supabase
      .from("matches")
      .update(updateData)
      .eq("id", id)
      .select()
      .single()

    if (matchError) {
      console.error("Match update error:", matchError)
      return NextResponse.json(
        { error: "Failed to update match" },
        { status: 500 }
      )
    }

    const response = NextResponse.json({
      success: true,
      message: "Match updated successfully",
      data: match,
    })

    return applyCookies(response)
  } catch (error) {
    console.error("Update match error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params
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
        { error: "Only admins can delete matches" },
        { status: 403 }
      )
    }

    // Check if match exists and is not already deleted
    const { data: existingMatch, error: existingMatchError } = await supabase
      .from("matches")
      .select("id")
      .eq("id", id)
      .is("deleted_at", null)
      .single()

    if (existingMatchError || !existingMatch) {
      return NextResponse.json({ error: "Match not found" }, { status: 404 })
    }

    // Soft delete by setting deleted_at
    const { error: deleteError } = await supabase
      .from("matches")
      .update({ deleted_at: new Date().toISOString() })
      .eq("id", id)

    if (deleteError) {
      console.error("Match delete error:", deleteError)
      return NextResponse.json(
        { error: "Failed to delete match" },
        { status: 500 }
      )
    }

    const response = NextResponse.json({
      success: true,
      message: "Match deleted successfully",
    })

    return applyCookies(response)
  } catch (error) {
    console.error("Delete match error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
