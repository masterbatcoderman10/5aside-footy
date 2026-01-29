import { NextRequest, NextResponse } from "next/server"
import { createSupabaseRouteClient } from "@/lib/supabase/server"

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
        { error: "Only super admins can demote admins" },
        { status: 403 }
      )
    }

    // Get request body
    const body = await request.json()
    const { userId } = body

    if (!userId) {
      return NextResponse.json(
        { error: "userId is required" },
        { status: 400 }
      )
    }

    // Find the user to demote
    const { data: userToDemote, error: userLookupError } = await supabase
      .from("users")
      .select("id, role, player_id")
      .eq("id", userId)
      .single()

    if (userLookupError || !userToDemote) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      )
    }

    // Cannot demote super admin
    if (userToDemote.role === "super_admin") {
      return NextResponse.json(
        { error: "Cannot demote super admin" },
        { status: 400 }
      )
    }

    // Cannot demote someone who isn't admin
    if (userToDemote.role !== "admin") {
      return NextResponse.json(
        { error: "User is not an admin" },
        { status: 400 }
      )
    }

    // Check if demoting would leave only super admin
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

    const otherAdmins = admins?.filter((u) => u.id !== userId)
    const hasOtherAdmins = otherAdmins?.some((u) => u.role === "admin")

    if (!hasOtherAdmins) {
      return NextResponse.json(
        {
          error: "Cannot demote the last admin",
          message: "At least one admin (besides super admin) must remain",
        },
        { status: 400 }
      )
    }

    // Demote user to player
    const { error: updateError } = await supabase
      .from("users")
      .update({ role: "player" })
      .eq("id", userId)

    if (updateError) {
      return NextResponse.json(
        { error: "Failed to demote admin" },
        { status: 500 }
      )
    }

    const response = NextResponse.json(
      {
        success: true,
        message: "Admin demoted to player",
        data: {
          userId,
          playerId: userToDemote.player_id,
        },
      },
      { status: 200 }
    )

    return applyCookies(response)
  } catch (error) {
    console.error("Demote error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
