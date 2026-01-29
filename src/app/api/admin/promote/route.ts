import { NextRequest, NextResponse } from "next/server"
import { createSupabaseRouteClient } from "@/lib/supabase/server"

const MAX_ADMINS = 2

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

    // Check if user is super admin
    const { data: currentUser, error: userError } = await supabase
      .from("users")
      .select("role")
      .eq("id", authUser.id)
      .single()

    if (userError || !currentUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    if (currentUser.role !== "super_admin") {
      return NextResponse.json(
        { error: "Only super admins can promote players" },
        { status: 403 }
      )
    }

    // Get request body
    const body = await request.json()
    const { playerId } = body

    if (!playerId) {
      return NextResponse.json(
        { error: "playerId is required" },
        { status: 400 }
      )
    }

    // Find the player's user ID
    const { data: playerUser, error: playerUserError } = await supabase
      .from("users")
      .select("id, role, player_id")
      .eq("player_id", playerId)
      .single()

    if (playerUserError || !playerUser) {
      return NextResponse.json(
        { error: "Player user not found" },
        { status: 404 }
      )
    }

    // Check if player is already admin or super admin
    if (playerUser.role === "admin" || playerUser.role === "super_admin") {
      return NextResponse.json(
        { error: "User is already an admin" },
        { status: 400 }
      )
    }

    // Check current admin count
    const { data: admins, error: adminsError } = await supabase
      .from("users")
      .select("id, role")
      .in("role", ["admin", "super_admin"])

    if (adminsError) {
      return NextResponse.json(
        { error: "Failed to check admin count" },
        { status: 500 }
      )
    }

    const currentAdminCount = admins?.filter((u) => u.role === "admin").length || 0

    if (currentAdminCount >= MAX_ADMINS) {
      return NextResponse.json(
        {
          error: `Maximum of ${MAX_ADMINS} admins reached`,
          currentCount: currentAdminCount,
          maxAdmins: MAX_ADMINS,
        },
        { status: 400 }
      )
    }

    // Promote player to admin
    const { error: updateError } = await supabase
      .from("users")
      .update({ role: "admin" })
      .eq("id", playerUser.id)

    if (updateError) {
      return NextResponse.json(
        { error: "Failed to promote player" },
        { status: 500 }
      )
    }

    const response = NextResponse.json(
      {
        success: true,
        message: "Player promoted to admin",
        data: {
          userId: playerUser.id,
          playerId,
        },
      },
      { status: 200 }
    )

    return applyCookies(response)
  } catch (error) {
    console.error("Promote error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
