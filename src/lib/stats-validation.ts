import { SupabaseClient } from "@supabase/supabase-js"

/**
 * Goal validation error structure
 */
export interface GoalValidationError {
  code: "HOME_GOALS_EXCEED_SCORE" | "AWAY_GOALS_EXCEED_SCORE"
  message: string
  details: {
    team: "home" | "away"
    reportedGoals: number
    maxAllowed: number
  }
}

/**
 * Goal validation result
 */
export interface GoalValidationResult {
  valid: boolean
  error?: GoalValidationError
  homeTeamGoals: number
  awayTeamGoals: number
  homeScore: number
  awayScore: number
}

/**
 * Valid position strings matching the pitch zones
 */
export const VALID_POSITIONS = [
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

export type ValidPosition = (typeof VALID_POSITIONS)[number]

/**
 * Valid foot values for goal details
 */
export const VALID_FOOT_VALUES = ["left", "right", "header"] as const
export type ValidFootValue = (typeof VALID_FOOT_VALUES)[number]

/**
 * Check if a position string is valid
 */
export function isValidPosition(position: string): position is ValidPosition {
  return VALID_POSITIONS.includes(position as ValidPosition)
}

/**
 * Validate an array of positions
 */
export function validatePositions(positions: unknown): { valid: boolean; error?: string } {
  if (!Array.isArray(positions)) {
    return { valid: false, error: "positions must be an array" }
  }
  if (positions.length === 0) {
    return { valid: false, error: "At least one position is required" }
  }
  for (const pos of positions) {
    if (typeof pos !== "string" || !isValidPosition(pos)) {
      return {
        valid: false,
        error: `Invalid position: ${pos}. Valid positions are: ${VALID_POSITIONS.join(", ")}`,
      }
    }
  }
  return { valid: true }
}

/**
 * Get player team assignments for a match
 */
export async function getPlayerTeamAssignments(
  supabase: SupabaseClient,
  matchId: string
): Promise<{ assignments: Map<string, "home" | "away">; error?: string }> {
  const { data: attendance, error } = await supabase
    .from("match_attendance")
    .select("player_id, team")
    .eq("match_id", matchId)

  if (error) {
    console.error("Error fetching match attendance:", error)
    return { assignments: new Map(), error: "Failed to fetch player team assignments" }
  }

  const assignments = new Map<string, "home" | "away">()
  attendance?.forEach((a) => {
    if (a.team === "home" || a.team === "away") {
      assignments.set(a.player_id, a.team)
    }
  })

  return { assignments }
}

/**
 * Get per-team reported goals for a match
 */
export async function getPerTeamReportedGoals(
  supabase: SupabaseClient,
  matchId: string,
  excludePlayerId?: string
): Promise<{
  homeTeamGoals: number
  awayTeamGoals: number
  error?: string
}> {
  // Get player team assignments
  const { assignments, error: assignmentsError } = await getPlayerTeamAssignments(
    supabase,
    matchId
  )

  if (assignmentsError) {
    return { homeTeamGoals: 0, awayTeamGoals: 0, error: assignmentsError }
  }

  // Get stats with goals
  const { data: stats, error } = await supabase
    .from("match_stats")
    .select("goals, player_id")
    .eq("match_id", matchId)

  if (error) {
    console.error("Error fetching match stats:", error)
    return { homeTeamGoals: 0, awayTeamGoals: 0, error: "Failed to fetch match stats" }
  }

  let homeTeamGoals = 0
  let awayTeamGoals = 0

  stats?.forEach((stat) => {
    if (excludePlayerId && stat.player_id === excludePlayerId) {
      return
    }
    const team = assignments.get(stat.player_id)
    if (team === "home") {
      homeTeamGoals += stat.goals || 0
    } else if (team === "away") {
      awayTeamGoals += stat.goals || 0
    }
  })

  return { homeTeamGoals, awayTeamGoals }
}

/**
 * Validate that adding goals would not exceed match score
 *
 * @param supabase - Supabase client
 * @param matchId - Match ID to validate against
 * @param newGoals - Number of goals being added
 * @param playerTeam - Team of the player submitting stats ('home' or 'away')
 * @param excludePlayerId - Optional player ID to exclude from current total (for updates)
 */
export async function validateGoalCount(
  supabase: SupabaseClient,
  matchId: string,
  newGoals: number,
  playerTeam: "home" | "away",
  excludePlayerId?: string
): Promise<GoalValidationResult> {
  // Get match details including both scores
  const { data: match, error: matchError } = await supabase
    .from("matches")
    .select("home_score, away_score")
    .eq("id", matchId)
    .is("deleted_at", null)
    .single()

  if (matchError || !match) {
    return {
      valid: false,
      error: {
        code: "HOME_GOALS_EXCEED_SCORE",
        message: "Match not found",
        details: {
          team: "home",
          reportedGoals: newGoals,
          maxAllowed: 0,
        },
      },
      homeTeamGoals: 0,
      awayTeamGoals: 0,
      homeScore: 0,
      awayScore: 0,
    }
  }

  const homeScore = match.home_score || 0
  const awayScore = match.away_score || 0

  // Get current per-team goals
  const {
    homeTeamGoals: currentHomeGoals,
    awayTeamGoals: currentAwayGoals,
    error: goalsError,
  } = await getPerTeamReportedGoals(supabase, matchId, excludePlayerId)

  if (goalsError) {
    return {
      valid: false,
      error: {
        code: playerTeam === "home" ? "HOME_GOALS_EXCEED_SCORE" : "AWAY_GOALS_EXCEED_SCORE",
        message: goalsError,
        details: {
          team: playerTeam,
          reportedGoals: newGoals,
          maxAllowed: playerTeam === "home" ? homeScore : awayScore,
        },
      },
      homeTeamGoals: currentHomeGoals,
      awayTeamGoals: currentAwayGoals,
      homeScore,
      awayScore,
    }
  }

  // Calculate new totals based on player's team
  const newHomeTeamGoals = playerTeam === "home" ? currentHomeGoals + newGoals : currentHomeGoals
  const newAwayTeamGoals = playerTeam === "away" ? currentAwayGoals + newGoals : currentAwayGoals

  // Validate home team goals
  if (newHomeTeamGoals > homeScore) {
    return {
      valid: false,
      error: {
        code: "HOME_GOALS_EXCEED_SCORE",
        message: `Home team reported goals (${newHomeTeamGoals}) would exceed home score (${homeScore}). Please adjust your goal count.`,
        details: {
          team: "home",
          reportedGoals: newHomeTeamGoals,
          maxAllowed: homeScore,
        },
      },
      homeTeamGoals: currentHomeGoals,
      awayTeamGoals: currentAwayGoals,
      homeScore,
      awayScore,
    }
  }

  // Validate away team goals
  if (newAwayTeamGoals > awayScore) {
    return {
      valid: false,
      error: {
        code: "AWAY_GOALS_EXCEED_SCORE",
        message: `Away team reported goals (${newAwayTeamGoals}) would exceed away score (${awayScore}). Please adjust your goal count.`,
        details: {
          team: "away",
          reportedGoals: newAwayTeamGoals,
          maxAllowed: awayScore,
        },
      },
      homeTeamGoals: currentHomeGoals,
      awayTeamGoals: currentAwayGoals,
      homeScore,
      awayScore,
    }
  }

  return {
    valid: true,
    homeTeamGoals: newHomeTeamGoals,
    awayTeamGoals: newAwayTeamGoals,
    homeScore,
    awayScore,
  }
}

/**
 * Check if a foot value is valid
 */
export function isValidFootValue(foot: string): foot is ValidFootValue {
  return VALID_FOOT_VALUES.includes(foot as ValidFootValue)
}

/**
 * Validate best goal description
 */
export function validateBestGoalDescription(description: unknown): { valid: boolean; error?: string } {
  if (description === undefined || description === null) {
    return { valid: false, error: "Best goal description is required when goals >= 1" }
  }

  if (typeof description !== "string") {
    return { valid: false, error: "Description must be a string" }
  }

  const trimmed = description.trim()
  if (trimmed.length < 3) {
    return { valid: false, error: "Description must be at least 3 characters" }
  }

  return { valid: true }
}
