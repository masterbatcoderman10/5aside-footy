# Phase 6.5 - UI & Quality of Life Improvements

This document details the Phase 6.5 work breakdown. It focuses on UI polish, squad allocation enhancements, and theme expansion.

## Goals

- Introduce squad allocation (Home/Away teams) during match recording for mixed-team scenarios.
- Consolidate redundant match detail cards into a single unified view.
- Implement an animated goal counter using a goalpost SVG with ball-in animation.
- Expand the app's color theme to include bronze as a secondary color.

## Dependencies

### From Previous Phases

| Dependency | Source | Status |
|------------|--------|--------|
| Match Recording Wizard | Phase 5 | Done |
| `match_attendance` table | Phase 0.3 | Done |
| Match Details Page | Phase 6 Stream B | In Review |
| `Counter` molecule | Phase 1.3 | Done |
| Framer Motion setup | Phase 0.1 | Done |
| Tailwind CSS config | Phase 0.1 | Done |

### Existing Components for Modification

| Component | Location | Modification |
|-----------|----------|--------------|
| `PlayerSelectCard` | `organisms/player-select-card.tsx` | Add team state + color variants |
| `PlayerSelectGrid` | `organisms/player-select-grid.tsx` | Handle tri-state selection |
| `MatchStatsOverview` | `organisms/match-stats-overview.tsx` | Consolidate with squad display |
| `Counter` | `molecules/counter.tsx` | Reference for goal counter pattern |
| `tailwind.config.ts` | root | Add bronze color palette |
| `globals.css` | `src/app/` | Add bronze CSS custom properties |

---

## Parallel Streams

Phase 6.5 is organized into **3 parallel streams** plus a Gate for foundational changes.

### Gate 6.5.0 - Foundation (Theme + DB)

This gate must complete before UI streams can use the new colors and team assignment.

| Task ID | Task Name | Notes |
|---------|-----------|-------|
| 6.5.0.1 | Add bronze color palette to Tailwind config | Extract colors from ball asset |
| 6.5.0.2 | Add bronze CSS custom properties to globals.css | `--bronze-*` variables |
| 6.5.0.3 | DB migration: Add `team` column to `match_attendance` | `'home' \| 'away' \| null` |
| 6.5.0.4 | Update attendance API to accept team assignment | PATCH endpoint modification |
| 6.5.0.5 | Update goal validation logic per team | Home goals <= home_score, Away goals <= away_score |

**Bronze Color Palette** (extracted from ball asset):

```css
/* Bronze/Orange Secondary Palette */
--bronze-50: #fef7ed;
--bronze-100: #fdecd6;
--bronze-200: #fad5ac;
--bronze-300: #f6b878;
--bronze-400: #f19141;  /* Main ball orange */
--bronze-500: #ed7520;  /* Primary bronze */
--bronze-600: #de5a16;
--bronze-700: #b84315;  /* Dark bronze/rust */
--bronze-800: #933619;
--bronze-900: #772f18;
```

**Gate Acceptance Criteria:**
- [ ] Bronze colors available in Tailwind (`bg-bronze-500`, `text-bronze-400`, etc.)
- [ ] `match_attendance.team` column exists with enum constraint
- [ ] Attendance API accepts `{ playerId, team: 'home' | 'away' }` payload
- [ ] Goal validation respects team assignment

**API Contract Update:**

```typescript
// PATCH /api/matches/:id/attendance
interface UpdateAttendanceRequest {
  attendance: Array<{
    playerId: string
    team: 'home' | 'away'  // Required when present
  }>
}

// Goal validation now checks per-team
// sum(home team player goals) <= home_score
// sum(away team player goals) <= away_score
```

---

## Stream A - Squad Allocation UI

**Dependency:** Gate 6.5.0 (DB + API ready)

This stream implements the tri-state player selection in the match recording wizard.

