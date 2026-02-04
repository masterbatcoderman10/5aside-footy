# Phase 6 - Stats Logging (Self-Reporting) Plan

This document details the Phase 6 work breakdown and parallelizable streams. It is scoped to the Stats Logging requirements in `docs/tasks.md` (sections 6.1, 6.2, 6.3).

## Goals

- Enable players to self-report their stats (goals, assists, positions) for matches they attended.
- Provide API endpoints for stats CRUD operations with goal validation.
- Implement a 4-screen Stats Logging Flow with pitch view and goal details.
- Create notifications when matches are recorded to prompt attending players.

## Dependencies

### From Previous Phases

| Dependency | Source | Status |
|------------|--------|--------|
| Match Recording | Phase 5 | ✅ Done |
| Match Attendance | Phase 5 | ✅ Done |
| `useCurrentUser` hook | Phase 3 | ✅ Done |
| `WizardLayout` template | Phase 2.1 | ✅ Done |
| `Counter` molecule | Phase 1.3 | ✅ Done |
| `Pill` atom | Phase 1.2 | ✅ Done |
| `Slider` atom | Phase 1.2 | ✅ Done |
| `AvatarImage` atom | Phase 1.2 | ✅ Done |
| `DynamicNotch` organism | Phase 2.2 | ✅ Done |

### Existing Components for Refactoring

The following existing components can be extended/refactored for Phase 6, significantly reducing effort:

| Component | Location | Reuse Strategy |
|-----------|----------|----------------|
| `PitchView` | `organisms/pitch-view/pitch-view.tsx` | **Refactor** - Currently displays players on pitch. Add selection mode for zones. |
| `PitchBackground` | `organisms/pitch-view/pitch-background.tsx` | **Reuse as-is** - SVG pitch markings. |
| `HeatmapZone` | `organisms/pitch-view/heatmap-zone.tsx` | **Extend** - Highlight zones when selected. |
| `pitch-utils.ts` | `lib/pitch-utils.ts` | **Reuse** - Zone coordinates, position parsing already implemented. |
| `Counter` | `molecules/counter.tsx` | **Compose** - Base for SplitCounter. |
| `ScoreDisplay` | `organisms/score-display.tsx` | **Pattern reference** - Split layout with two counters. |
| `GoalCardStack` | `organisms/goal-card-stack/` | **Pattern reference** - Swipe gestures, card animations. |
| `GoalCard` | `organisms/goal-card-stack/goal-card.tsx` | **Pattern reference** - Framer Motion drag handling. |

### Data Model Dependencies

All required tables from `data-model-spec.md`:
- `match_stats` - Goals, assists, positions per player per match
- `goal_details` - Detailed information about each goal (for GOTM)
- `match_attendance` - Player attendance records (to verify eligibility)
- `matches` - Match records (for score validation)
- `players` - Player roster

---

## Parallel Streams

Phase 6 is organized into **3 parallel streams** that can be developed concurrently after the Gate is completed.

### Gate 6.0 - Stats Logging API Foundation

This gate must complete before UI streams can fully function. The API provides the data layer for all UI work.

| Task ID | Task Name | Duration | Notes |
|---------|-----------|----------|-------|
| 6.0.1 | `POST /api/matches/:id/stats` - Submit player stats | 1.5 | Creates/updates match_stats record, validates attendance |
| 6.0.2 | `PATCH /api/matches/:id/stats/:playerId` - Update stats | 1 | Admin can update any player's stats |
| 6.0.3 | `GET /api/matches/:id/stats` - Get all stats for match | 0.5 | Returns all stats with player info |
| 6.0.4 | `POST /api/matches/:id/stats/goals` - Save goal details | 1 | Creates/updates goal_details records for player |
| 6.0.5 | Goal validation middleware | 0.5 | Total reported goals ≤ match home_score |

**Gate Acceptance Criteria:**
- [ ] All endpoints require authentication via middleware.
- [ ] Stats submission validates player attended the match.
- [ ] Only one stats record per player per match (upsert behavior).
- [ ] **Goal validation: sum of all player goals ≤ match home_score (BLOCKING - submission rejected if exceeded).**
- [ ] Position validation: array of valid position strings.
- [ ] `recorded_by_admin_id` set when admin submits on behalf of player.

**API Request/Response Contracts:**

