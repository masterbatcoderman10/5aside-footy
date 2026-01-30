import { NextRequest, NextResponse } from "next/server"
import { createSupabaseRouteClient } from "@/lib/supabase/server"
import { randomBytes } from "crypto"

interface RouteParams {
  params: Promise<{ id: string }>
}

function generateShareableToken(): string {
  // Generate a URL-safe random token using crypto-safe RNG
  return randomBytes(12).toString("base64url") // 16 characters URL-safe
}

export async function GET(request: NextRequest, { params }: RouteParams) {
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
        { error: "Only admins can generate shareable links" },
        { status: 403 }
      )
    }

    // Check if match exists and is not deleted
    const { data: match, error: matchError } = await supabase
      .from("matches")
      .select("id, shareable_link")
      .eq("id", matchId)
      .is("deleted_at", null)
      .single()

    if (matchError || !match) {
      return NextResponse.json({ error: "Match not found" }, { status: 404 })
    }

    // Return existing token if already generated
    if (match.shareable_link) {
      const response = NextResponse.json({
        success: true,
        data: {
          match_id: matchId,
          shareable_link: match.shareable_link,
          is_new: false,
        },
      })
      return applyCookies(response)
    }

    // Generate new unique token with retry logic for unique constraint violations
    let newToken = generateShareableToken()
    let isUnique = false
    let attempts = 0
    const maxAttempts = 10

    while (!isUnique && attempts < maxAttempts) {
      // Check if token already exists
      const { data: existingMatch } = await supabase
        .from("matches")
        .select("id")
        .eq("shareable_link", newToken)
        .single()

      if (!existingMatch) {
        isUnique = true
      } else {
        newToken = generateShareableToken()
        attempts++
      }
    }

    if (!isUnique) {
      return NextResponse.json(
        { error: "Failed to generate unique token" },
        { status: 500 }
      )
    }

    // Store the token with error handling for unique constraint violations
    const { error: updateError } = await supabase
      .from("matches")
      .update({ shareable_link: newToken })
      .eq("id", matchId)

    if (updateError) {
      // Check if it's a unique constraint violation (23505)
      if (updateError.code === "23505") {
        // Retry with a new token
        let retryAttempts = 0
        const maxRetryAttempts = 5

        while (retryAttempts < maxRetryAttempts) {
          newToken = generateShareableToken()

          const { error: retryError } = await supabase
            .from("matches")
            .update({ shareable_link: newToken })
            .eq("id", matchId)

          if (!retryError) {
            // Success on retry
            const response = NextResponse.json({
              success: true,
              data: {
                match_id: matchId,
                shareable_link: newToken,
                is_new: true,
              },
            })
            return applyCookies(response)
          }

          if (retryError.code !== "23505") {
            // Different error, log and return 500
            console.error("Update shareable link error on retry:", retryError)
            return NextResponse.json(
              { error: "Failed to save shareable link" },
              { status: 500 }
            )
          }

          retryAttempts++
        }

        return NextResponse.json(
          { error: "Failed to generate unique token after retries" },
          { status: 500 }
        )
      }

      console.error("Update shareable link error:", updateError)
      return NextResponse.json(
        { error: "Failed to save shareable link" },
        { status: 500 }
      )
    }

    const response = NextResponse.json({
      success: true,
      data: {
        match_id: matchId,
        shareable_link: newToken,
        is_new: true,
      },
    })

    return applyCookies(response)
  } catch (error) {
    console.error("Generate shareable link error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