| Task ID | Task Name | Dependencies | Notes |
|---------|-----------|--------------|-------|
| A.1 | Update `PlayerSelectCard` with team variants | 6.5.0.1 | Teal=Home, Bronze=Away, Faded=Not attending |
| A.2 | Implement tap-cycle logic in `PlayerSelectGrid` | A.1 | Cycle: Home -> Away -> None -> Home |
| A.3 | Add team indicator badge to card | A.1 | Small "H" or "A" badge |
| A.4 | Auto-assign home team logic | A.2 | Majority = home, tie = random |
| A.5 | Update wizard Step 3 header/instructions | A.2 | "Tap to assign: Home (teal) / Away (bronze)" |
| A.6 | Update `useMatchWizard` state shape | - | Add `teamAssignments: Record<string, 'home' \| 'away'>` |
| A.7 | Integrate with attendance API on submit | A.4, 6.5.0.4 | Send team assignments |

**Tap-Cycle Behavior:**

```
Initial state: All players unselected (faded)

Tap 1: Home team (teal-500 border, teal-50 bg, "H" badge)
Tap 2: Away team (bronze-500 border, bronze-50 bg, "A" badge)
Tap 3: Not attending (faded, no border)
Tap 4: Back to Home team
```

**Visual States:**

| State | Border | Background | Badge | Opacity |
|-------|--------|------------|-------|---------|
| Home | `border-teal-500` | `bg-teal-50` | "H" teal | 100% |
| Away | `border-bronze-500` | `bg-bronze-50` | "A" bronze | 100% |
| Not Attending | `border-transparent` | `bg-gray-100` | None | 50% |

**Stream A Acceptance Criteria:**
- [ ] Players can be assigned to Home, Away, or Not Attending via tap cycling.
- [ ] Home team indicated by teal styling with "H" badge.
- [ ] Away team indicated by bronze styling with "A" badge.
- [ ] Not attending shown faded with no badge.
- [ ] Home team auto-assigned based on majority (or random on tie).
- [ ] Team assignments saved to `match_attendance.team` on match creation.
- [ ] Clear instructions shown in wizard step.

---

## Stream B - Match Details Consolidation

**Dependency:** Phase 6 Stream B complete

This stream consolidates the redundant squad and stats cards into a single view.

| Task ID | Task Name | Dependencies | Notes |
|---------|-----------|--------------|-------|
| B.1 | Remove redundant "Squad" card from match details | - | Keep only the stats overview card |
| B.2 | Add team indicator column to `MatchStatsOverview` | 6.5.0.3 | Show "H" or "A" badge per player |
| B.3 | Group players by team in stats list | B.2 | Optional: Home section, Away section |
| B.4 | Update empty state for pending submissions | B.1 | "Awaiting stats from X players" |
| B.5 | Add mini pitch placeholder (nice-to-have) | B.3 | Conditional: only if all positions submitted |

**Consolidated Card Layout:**

```
+------------------------------------------+
| Match: Jan 30, 2026 @ The Cage           |
| Score: 5 - 3                             |
+------------------------------------------+
| HOME TEAM                                |
| [Avatar] Player 1  H  2G 1A  Submitted   |
| [Avatar] Player 2  H  1G 0A  Submitted   |
| [Avatar] Player 3  H  -  -   Pending     |
+------------------------------------------+
| AWAY TEAM                                |
| [Avatar] Player 4  A  1G 0A  Submitted   |
| [Avatar] Player 5  A  -  -   Pending     |
+------------------------------------------+
| [Submit My Stats] (if current user pending)
+------------------------------------------+
```

**Stream B Acceptance Criteria:**
- [ ] Single card displays all match info + player stats.
- [ ] Players grouped by team (Home/Away sections).
- [ ] Team badge shown next to each player.
- [ ] Submitted vs pending status clearly indicated.
- [ ] "Submit My Stats" CTA visible for current user if pending.
- [ ] No redundant squad card.

---

## Stream C - Goal Counter Animation

**Dependency:** Gate 6.5.0.1 (Bronze colors available)

This stream implements the animated goalpost SVG for goal counting in the stats wizard.