```typescript
// POST /api/matches/:id/stats
interface SubmitStatsRequest {
  goals: number                  // >= 0
  assists: number                // >= 0
  positions: string[]            // Array of position strings like "Left Forward"
  bestGoal?: {                   // Required if goals >= 1
    goalNumber: number           // Which goal (1, 2, etc.) if multiple
    footUsed?: 'left' | 'right' | 'header'
    description: string          // Min 3 characters
  }
}

interface SubmitStatsResponse {
  success: boolean
  matchStatId?: string           // UUID of created record (only if success)
  error?: {
    code: 'GOALS_EXCEED_MATCH_SCORE' | 'NOT_ATTENDED' | 'MISSING_BEST_GOAL' | 'INVALID_POSITIONS'
    message: string
    details?: {
      totalReportedGoals: number
      matchHomeScore: number
      yourGoals: number
    }
  }
}

// GET /api/matches/:id/stats
interface GetMatchStatsResponse {
  matchId: string
  homeScore: number
  awayScore: number
  totalReportedGoals: number
  remainingGoalsToReport: number  // homeScore - totalReportedGoals
  stats: Array<{
    playerId: string
    playerName: string
    playerAvatar: string | null
    goals: number
    assists: number
    positions: string[]
    hasSubmitted: boolean
    submittedAt: string | null
    bestGoal?: {
      goalNumber: number
      footUsed: string | null
      description: string
    }
  }>
}
```

---

## Stream A - Stats Logging Wizard (Player)

**Dependency:** Gate 6.0 (API must be available)
**Protected By:** Must be authenticated AND have attended the match

This stream implements the 4-screen wizard for players to submit their own stats.

### Wizard State Management

| Task ID | Task Name | Duration | Notes |
|---------|-----------|----------|-------|
| A.1 | Create `useStatsWizard` hook | 1.5 | State machine for wizard steps, form data, validation |
| A.2 | Create stats wizard page route | 0.5 | `/matches/:id/stats/submit` with `WizardLayout` |
| A.3 | Attendance validation check | 0.5 | Redirect if user didn't attend the match |

**Wizard State Shape:**
```typescript
interface StatsWizardState {
  currentStep: 1 | 2 | 3 | 4
  data: {
    // Step 1: Positions
    positions: string[]           // e.g., ["Left Forward", "Center Mid"]
    
    // Step 2: Performance (G/A)
    goals: number                 // >= 0
    assists: number               // >= 0
    
    // Step 3: Best Goal (conditional)
    selectedBestGoalNumber: number | null  // Which goal is "best" (if goals > 1)
    bestGoalDescription: string
    bestGoalFootUsed: 'left' | 'right' | 'header' | null
  }
  matchInfo: {
    matchId: string
    homeScore: number
    awayScore: number
    matchDate: string
    venue: string
  }
  isSubmitting: boolean
  error: string | null
}
```

### Screen 1: Positions (Pitch View)

> [!TIP]
> **Reuses:** `PitchBackground`, `HeatmapZone`, `pitch-utils.ts` (zone coordinates, position parsing)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| A.4 | Extend `PitchView` for zone selection mode | 1 | - | Add `selectable` prop, reuse `PitchBackground` + `HeatmapZone` |
| A.5 | Create `SelectableZone` component | 0.5 | A.4 | Extend `HeatmapZone` with tap handling + toggle state |
| A.6 | Implement Positions step UI | 0.5 | A.1, A.4 | Compose with `WizardLayout` |

**Position Zones:** (already defined in `pitch-utils.ts`)
| Zone | Position String | Coordinates |
|------|-----------------|-------------|
| Top-Left | "Left Forward" | `ZONE_X.left`, `ZONE_Y.forward` |
| Top-Center | "Center Forward" | `ZONE_X.center`, `ZONE_Y.forward` |
| Top-Right | "Right Forward" | `ZONE_X.right`, `ZONE_Y.forward` |
| Mid-Left | "Left Mid" | `ZONE_X.left`, `ZONE_Y.mid` |
| Mid-Center | "Center Mid" | `ZONE_X.center`, `ZONE_Y.mid` |
| Mid-Right | "Right Mid" | `ZONE_X.right`, `ZONE_Y.mid` |
| Bottom-Left | "Left Defense" | `ZONE_X.left`, `ZONE_Y.defense` |
| Bottom-Center | "Center Defense" | `ZONE_X.center`, `ZONE_Y.defense` |
| Bottom-Right | "Right Defense" | `ZONE_X.right`, `ZONE_Y.defense` |
| Goal | "Goalie" | `ZONE_X.center`, `ZONE_Y.goalie` |

