import { SupabaseClient } from "@supabase/supabase-js"

/**
 * Goal validation error structure
 */
export interface GoalValidationError {
  code: "GOALS_EXCEED_MATCH_SCORE"
  message: string
  details: {
    totalReportedGoals: number
    matchHomeScore: number
    yourGoals: number
    remainingGoalsToReport: number
  }
}

/**
 * Goal validation result
 */
export interface GoalValidationResult {
  valid: boolean
  error?: GoalValidationError
  totalReportedGoals: number
  remainingGoalsToReport: number
  matchHomeScore: number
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
 * Get the total reported goals for a match
 */
export async function getTotalReportedGoals(
  supabase: SupabaseClient,
  matchId: string,
  excludePlayerId?: string
): Promise<{ total: number; error?: string }> {
  const { data: stats, error } = await supabase
    .from("match_stats")
    .select("goals, player_id")
    .eq("match_id", matchId)

  if (error) {
    console.error("Error fetching match stats:", error)
    return { total: 0, error: "Failed to fetch match stats" }
  }

  const total = (stats || [])
    .filter((s) => !excludePlayerId || s.player_id !== excludePlayerId)
    .reduce((sum, s) => sum + (s.goals || 0), 0)

  return { total }
}

/**
 * Validate that adding goals would not exceed match score
 *
 * @param supabase - Supabase client
 * @param matchId - Match ID to validate against
 * @param newGoals - Number of goals being added
 * @param excludePlayerId - Optional player ID to exclude from current total (for updates)
 */
export async function validateGoalCount(
  supabase: SupabaseClient,
  matchId: string,
  newGoals: number,
  excludePlayerId?: string
): Promise<GoalValidationResult> {
  // Get match details
  const { data: match, error: matchError } = await supabase
    .from("matches")
    .select("home_score")
    .eq("id", matchId)
    .is("deleted_at", null)
    .single()

  if (matchError || !match) {
    return {
      valid: false,
      error: {
        code: "GOALS_EXCEED_MATCH_SCORE",
        message: "Match not found",
        details: {
          totalReportedGoals: 0,
          matchHomeScore: 0,
          yourGoals: newGoals,
          remainingGoalsToReport: 0,
        },
      },
      totalReportedGoals: 0,
      remainingGoalsToReport: 0,
      matchHomeScore: 0,
    }
  }

  const matchHomeScore = match.home_score || 0

  // Get current total goals
  const { total: currentTotal, error: totalError } = await getTotalReportedGoals(
    supabase,
    matchId,
    excludePlayerId
  )

  if (totalError) {
    return {
      valid: false,
      error: {
        code: "GOALS_EXCEED_MATCH_SCORE",
        message: totalError,
        details: {
          totalReportedGoals: currentTotal,
          matchHomeScore,
          yourGoals: newGoals,
          remainingGoalsToReport: Math.max(0, matchHomeScore - currentTotal),
        },
      },
      totalReportedGoals: currentTotal,
      remainingGoalsToReport: Math.max(0, matchHomeScore - currentTotal),
      matchHomeScore,
    }
  }

  const newTotalGoals = currentTotal + newGoals
  const remainingGoalsToReport = Math.max(0, matchHomeScore - currentTotal)

  // Check if new total would exceed match score
  if (newTotalGoals > matchHomeScore) {
    return {
      valid: false,
      error: {
        code: "GOALS_EXCEED_MATCH_SCORE",
        message: `Total reported goals (${newTotalGoals}) would exceed match score (${matchHomeScore}). Please adjust your goal count.`,
        details: {
          totalReportedGoals: currentTotal,
          matchHomeScore,
          yourGoals: newGoals,
          remainingGoalsToReport,
        },
      },
      totalReportedGoals: currentTotal,
      remainingGoalsToReport,
      matchHomeScore,
    }
  }

  return {
    valid: true,
    totalReportedGoals: currentTotal,
    remainingGoalsToReport: Math.max(0, matchHomeScore - newTotalGoals),
    matchHomeScore,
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