| Task ID | Task Name | Dependencies | Notes |
|---------|-----------|--------------|-------|
| C.1 | Create `GoalpostSvg` component | - | SVG recreation of goalpost asset |
| C.2 | Create `FootballSvg` component | 6.5.0.1 | SVG recreation of ball with bronze colors |
| C.3 | Create `GoalAnimation` component | C.1, C.2 | Framer Motion ball trajectory animation |
| C.4 | Create `GoalCounter` organism | C.3 | Goalpost + ball + count display |
| C.5 | Implement hat-trick milestone system | C.4 | Special animation + color change at 3, 6, 9... |
| C.6 | Integrate into stats wizard Screen 2 | C.4, C.5 | Replace plain counter for goals |
| C.7 | Add haptic feedback on goal | C.4 | Optional: vibration API |
| C.8 | Add net ripple effect | C.3 | Nice-to-have: net reacts to ball |

### SVG Component Specifications

**GoalpostSvg:**
- Teal frame (`stroke: teal-500`)
- Diamond net pattern (`stroke: teal-300`, lighter opacity)
- 3D perspective view matching asset
- Viewbox optimized for mobile display
- Props: `width`, `height`, `netRipple?: boolean`

**FootballSvg:**
- Hexagonal panels: `fill: bronze-400` (orange)
- Pentagonal panels: `fill: bronze-700` (rust/dark bronze)
- Seams/outline: `stroke: bronze-800`
- Classic soccer ball pattern
- Props: `size`, `animate?: boolean`

**GoalAnimation Sequence:**

```
1. Ball starts below/off-screen (scale: 0.5, y: 100%)
2. User taps goalpost area
3. Ball animates upward with slight arc
   - Duration: 400ms
   - Easing: easeOut
   - Path: cubic-bezier curve into goal
4. Ball hits net area (scale: 0.8 as it "recedes")
5. Optional: Net ripple effect (SVG path animation)
6. Ball fades out (opacity: 0)
7. Goal count increments with flip animation
8. Celebration micro-animation (subtle glow pulse on goalpost)
9. Check for milestone (3, 6, 9...) -> trigger special animation
```

**Hat-Trick Milestone System:**

Every 3 goals triggers a special celebration and the count display changes color.

| Goals | Milestone | Color | Animation |
|-------|-----------|-------|-----------|
| 0-2 | - | `text-white` | Standard ball animation |
| 3 | Hat-trick | `text-bronze-400` | Burst particles + glow pulse |
| 4-5 | - | `text-bronze-400` | Standard ball animation |
| 6 | Double hat-trick | `text-bronze-500` | Larger burst + screen shake |
| 7-8 | - | `text-bronze-500` | Standard ball animation |
| 9 | Triple hat-trick | `text-bronze-600` | Fireworks + flash |
| 10+ | - | `text-bronze-700` | Standard ball animation |

**Milestone Animation Sequence (at 3, 6, 9...):**

```
1. Standard goal animation completes
2. Number flips to milestone value
3. 200ms delay
4. Milestone celebration triggers:
   - Burst particles emanate from number (radial spread)
   - Number scales up 1.2x then back to 1x (spring animation)
   - Glow effect pulses behind number
   - Color transitions to new milestone color
5. Optional: Haptic feedback (stronger vibration than normal goal)
6. Celebration fades after 800ms
```

**Particle Burst Specs:**

```typescript
interface MilestoneParticle {
  count: 8 | 12 | 16           // Increases with milestone level
  colors: string[]              // Bronze gradient colors
  spread: 60 | 90 | 120        // Degrees of spread (increases)
  distance: 40 | 60 | 80       // Pixels traveled (increases)
  duration: 600                 // ms
  easing: 'easeOut'
}

// Milestone configs
const milestoneConfigs = {
  3: { count: 8, spread: 60, distance: 40 },   // Hat-trick
  6: { count: 12, spread: 90, distance: 60 },  // Double
  9: { count: 16, spread: 120, distance: 80 }, // Triple
}
```

**GoalCounter Layout:**

```
+----------------------------------+
|                                  |
|     [=====GOALPOST=====]         |
|     |    NET AREA     |          |
|     |                 |          |
|     +-----------------+          |
|                                  |
|          GOALS: 3                |
|     [Tap goalpost to add]        |
|                                  |
|     [-]              [+]         |  <- Fallback +/- for decrement
+----------------------------------+
```