**Screen 1 Acceptance Criteria:**
- [ ] Pitch displays with 10 tappable zones (3 rows of 3 + goal).
- [ ] Tapping a zone toggles selection (fills with `teal-400`).
- [ ] Multiple zones can be selected.
- [ ] Next button enabled only when at least 1 position selected.
- [ ] Visual feedback on tap (scale animation).

### Screen 2: Performance (Goals/Assists)

> [!TIP]
> **Reuses:** `Counter` molecule, `ScoreDisplay` pattern (split layout)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| A.7 | Create `SplitCounter` organism | 1 | - | Compose two `Counter` molecules in split layout |
| A.8 | Implement slot-machine animation | 0.5 | A.7 | Add Framer Motion flip animation to number |
| A.9 | Implement Performance step UI | 0.5 | A.1, A.7 | Goals/Assists input with focus state |

**Screen 2 Acceptance Criteria:**
- [ ] Split screen: Goals (top) / Assists (bottom).
- [ ] Large counter numbers with slot-machine flip animation.
- [ ] Tap to focus area, reveal +/- buttons.
- [ ] Both default to 0.
- [ ] +/- buttons increment/decrement, minimum 0.
- [ ] Display match score for reference (e.g., "Match: 5-2").
- [ ] Next button always enabled (0-0 is valid).

### Screen 3: Best Goal (Conditional)

> [!TIP]
> **Reuses:** `Pill` atoms, `GoalCard` patterns (card styling), Framer Motion drag from `GoalCardStack`

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| A.10 | Create `GoalDetailInput` organism | 1.5 | - | New: Description textarea + preset `Pill`s + foot selector |
| A.11 | Create `GoalCarousel` organism | 1 | - | Simpler than `GoalCardStack` - horizontal tap-to-select, not swipe |
| A.12 | Implement Best Goal step UI | 0.5 | A.1, A.10, A.11 | Conditional screen based on goals count |

**Preset Pills:** (use existing `Pill` atom)
- Rocket 🚀
- Curler 🌀
- Tap-in 👆
- Header 🗣️
- Solo run 💨
- Messy 😅

**Screen 3 Acceptance Criteria:**
- [ ] Screen skipped entirely if goals = 0.
- [ ] Single goal: Description input + preset pills + foot selector.
- [ ] Multiple goals: Horizontal carousel to select best + description for selected.
- [ ] Tapping preset pill fills description (still editable).
- [ ] Foot selector: Left / Right / Header (optional but encouraged).
- [ ] Description required: minimum 3 characters.
- [ ] Error state: red border + helper text if validation fails.
- [ ] Next button disabled until valid description entered.

### Screen 4: Summary

> [!TIP]
> **Reuses:** `PitchBackground` (mini pitch), `HeatmapZone` (highlight selected positions), `AvatarImage`

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| A.13 | Create `StatsSummaryCard` organism | 1 | - | Compose mini `PitchBackground` + `HeatmapZone`s + stats display |
| A.14 | Create `SwipeToConfirm` molecule | 1 | - | New: Swipeable submit button using Framer Motion |
| A.15 | Implement Summary step UI | 0.5 | A.1, A.13, A.14 | Review before submission |
| A.16 | Integrate wizard submission | 1 | 6.0.1, 6.0.4 | Submit stats + goal details, handle success/error |

**Screen 4 Acceptance Criteria:**
- [ ] Card displays: Avatar + Mini pitch with highlighted positions.
- [ ] G/A count prominently displayed.
- [ ] Best goal snippet shown (if applicable).
- [ ] Swipe-to-confirm submit button (prevents accidental submission).
- [ ] On success: Button morphs to checkmark, transition to confirmation.
- [ ] On error: Show error message, allow retry.
- [ ] Creates match_stats record AND goal_details record (if goals > 0).

### Wizard Navigation & Transitions

| Task ID | Task Name | Duration | Notes |
|---------|-----------|----------|-------|
| A.17 | Wizard navigation (Next/Back) | 0.5 | Step validation, skip Step 3 if goals = 0 |
| A.18 | Horizontal slide transitions | 0.5 | Framer Motion for step transitions |

**Stream A Total Duration:** ~11 units (reduced from ~16 due to component reuse)

---

## Stream B - Match Detail & Stats Entry Point

**Dependency:** Gate 6.0 (Stats API available)
**Accessible To:** All authenticated users

