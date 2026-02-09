import { NextRequest, NextResponse } from "next/server"
import { createSupabaseRouteClient } from "@/lib/supabase/server"
import { createBulkNotifications } from "@/lib/notifications"

interface AttendanceItem {
  playerId: string
  team: "home" | "away"
}

interface RecordAttendanceRequest {
  player_ids?: string[] // Old format (backward compatible)
  attendance?: AttendanceItem[] // New format with team assignment
}

interface RouteParams {
  params: Promise<{ id: string }>
}

// Valid team values
const VALID_TEAMS = ["home", "away"] as const

type ValidTeam = (typeof VALID_TEAMS)[number]

function isValidTeam(team: string): team is ValidTeam {
  return VALID_TEAMS.includes(team as ValidTeam)
}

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
        { error: "Only admins can record attendance" },
        { status: 403 }
      )
    }

    // Check if match exists and is not deleted
    const { data: match, error: matchError } = await supabase
      .from("matches")
      .select("id")
      .eq("id", matchId)
      .is("deleted_at", null)
      .single()

    if (matchError || !match) {
      return NextResponse.json({ error: "Match not found" }, { status: 404 })
    }

    // Parse request body
    const body: RecordAttendanceRequest = await request.json()

    // Handle both old and new formats
    let attendanceItems: AttendanceItem[] = []

    // New format: attendance array with team assignments
    if (body.attendance !== undefined) {
      if (!Array.isArray(body.attendance)) {
        return NextResponse.json(
          { error: "attendance must be an array" },
          { status: 400 }
        )
      }

      // Validate team values
      for (const item of body.attendance) {
        if (!item.playerId || typeof item.playerId !== "string") {
          return NextResponse.json(
            { error: "Each attendance item must have a valid playerId" },
            { status: 400 }
          )
        }

        if (item.team !== undefined && !isValidTeam(item.team)) {
          return NextResponse.json(
            { error: `Invalid team value: ${item.team}. Must be 'home' or 'away'` },
            { status: 400 }
          )
        }
      }

      attendanceItems = body.attendance
    }
    // Old format: player_ids array (backward compatible)
    else if (body.player_ids !== undefined) {
      if (!Array.isArray(body.player_ids)) {
        return NextResponse.json(
          { error: "player_ids must be an array" },
          { status: 400 }
        )
      }

      // Convert old format to new format (no team assignment)
      attendanceItems = body.player_ids.map((playerId) => ({
        playerId,
        team: null as unknown as "home" | "away", // No team in old format
      }))
    } else {
      return NextResponse.json(
        { error: "Request must include either 'attendance' or 'player_ids'" },
        { status: 400 }
      )
    }

    // Remove duplicates (keep first occurrence)
    const seenPlayerIds = new Set<string>()
    const uniqueAttendanceItems = attendanceItems.filter((item) => {
      if (seenPlayerIds.has(item.playerId)) {
        return false
      }
      seenPlayerIds.add(item.playerId)
      return true
    })

    const uniquePlayerIds = uniqueAttendanceItems.map((item) => item.playerId)

    // Validate all player_ids exist and are not archived (even for empty array)
    if (uniquePlayerIds.length > 0) {
      const { data: validPlayers, error: playersError } = await supabase
        .from("players")
        .select("id")
        .in("id", uniquePlayerIds)
        .or("is_archived.is.null,is_archived.eq.false")

      if (playersError) {
        console.error("Players validation error:", playersError)
        return NextResponse.json(
          { error: "Failed to validate players" },
          { status: 500 }
        )
      }

      const validPlayerIds = new Set(validPlayers?.map((p) => p.id) ?? [])
      const invalidPlayerIds = uniquePlayerIds.filter((id) => !validPlayerIds.has(id))

      if (invalidPlayerIds.length > 0) {
        return NextResponse.json(
          {
            error: "Some player IDs are invalid or archived",
            invalid_player_ids: invalidPlayerIds,
          },
          { status: 400 }
        )
      }
    }

    // Use upsert strategy: delete players not in the new list, upsert the rest
    // First, get current attendance to determine what to delete
    const { data: currentAttendance } = await supabase
      .from("match_attendance")
      .select("player_id")
      .eq("match_id", matchId)

    const currentPlayerIds = new Set(currentAttendance?.map((a) => a.player_id) ?? [])
    const newPlayerIdsSet = new Set(uniquePlayerIds)

    // Find players to remove (in current but not in new list)
    const playersToRemove = [...currentPlayerIds].filter((id) => !newPlayerIdsSet.has(id))

    // Remove players no longer in attendance (only if there are any)
    if (playersToRemove.length > 0) {
      const { error: removeError } = await supabase
        .from("match_attendance")
        .delete()
        .eq("match_id", matchId)
        .in("player_id", playersToRemove)

      if (removeError) {
        console.error("Attendance remove error:", removeError)
        return NextResponse.json(
          { error: "Failed to update attendance" },
          { status: 500 }
        )
      }
    }

    // Upsert attendance records for the new list (using composite key conflict resolution)
    let upsertedRecords: Array<{ id: string; player_id: string }> = []
    if (uniqueAttendanceItems.length > 0) {
      const attendanceRecords = uniqueAttendanceItems.map((item) => ({
        match_id: matchId,
        player_id: item.playerId,
        attended: true,
        team: item.team, // NEW: Include team assignment
      }))

      const { data: upsertData, error: upsertError } = await supabase
        .from("match_attendance")
        .upsert(attendanceRecords, {
          onConflict: "match_id,player_id",
          ignoreDuplicates: false, // Update existing records
        })
        .select()

      if (upsertError) {
        console.error("Attendance upsert error:", upsertError)
        return NextResponse.json(
          { error: "Failed to record attendance" },
          { status: 500 }
        )
      }

      upsertedRecords = upsertData ?? []

      // Create notifications for attending players
      const { data: matchWithVenue, error: matchError } = await supabase
        .from("matches")
        .select(`
          match_date,
          venue:venues(name)
        `)
        .eq("id", matchId)
        .single()

      if (matchError) {
        console.error("Failed to fetch match details for notifications:", matchError)
      } else if (matchWithVenue) {
        // Get user_ids from users table by player_id
        const { data: users, error: usersError } = await supabase
          .from("users")
          .select("id")
          .in("player_id", uniquePlayerIds)

        if (!usersError && users) {
          const notifications = users
            .map((user) => user.id)
            .filter((userId): userId is string => userId !== null)
            .map((userId) => ({
              userId,
              type: "match_recorded" as const,
              title: "New match recorded!",
              message: `Match at ${matchWithVenue.venue?.name || "Unknown venue"} - Submit your stats`,
              matchId,
              link: `/matches/${matchId}/stats/submit`,
            }))

          if (notifications.length > 0) {
            const result = await createBulkNotifications(supabase, notifications)
            if (!result.success) {
              console.error("Failed to create notifications:", result.error)
            }
          }
        }
      }
    }

    const response = NextResponse.json({
      success: true,
      message: uniqueAttendanceItems.length === 0 ? "Attendance cleared" : "Attendance recorded successfully",
      data: {
        count: upsertedRecords.length,
        player_ids: uniquePlayerIds,
        attendance: uniqueAttendanceItems,
      },
    })

    return applyCookies(response)
  } catch (error) {
    console.error("Record attendance error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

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

    // Check if match exists and is not deleted
    const { data: match, error: matchError } = await supabase
      .from("matches")
      .select("id")
      .eq("id", matchId)
      .is("deleted_at", null)
      .single()

    if (matchError || !match) {
      return NextResponse.json({ error: "Match not found" }, { status: 404 })
    }

    // Get attendance with player details
    const { data: attendance, error: attendanceError } = await supabase
      .from("match_attendance")
      .select(`
        id,
        attended,
        team,
        player:players(id, name, nickname, profile_picture)
      `)
      .eq("match_id", matchId)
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
        match_id: matchId,
        count: attendance?.length ?? 0,
        attendees: attendance ?? [],
      },
    })

    return applyCookies(response)
  } catch (error) {
    console.error("Get attendance error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