**Interaction Pattern:**
- **Tap goalpost:** Increment goal count (triggers ball animation)
- **Tap [-] button:** Decrement goal count (no animation, just count change)
- **Long-press goalpost:** Show tooltip "Tap to score!"

**Stream C Acceptance Criteria:**
- [ ] Goalpost SVG matches provided asset (teal frame, diamond net).
- [ ] Football SVG matches provided asset (bronze/orange colors).
- [ ] Tapping goalpost triggers ball-into-goal animation.
- [ ] Animation is smooth (60fps, 400ms duration).
- [ ] Goal count increments after animation completes.
- [ ] [-] button available for decrement without animation.
- [ ] Current goal count clearly displayed.
- [ ] Works on mobile viewports.
- [ ] Hat-trick milestone (3 goals): particle burst + color change to bronze-400.
- [ ] Double hat-trick (6 goals): larger burst + color change to bronze-500.
- [ ] Triple hat-trick (9 goals): fireworks effect + color change to bronze-600.
- [ ] Color persists after milestone until next milestone threshold.
- [ ] Decrementing below milestone reverts color appropriately.

---

## Component Specifications

### New Components

| Component | Type | Location | Purpose |
|-----------|------|----------|---------|
| `GoalpostSvg` | Atom | `atoms/goalpost-svg.tsx` | Static goalpost illustration |
| `FootballSvg` | Atom | `atoms/football-svg.tsx` | Animated football illustration |
| `GoalAnimation` | Molecule | `molecules/goal-animation.tsx` | Ball trajectory + net interaction |
| `GoalCounter` | Organism | `organisms/goal-counter.tsx` | Full goal input with animation |

### Modified Components

| Component | Changes |
|-----------|---------|
| `PlayerSelectCard` | Add `team` prop, color variants |
| `PlayerSelectGrid` | Tap-cycle logic, team state management |
| `MatchStatsOverview` | Team grouping, consolidated layout |
| `useMatchWizard` | Add `teamAssignments` to state |

### Theme Files

| File | Changes |
|------|---------|
| `tailwind.config.ts` | Add `bronze` color palette |
| `globals.css` | Add `--bronze-*` CSS custom properties |

---

## Data Model Changes

### Migration: Add team to match_attendance

```sql
-- Migration: 20260201_add_team_to_attendance.sql

ALTER TABLE match_attendance
ADD COLUMN team TEXT CHECK (team IN ('home', 'away'));

-- Index for team-based queries
CREATE INDEX idx_match_attendance_team ON match_attendance(match_id, team);

COMMENT ON COLUMN match_attendance.team IS
  'Team assignment: home or away. NULL for legacy records.';
```

### Updated Type Definition

```typescript
// types/database.ts
interface MatchAttendance {
  id: string
  match_id: string
  player_id: string
  present: boolean
  team: 'home' | 'away' | null  // NEW
  created_at: string
}
```

---

## Parallelization Map

```
Gate 6.5.0 (Theme + DB) ────────────────────┐
    |                                        |
    +── Stream A (Squad Allocation) ────────>|
    |       |                                |
    |       +── A.1-A.3 (Card styling)       |
    |       +── A.4-A.5 (Auto-assign)        |
    |       +── A.6-A.7 (Integration)        |
    |                                        |
    +── Stream B (Match Details) ───────────>|  (can run parallel)
    |       |                                |
    |       +── B.1-B.2 (Consolidation)      |
    |       +── B.3-B.4 (Team grouping)      |
    |                                        |
    +── Stream C (Goal Animation) ──────────>|  (can run parallel)
            |                                |
            +── C.1-C.2 (SVG components)     |
            +── C.3-C.4 (Animation)          |
            +── C.5-C.6 (Integration)        |
                                             |
                                             v
                                    Phase 6.5 Complete
```

---

## Definition of Done for Phase 6.5