This stream implements the match detail page where players access stats submission.

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| B.1 | Create match detail page | 1 | - | `/matches/:id` route with match info |
| B.2 | Implement `useMatchStats` hook | 0.75 | 6.0.3 | Fetch stats for match with TanStack Query |
| B.3 | Create `MatchStatsOverview` organism | 1.5 | B.2 | Show all player stats for match |
| B.4 | Create `PlayerStatRow` component updates | 1 | - | Show submitted/pending status per player |
| B.5 | "Submit My Stats" CTA | 0.5 | A.2 | Button for current user to submit stats |
| B.6 | Pending submission indicator | 0.5 | - | Show if current user hasn't submitted |
| B.7 | Loading skeleton state | 0.5 | - | Skeleton for match detail loading |

**Stream B Acceptance Criteria:**
- [ ] Match detail shows match info (date, venue, score, format).
- [ ] List all attending players with their stats (if submitted).
- [ ] Current user sees prominent "Submit My Stats" CTA if not submitted.
- [ ] Players who haven't submitted shown in pending state.
- [ ] Visual indicator for submitted vs pending.
- [ ] Navigation back to match list.

**Stream B Total Duration:** ~5.75 units

---

## Stream C - Stats Notification Trigger

**Dependency:** Gate 6.0, Phase 5 (Match Recording)

This stream creates notifications when matches are recorded to prompt attending players.

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| C.1 | Create notification on match recording | 1 | 5.0.1 | Trigger in match creation flow |
| C.2 | Notification content template | 0.5 | - | "New match recorded! Submit your stats" |
| C.3 | Deep link to stats submission | 0.5 | A.2 | Link navigates to `/matches/:id/stats/submit` |
| C.4 | Update Dynamic Notch for pending stats | 1 | - | Show pending stats action in notch |

**Stream C Acceptance Criteria:**
- [ ] Attending players receive notification when match is recorded.
- [ ] Notification includes match date/venue for context.
- [ ] Tapping notification navigates to stats submission flow.
- [ ] Dynamic Notch shows pending stats action for attended matches.

**Stream C Total Duration:** ~3 units

---

## Component Dependency Summary

### Components to Extend/Refactor (Stream A)

| Component | Change Type | Effort | Notes |
|-----------|-------------|--------|-------|
| `PitchView` | **Extend** | Low | Add `selectable` mode prop, reuse internals |
| `HeatmapZone` → `SelectableZone` | **Extend** | Low | Add tap handler, toggle state, selection styling |

### New Components (Stream A)

| Component | Purpose | Effort | Reuses |
|-----------|---------|--------|--------|
| `SplitCounter` | Split screen with two large counters | Low | Composes 2x `Counter` |
| `GoalDetailInput` | Description input with presets + foot selector | Medium | `Pill` atoms |
| `GoalCarousel` | Horizontal tap-to-select for best goal | Low | Simpler than `GoalCardStack` |
| `StatsSummaryCard` | Summary display with mini pitch | Low | `PitchBackground`, `HeatmapZone` |
| `SwipeToConfirm` | Swipeable submit button | Medium | Framer Motion (new pattern) |

### New Components (Stream B)

| Component | Purpose | Used In |
|-----------|---------|---------|
| `MatchStatsOverview` | Display all stats for a match | Match Detail Page |

### Existing Components Reused (No Changes)

| Component | Location | Used In |
|-----------|----------|---------|
| `WizardLayout` | templates/ | Stats wizard page |
| `Counter` | molecules/ | SplitCounter composition |
| `Pill` | atoms/ | Preset pills, foot selector |
| `AvatarImage` | atoms/ | StatsSummaryCard, PlayerStatRow |
| `PlayerStatRow` | molecules/ | MatchStatsOverview |
| `DynamicNotch` | organisms/ | Stream C |
| `PitchBackground` | organisms/pitch-view/ | Screen 1, Screen 4 |
| `pitch-utils.ts` | lib/ | Zone coordinates, position parsing |

---

## Parallelization Map

```
Gate 6.0 (API) ─────────────────────────────┐
    │                                        │
    ├── Stream A (Stats Wizard) ────────────►│
    │       │                                │
    │       ├── A.1-A.3 (State/Route)        │
    │       │       │                        │
    │       │       ├── A.4-A.6 (Screen 1) ─►│
    │       │       ├── A.7-A.9 (Screen 2) ─►│  (can run parallel)
    │       │       ├── A.10-A.12 (Screen 3)►│
    │       │       └── A.13-A.16 (Screen 4)►│
    │       │               │                │
    │       └── A.17-A.18 (Nav/Transitions)  │
    │                                        │
    ├── Stream B (Match Detail) ────────────►│  (can run parallel with A)
    │       │                                │
    │       └── B.1-B.7 (Detail UI)          │
    │                                        │
    └── Stream C (Notifications) ───────────►│  (can run parallel)
            │                                │
            └── C.1-C.4 (Notification flow)  │
                                             │
                                             ▼
                                    Phase 6 Complete
```