- [ ] Bronze color palette integrated into theme (Tailwind + CSS vars).
- [ ] Players can be assigned to Home/Away teams during match recording.
- [ ] Team assignment persisted in `match_attendance.team`.
- [ ] Goal validation works per-team (home goals <= home_score, away goals <= away_score).
- [ ] Match details page shows single consolidated card with team grouping.
- [ ] Goal counter uses animated goalpost SVG.
- [ ] Ball animation plays on goal increment.
- [ ] Hat-trick milestone system working (3, 6, 9... goals trigger celebration + color change).
- [ ] Milestone colors persist and revert correctly on increment/decrement.
- [ ] All animations are smooth (60fps).
- [ ] No lint errors in files touched by Phase 6.5 work.
- [ ] Works correctly on mobile viewports.

---

## Test Scenarios

### Happy Path - Squad Allocation
1. Admin starts match recording wizard.
2. In roster step, taps Player A -> becomes Home (teal).
3. Taps Player B -> becomes Home.
4. Taps Player C -> becomes Home.
5. Taps Player C again -> becomes Away (bronze).
6. Taps Player D -> becomes Home.
7. Taps Player E -> becomes Away.
8. Proceeds to score step, enters 3-2.
9. Creates match.
10. `match_attendance` records show correct team assignments.
11. Match details page shows players grouped by team.

### Happy Path - Goal Animation
1. Player opens stats wizard.
2. Reaches Screen 2 (Performance).
3. Sees goalpost illustration with count at 0 (white text).
4. Taps goalpost -> ball flies in, count shows 1.
5. Taps again -> ball animation, count shows 2.
6. Taps again -> ball animation, count shows 3.
7. Hat-trick milestone triggers: particle burst, number glows, color changes to bronze-400.
8. Taps 3 more times -> count reaches 6.
9. Double hat-trick milestone: larger burst, color changes to bronze-500.
10. Taps [-] button -> count shows 5, color stays bronze-500.
11. Taps [-] again -> count shows 4, color stays bronze-400 (reverted below 6).
12. Proceeds to next step.

### Edge Cases
- All players assigned to same team -> Warning shown, random assignment offered.
- Player submits 3 goals but away_score is 2 -> Submission blocked.
- Tap goalpost rapidly -> Debounce prevents count overflow.
- Decrement below 0 -> Button disabled at 0.
- Legacy match (no team data) -> Players shown without team badges.
- Decrement from 6 to 5 -> Color reverts from bronze-500 to bronze-400.
- Decrement from 3 to 2 -> Color reverts from bronze-400 to white.
- Rapid taps across milestone -> Animation queues, doesn't skip milestone celebration.
- 12+ goals -> Color stays at bronze-700, milestone animation still triggers at 12.

---

## Estimated Duration

| Stream | Estimated Effort | Notes |
|--------|------------------|-------|
| Gate 6.5.0 (Foundation) | Low | Theme + migration + API update |
| Stream A (Squad Allocation) | Medium | UI changes + state management |
| Stream B (Match Details) | Low | Mostly removal + minor additions |
| Stream C (Goal Animation) | Medium | SVG creation + Framer Motion |
| **Total (sequential)** | Medium-High | |
| **Total (with parallelism)** | Medium | Streams A, B, C can run parallel after Gate |

---

## Design Assets

### Reference Images

| Asset | Description | Colors to Extract |
|-------|-------------|-------------------|
| `Gemini_Generated_Image_iitrkdiitrkdiitr.png` | Teal goalpost with diamond net | Already matches teal-500 |
| `Gemini_Generated_Image_53tgk553tgk553tg.png` | Bronze/orange football | bronze-400, bronze-700 |

### Color Extraction Summary

**From Goalpost:**
- Frame: `#14b8a6` (teal-500) - existing
- Net: `#5eead4` (teal-300) - existing

**From Football:**
- Hexagons (light): `#f19141` -> bronze-400
- Pentagons (dark): `#b84315` -> bronze-700
- Seams: `#933619` -> bronze-800

---

*Document Version: 1.1*
*Created: 2026-02-01*
*Updated: 2026-02-02*
*Based on: User requirements discussion, Phase 6 patterns*
*Revision: Added hat-trick milestone system (3, 6, 9... goals celebration + color progression)*