**Suggested Execution Order Per Stream:**

1. **Gate 6.0:** API endpoints first (blocking for full functionality).
2. **Parallel after Gate:**
   - Stream A: Wizard state → Route → Screen 1 → Screen 2 → Screen 3 → Screen 4 → Nav
   - Stream B: Detail page → useMatchStats → Stats overview → CTA
   - Stream C: Notification trigger → Notch integration
3. **All streams can progress independently after Gate.**

---

## Definition of Done for Phase 6

- [ ] All API endpoints return correct responses and handle errors.
- [ ] Players can submit their own stats through the 4-screen wizard.
- [ ] Stats are validated against match attendance.
- [ ] Goal validation warning shown if total goals exceed match score.
- [ ] Best goal description is mandatory when goals ≥ 1.
- [ ] Match detail page shows all submitted stats.
- [ ] Notifications are sent to attending players when match is recorded.
- [ ] Dynamic Notch shows pending stats action.
- [ ] No lint errors in files touched by Phase 6 work.
- [ ] Wizard transitions are smooth (Framer Motion).

---

## Test Scenarios

### Happy Path
1. Admin records a match (Phase 5 flow).
2. Attending player receives notification.
3. Player opens stats submission wizard.
4. Selects 2 positions (Left Mid, Center Mid).
5. Enters 2 goals and 1 assist.
6. For goals > 1, selects best goal from carousel.
7. Enters description "Rocket from outside the box 🚀".
8. Selects foot used: Right.
9. Reviews summary and swipes to submit.
10. Stats saved, confirmation shown.
11. Match detail page shows player's stats.

### Edge Cases
- Player didn't attend → Redirect from stats wizard with error.
- Goals = 0 → Skip best goal screen.
- Goals = 1 → No carousel, single description input.
- **Total goals > match score → Submission BLOCKED with clear error message.**
- Description < 3 chars → Validation error, can't proceed.
- Network error on submit → Show error, allow retry.
- **Player already submitted → Show read-only view of their stats (no editing).**
- Goals ≥ 1 but no best goal description → Cannot proceed past Screen 3.

---

## Confirmed Design Decisions

The following decisions have been confirmed by the user:

| Decision | Choice | Implications |
|----------|--------|---------------|
| **Stats Editing** | ❌ No editing after submission | Stats are final once submitted. Players must get it right the first time. Consider undo/confirmation UX. |
| **Best Goal Enforcement** | ✅ Strict (mandatory) | If goals ≥ 1, player MUST describe best goal before submitting. Next button disabled until valid. |
| **Goal Count Validation** | 🚫 Block submission | If total reported goals > match home_score, submission is REJECTED. Clear error message required. |
| **Pitch Selector UX** | ⚽ Realistic pitch | Reuse existing `PitchBackground` SVG rendering. Same visual style as MOTM voting pitch. |

> [!IMPORTANT]
> **No Edit Flow:** Since players cannot edit after submission, the Summary screen (Screen 4) must include a clear "Review carefully" message and the swipe-to-confirm pattern is critical to prevent accidental submissions.

---

## Estimated Duration

| Stream | Duration (units) | Notes |
|--------|------------------|-------|
| Gate 6.0 (API) | 4.5 | No change |
| Stream A (Stats Wizard) | **11** | ⬇️ Reduced from 16 due to component reuse |
| Stream B (Match Detail) | 5.75 | No change |
| Stream C (Notifications) | 3 | No change |
| **Total (sequential)** | **24.25** | ⬇️ Reduced from 29.25 |
| **Total (with parallelism)** | **~13** | ⬇️ Reduced from ~18 |

> [!NOTE]
> **Savings:** ~5 units saved by reusing `PitchView`, `HeatmapZone`, `Counter`, `PitchBackground`, and `pitch-utils.ts` instead of building from scratch.

With 2-3 agents working in parallel (one on Stream A, one on Stream B, one on Stream C after Gate), Phase 6 can complete in approximately **13 units**.

---

*Document Version: 1.1*
*Updated: 2026-01-31*
*Based on: tasks.md Phase 6, data-model-spec.md, design-spec.md, SRS.md*
*Revision: Added component reuse analysis for existing PitchView ecosystem, Counter, and GoalCardStack*
