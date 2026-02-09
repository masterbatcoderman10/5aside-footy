# 5Aside Footy - Kanban Tasks Report

**Generated:** 2026-02-09  
**Project:** 5aside-footy  
**Current Phase:** 6.5 - UI & QoL Improvements

---

## Summary

| Status | Count |
|--------|-------|
| TODO | 13 |
| IN PROGRESS | 0 |
| IN REVIEW | 18 |
| **TOTAL** | **31** |

---

## IN REVIEW (18 Tasks)

Tasks that have been completed and are awaiting code review.

### Gate 6.5.0 Tasks (Foundation)

---

#### P6.5.0.1 - Config - Add bronze color palette to Tailwind - Gate (Independent)
- **Task ID:** `8423d6ce-faea-46b3-b7e0-60e4aa303e91`
- **Status:** IN REVIEW
- **Created:** 2026-02-04T18:27:29.608+00:00

**Goal:** Add the bronze/orange secondary color palette to the Tailwind configuration, extracted from the football asset.

**Acceptance Criteria:**
- [ ] Bronze palette added to `tailwind.config.ts` under `colors.bronze`
- [ ] Palette includes shades: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900
- [ ] Colors match extracted values from ball asset:
  - bronze-400: `#f19141` (main ball orange)
  - bronze-500: `#ed7520` (primary bronze)
  - bronze-700: `#b84315` (dark bronze/rust)
  - bronze-800: `#933619` (seams)
- [ ] Classes like `bg-bronze-500`, `text-bronze-400` work correctly

**Files to Modify:**
- `tailwind.config.ts`

**Dependencies:** None - this is an independent foundation task.

**Testing:**
- Run `npm run build` to verify Tailwind compiles
- Create a test element with `bg-bronze-500` to verify color renders

---

#### P6.5.0.3 - DB - Add team column to match_attendance - Gate (Independent)
- **Task ID:** `45d0d981-d27e-47f1-b754-e721cb2b43bf`
- **Status:** IN REVIEW
- **Created:** 2026-02-04T18:27:41.557+00:00

**Goal:** Create database migration to add `team` column to `match_attendance` table for Home/Away team assignment.

**Acceptance Criteria:**
- [ ] Migration file created: `20260204_add_team_to_attendance.sql`
- [ ] Column `team` added with type `TEXT`
- [ ] Check constraint: `team IN ('home', 'away')` or NULL
- [ ] Index created: `idx_match_attendance_team` on `(match_id, team)`
- [ ] Existing records remain valid (NULL team for legacy data)
- [ ] TypeScript types regenerated

**SQL Migration:**
```sql
ALTER TABLE match_attendance
ADD COLUMN team TEXT CHECK (team IN ('home', 'away'));

CREATE INDEX idx_match_attendance_team ON match_attendance(match_id, team);

COMMENT ON COLUMN match_attendance.team IS
  'Team assignment: home or away. NULL for legacy records.';
```

**Files to Create/Modify:**
- `supabase/migrations/20260204_add_team_to_attendance.sql` (new)
- `src/types/database.ts` (regenerate or update manually)

**Dependencies:** None - database schema change is independent.

**Testing:**
- Run migration locally
- Verify column exists with correct constraint
- Test inserting records with 'home', 'away', and NULL values

---

#### P6.5.0.4 - API - Update attendance API for team assignment - Gate (Dependent)
- **Task ID:** `e835c96c-06d7-4943-9bf3-eeb8aa26f715`
- **Status:** IN REVIEW
- **Created:** 2026-02-04T18:27:46.613+00:00

**Goal:** Update the attendance API endpoint to accept and persist team assignments when recording match attendance.

**Acceptance Criteria:**
- [ ] `POST /api/matches/:id/attendance` accepts team in payload
- [ ] Request body supports: `{ attendance: [{ playerId, team: 'home' | 'away' }] }`
- [ ] Team value persisted to `match_attendance.team` column
- [ ] Validation: team must be 'home' or 'away' if provided
- [ ] Backward compatible: requests without team still work (defaults to NULL or 'home')

**API Contract:**
```typescript
// PATCH /api/matches/:id/attendance
interface UpdateAttendanceRequest {
  attendance: Array<{
    playerId: string
    team: 'home' | 'away'
  }>
}
```

**Files to Modify:**
- `src/app/api/matches/[id]/attendance/route.ts`

**Dependencies:**
- P6.5.0.3 (team column must exist)

**Testing:**
- Test with Postman/curl: submit attendance with team assignments
- Verify database records have correct team values
- Test backward compatibility with old request format

---

#### P6.5.0.5 - API - Update goal validation per team - Gate (Dependent)
- **Task ID:** `22c6fbd6-ce24-441e-ae5c-f35a7dfefa92`
- **Status:** IN REVIEW
- **Created:** 2026-02-04T18:27:53.635+00:00

**Goal:** Update the stats submission goal validation to check goals per team rather than total goals.

**Acceptance Criteria:**
- [ ] Validation logic updated: `sum(home team goals) <= home_score`
- [ ] Validation logic updated: `sum(away team goals) <= away_score`
- [ ] Clear error message when validation fails, indicating which team exceeded
- [ ] Error response includes: team, reported goals, max allowed (team score)

**Updated Validation Logic:**
```typescript
// Old: sum(all player goals) <= home_score
// New:
const homeTeamGoals = stats
  .filter(s => s.team === 'home')
  .reduce((sum, s) => sum + s.goals, 0);
const awayTeamGoals = stats
  .filter(s => s.team === 'away')
  .reduce((sum, s) => sum + s.goals, 0);

if (homeTeamGoals > match.home_score) {
  // Error: Home team goals exceed score
}
if (awayTeamGoals > match.away_score) {
  // Error: Away team goals exceed score
}
```

**Files to Modify:**
- `src/app/api/matches/[id]/stats/route.ts`
- `src/lib/stats-validation.ts` (if exists)

**Dependencies:**
- P6.5.0.3 (team column must exist to query by team)
- P6.5.0.4 (attendance API must support team)

**Testing:**
- Submit stats for home team player with goals > home_score -> should fail
- Submit stats for away team player with goals > away_score -> should fail
- Submit valid stats for both teams -> should succeed

---

#### P6.5.0.5 - Logic - Update goal validation per team - Gate (Dependent)
- **Task ID:** `b2ec6cbe-f1ce-4b31-aa7e-db8c78d30aed`
- **Status:** IN REVIEW
- **Created:** 2026-02-05T05:38:43.940+00:00

**Description:** Update goal validation logic per team (Gate 6.5.0)

---

### Stream A Tasks (Squad Allocation UI)

---

#### P6.5.1.1 - UI - Update PlayerSelectCard with team variants - Stream A (Dependent)
- **Task ID:** `56a0eabf-c08e-4406-9463-cc65b5ce7fab`
- **Status:** IN REVIEW
- **Created:** 2026-02-04T18:28:03.574+00:00

**Goal:** Extend the PlayerSelectCard component to support three visual states: Home team, Away team, and Not Attending.

**Acceptance Criteria:**
- [ ] New `team` prop added: `'home' | 'away' | null`
- [ ] Home state: `border-teal-500`, `bg-teal-50`, full opacity
- [ ] Away state: `border-bronze-500`, `bg-bronze-50`, full opacity
- [ ] Not attending state: `border-transparent`, `bg-gray-100`, 50% opacity
- [ ] Smooth color transitions between states (200ms)

**Visual States:**
| State | Border | Background | Opacity |
|-------|--------|------------|---------|
| Home | `border-teal-500` | `bg-teal-50` | 100% |
| Away | `border-bronze-500` | `bg-bronze-50` | 100% |
| Not Attending | `border-transparent` | `bg-gray-100` | 50% |

**Files Modified:**
- `src/components/molecules/player-select-card.tsx`

**Dependencies:**
- Gate 6.5.0.1 (bronze colors must be available)

**Testing:**
- Render card in all three states
- Verify correct colors applied
- Test transition animation between states

---

#### P6.5.1.2 - UI - Implement tap-cycle selection logic - Stream A (Dependent)
- **Task ID:** `ed6cb96d-f28c-465d-bd14-bf4563b50f64`
- **Status:** IN REVIEW
- **Created:** 2026-02-04T18:28:09.005+00:00

**Goal:** Implement the tap-cycle behavior in PlayerSelectGrid where tapping a player cycles through: Home -> Away -> Not Attending -> Home.

**Acceptance Criteria:**
- [ ] Tap cycles: Home (teal) -> Away (bronze) -> Not Attending (faded) -> Home
- [ ] Initial state: all players Not Attending (faded)
- [ ] State managed at grid level, passed down to cards
- [ ] Smooth visual feedback on each tap

**Tap Cycle Logic:**
```typescript
const cycleTeam = (current: 'home' | 'away' | null): 'home' | 'away' | null => {
  switch (current) {
    case null: return 'home';      // Not attending -> Home
    case 'home': return 'away';    // Home -> Away
    case 'away': return null;      // Away -> Not attending
  }
};
```

**Files Modified:**
- `src/components/organisms/player-select-grid.tsx`

**Dependencies:**
- P6.5.1.1 (card must support team variants)

**Testing:**
- Tap player: verify cycles through all three states
- Tap multiple players: each maintains independent state
- Visual states match expected colors

---

#### P6.5.1.3 - UI - Add team indicator badge to cards - Stream A (Dependent)
- **Task ID:** `9de91460-3197-438e-8ca2-f44914682ede`
- **Status:** IN REVIEW
- **Created:** 2026-02-04T18:28:14.358+00:00

**Goal:** Add a small badge indicator ("H" or "A") to PlayerSelectCard to clearly show team assignment.

**Acceptance Criteria:**
- [ ] Badge positioned in top-right corner of card
- [ ] Home badge: "H" with teal background
- [ ] Away badge: "A" with bronze background
- [ ] No badge shown when Not Attending
- [ ] Badge size: small (w-5 h-5), rounded-full
- [ ] Badge has subtle shadow for visibility

**Badge Styling:**
```tsx
// Home badge
<span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-teal-500 text-white text-xs font-bold flex items-center justify-center shadow-sm">
  H
</span>

// Away badge
<span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-bronze-500 text-white text-xs font-bold flex items-center justify-center shadow-sm">
  A
</span>
```

**Files Modified:**
- `src/components/molecules/player-select-card.tsx`

**Dependencies:**
- P6.5.1.1 (card team variants)
- Gate 6.5.0.1 (bronze colors)

**Testing:**
- Verify badge appears for Home and Away states
- Verify badge hidden for Not Attending
- Check badge positioning on various card sizes

---

#### P6.5.1.4 - Logic - Auto-assign home team - Stream A (Dependent)
- **Task ID:** `38cc411b-64fd-4e23-b952-f534314dba89`
- **Status:** IN REVIEW
- **Created:** 2026-02-04T18:28:21.364+00:00

**Goal:** Implement logic to automatically determine which team is "Home" based on player count majority, or random assignment on tie.

**Acceptance Criteria:**
- [ ] Team with more players assigned = Home
- [ ] If equal players on both teams, randomly assign Home/Away
- [ ] Logic runs before match submission
- [ ] Clear indicator shown to user which team is Home

**Logic Implementation:**
```typescript
const determineHomeTeam = (
  teamAssignments: Record<string, 'home' | 'away'>
): 'teamA' | 'teamB' => {
  const teamACounts = Object.values(teamAssignments).filter(t => t === 'home').length;
  const teamBCounts = Object.values(teamAssignments).filter(t => t === 'away').length;
  
  if (teamACounts > teamBCounts) return 'teamA';
  if (teamBCounts > teamACounts) return 'teamB';
  return Math.random() > 0.5 ? 'teamA' : 'teamB'; // Tie-breaker
};
```

**Files Modified:**
- `src/hooks/use-match-wizard.ts`

**Dependencies:**
- P6.5.1.2 (tap-cycle must work to get team counts)

**Testing:**
- Assign 5 to Home, 3 to Away -> Home stays as designated
- Assign 4 to each -> random assignment (test multiple times)
- Edge case: all players on one team -> warning (handled separately)

---

#### P6.5.1.5 - UI - Update wizard Step 3 header and instructions - Stream A (Dependent)
- **Task ID:** `fd272b7c-3421-4c46-866c-985d1deee923`
- **Status:** IN REVIEW
- **Created:** 2026-02-04T18:28:27.796+00:00

**Goal:** Update the Match Recording Wizard Step 3 (Roster) to include clear instructions for the new team selection behavior.

**Acceptance Criteria:**
- [ ] Header updated to reflect team selection purpose
- [ ] Clear instructions: "Tap to assign: Home (teal) / Away (bronze)"
- [ ] Legend showing color meanings
- [ ] Count display: "Home: X | Away: Y | Not Playing: Z"

**UI Updates:**
```
Step 3: The Roster

Tap players to assign teams:
[Teal dot] Home  [Bronze dot] Away  [Gray dot] Not Playing

Home: 5  |  Away: 3  |  Not Playing: 2

[Player Grid...]
```

**Files Modified:**
- `src/components/organisms/player-select-grid.tsx`

**Dependencies:**
- P6.5.1.2 (tap-cycle working)
- P6.5.1.3 (badges visible)

**Testing:**
- Verify instructions are clear and visible
- Counts update in real-time as players are tapped
- Legend colors match actual card colors

---

#### P6.5.1.6 - Hook - Update useMatchWizard state for team assignments - Stream A (Dependent)
- **Task ID:** `17517c68-ce99-4ac3-b494-6f8131c4da5c`
- **Status:** IN REVIEW
- **Created:** 2026-02-04T18:28:33.938+00:00

**Goal:** Extend the useMatchWizard hook state to track team assignments for each player.

**Acceptance Criteria:**
- [ ] New state field: `teamAssignments: Record<string, 'home' | 'away'>`
- [ ] Only players with team assignment are considered attending
- [ ] State persists across wizard step navigation
- [ ] Clear/reset functionality for team assignments

**State Shape Update:**
```typescript
interface MatchWizardState {
  // ... existing fields
  teamAssignments: Record<string, 'home' | 'away'>  // playerId -> team
}

// Derived: attending players
const attendingPlayers = Object.keys(state.teamAssignments);

// Derived: players by team
const homePlayers = Object.entries(state.teamAssignments)
  .filter(([_, team]) => team === 'home')
  .map(([id]) => id);
const awayPlayers = Object.entries(state.teamAssignments)
  .filter(([_, team]) => team === 'away')
  .map(([id]) => id);
```

**Files Modified:**
- `src/hooks/use-match-wizard.ts`

**Dependencies:**
- Gate 6.5.0 complete (API ready to receive team data)

**Testing:**
- Assign players to teams, navigate away and back -> state preserved
- Clear all -> teamAssignments empty
- Submit match -> team data included in API call

---

#### P6.5.1.7 - Integration - Connect wizard to attendance API with teams - Stream A (Dependent)
- **Task ID:** `2426bd36-0ea9-43cd-9991-8783112e0a41`
- **Status:** IN REVIEW
- **Created:** 2026-02-04T18:28:40.488+00:00

**Goal:** Update the match creation submission flow to send team assignments to the attendance API.

**Acceptance Criteria:**
- [ ] Match creation sends team assignments in attendance payload
- [ ] Format: `{ attendance: [{ playerId, team: 'home' | 'away' }] }`
- [ ] Only attending players (those with team assignment) included
- [ ] Success: match created with team data persisted
- [ ] Error handling: display API errors to user

**Integration Flow:**
```typescript
const submitMatch = async () => {
  // 1. Create match
  const match = await createMatch(matchData);
  
  // 2. Submit attendance with teams
  const attendancePayload = Object.entries(teamAssignments).map(
    ([playerId, team]) => ({ playerId, team })
  );
  await updateAttendance(match.id, { attendance: attendancePayload });
  
  // 3. Navigate to success
};
```

**Files Modified:**
- `src/hooks/use-match-wizard.ts`
- `src/components/organisms/match-wizard/roster-step.tsx`
- `src/app/admin/matches/new/page.tsx`

**Dependencies:**
- P6.5.0.4 (API accepts team)
- P6.5.1.6 (state has teamAssignments)

**Testing:**
- Create match with mixed teams -> verify DB has correct team values
- Create match, check match_attendance records
- API error -> error message displayed, no navigation

---

### Stream B Tasks (Match Details Consolidation)

---

#### P6.5.2.1 - UI - Remove redundant Squad card - Stream B (Dependent)
- **Task ID:** `65ccdcd2-8a62-4e92-ad16-cea88f93960f`
- **Status:** IN REVIEW
- **Created:** 2026-02-05T05:38:44.840+00:00

**Description:** Remove redundant Squad card from match details (Stream B)

---

#### P6.5.2.2 - UI - Add team indicator column to MatchStatsOverview - Stream B (Dependent)
- **Task ID:** `50000d8e-fc4c-41ba-93e5-b72b48ff6a91`
- **Status:** IN REVIEW
- **Created:** 2026-02-05T05:38:45.630+00:00

**Description:** Add team indicator column to MatchStatsOverview (Stream B)

---

#### P6.5.2.3 - UI - Group players by team in stats list - Stream B (Dependent)
- **Task ID:** `e2f569ac-4575-49bd-bc5d-7d216a8a9b9c`
- **Status:** IN REVIEW
- **Created:** 2026-02-05T05:38:46.482+00:00

**Description:** Group players by team in stats list (Stream B)

---

#### P6.5.2.4 - UI - Update empty state for pending submissions - Stream B (Dependent)
- **Task ID:** `bad16a35-2865-46c9-abdb-66d3d601c37d`
- **Status:** IN REVIEW
- **Created:** 2026-02-05T05:38:47.175+00:00

**Description:** Update empty state for pending submissions (Stream B)

---

---

## TODO (13 Tasks)

Tasks that are planned but not yet started.

### Gate 6.5.0 Tasks

None - all Gate tasks are in review.

### Stream B Tasks

---

#### P6.5.2.1 - UI - Remove redundant Squad card from match details - Stream B (Independent)
- **Task ID:** `8a08d7d8-1d10-4d82-aa11-3cdfa1ce80bc`
- **Status:** TODO
- **Created:** 2026-02-04T18:28:51.214+00:00

**Goal:** Remove the redundant "Squad" card from the match details page, keeping only the consolidated stats overview card.

**Acceptance Criteria:**
- [ ] Squad card component/section removed from match details page
- [ ] No duplicate player lists shown
- [ ] Page layout adjusts cleanly after removal
- [ ] No orphaned imports or dead code

**Context:**
Currently the match details page shows two similar cards:
1. Squad card - shows attending players
2. Stats card - shows player stats

These are redundant. The stats card will be enhanced to show all info.

**Files to Modify:**
- `src/app/matches/[id]/page.tsx`
- Remove any squad-specific components if standalone

**Dependencies:** None - this is cleanup that can happen independently.

**Testing:**
- Load match details page -> only one player list visible
- Verify all player info still accessible
- No console errors or missing data

---

#### P6.5.2.2 - UI - Add team indicator to MatchStatsOverview - Stream B (Dependent)
- **Task ID:** `63e0cf4c-5039-4db1-8305-9e5708b86e41`
- **Status:** TODO
- **Created:** 2026-02-04T18:28:56.409+00:00

**Goal:** Add team indicator column to the MatchStatsOverview component showing "H" or "A" badge for each player.

**Acceptance Criteria:**
- [ ] Team badge displayed next to each player name
- [ ] Home players: teal "H" badge
- [ ] Away players: bronze "A" badge
- [ ] Legacy matches (no team data): no badge shown
- [ ] Badge styling matches PlayerSelectCard badges

**Badge Implementation:**
```tsx
{player.team && (
  <span className={cn(
    "w-5 h-5 rounded-full text-white text-xs font-bold flex items-center justify-center",
    player.team === 'home' ? 'bg-teal-500' : 'bg-bronze-500'
  )}>
    {player.team === 'home' ? 'H' : 'A'}
  </span>
)}
```

**Files to Modify:**
- `src/components/organisms/match-stats-overview.tsx`

**Dependencies:**
- Gate 6.5.0.1 (bronze colors)
- Gate 6.5.0.3 (team data available in DB)

**Testing:**
- View match with team assignments -> badges visible
- View legacy match without team data -> no badges
- Badge colors correct (teal for H, bronze for A)

---

#### P6.5.2.3 - UI - Group players by team in stats list - Stream B (Dependent)
- **Task ID:** `85dbccd1-b1dd-4ad7-a8f5-2cf04603ae50`
- **Status:** TODO
- **Created:** 2026-02-04T18:29:02.431+00:00

**Goal:** Organize the player stats list into two sections: Home Team and Away Team.

**Acceptance Criteria:**
- [ ] Players grouped under "HOME TEAM" and "AWAY TEAM" headers
- [ ] Section headers styled distinctly (teal for Home, bronze for Away)
- [ ] Empty section hidden if no players on that team
- [ ] Legacy matches (no team data): single ungrouped list

**Layout Structure:**
```
+------------------------------------------+
| HOME TEAM                                |
| [Avatar] Player 1  H  2G 1A  Submitted   |
| [Avatar] Player 2  H  1G 0A  Submitted   |
+------------------------------------------+
| AWAY TEAM                                |
| [Avatar] Player 3  A  1G 0A  Submitted   |
| [Avatar] Player 4  A  0G 1A  Pending     |
+------------------------------------------+
```

**Files to Modify:**
- `src/components/organisms/match-stats-overview.tsx`

**Dependencies:**
- P6.5.2.2 (team badges working)
- Gate 6.5.0.3 (team data in DB)

**Testing:**
- Mixed team match -> two sections visible
- All players on one team -> only that section shown
- Legacy match -> ungrouped list (backward compatible)

---

#### P6.5.2.4 - UI - Update empty state for pending submissions - Stream B (Dependent)
- **Task ID:** `dba48a01-da60-41af-bd13-35f4d7ef29c8`
- **Status:** TODO
- **Created:** 2026-02-04T18:29:08.582+00:00

**Goal:** Update the empty/pending state messaging in the consolidated match stats view.

**Acceptance Criteria:**
- [ ] Clear message: "Awaiting stats from X players"
- [ ] Pending players listed with "Pending" status indicator
- [ ] Current user sees "Submit My Stats" CTA if they haven't submitted
- [ ] Message updates dynamically as players submit

**Empty State Variants:**
1. **All pending**: "No stats submitted yet. Be the first!"
2. **Some pending**: "Awaiting stats from 3 players"
3. **Current user pending**: Prominent "Submit My Stats" button
4. **All submitted**: No pending message, just the stats list

**Files to Modify:**
- `src/components/organisms/match-stats-overview.tsx`
- Match details page (CTA button placement)

**Dependencies:**
- P6.5.2.1 (redundant card removed)
- P6.5.2.3 (grouping in place)

**Testing:**
- No submissions -> "No stats submitted yet" message
- Partial submissions -> count of pending players shown
- Current user pending -> CTA button visible and functional
- All submitted -> clean stats list, no pending messaging

---

#### P6.5.2.5 - UI - Add mini pitch placeholder - Stream B (Nice-to-have)
- **Task ID:** `33fdf65c-b2ac-400c-aefd-25dcde50d3ab`
- **Status:** TODO
- **Created:** 2026-02-05T05:38:47.196+00:00

**Description:** Add mini pitch placeholder (Stream B) - Nice-to-have

---

### Stream C Tasks (Goal Counter Animation)

---

#### P6.5.3.1 - UI - Create GoalpostSvg component - Stream C (Dependent)
- **Task ID:** `49abc907-c6b0-4c58-85a6-3c759ef72081`
- **Status:** TODO
- **Created:** 2026-02-04T18:29:21.526+00:00

**Goal:** Create a reusable SVG component that renders the teal goalpost with diamond net pattern, matching the provided asset.

**Acceptance Criteria:**
- [ ] SVG component renders goalpost frame in teal-500
- [ ] Diamond/crosshatch net pattern in teal-300 with lighter opacity
- [ ] 3D perspective view matching the reference asset
- [ ] Viewbox optimized for mobile display (responsive)
- [ ] Props: `width`, `height`, `className`, `netRipple?: boolean`
- [ ] Net area clearly defined for ball animation target

**SVG Structure:**
```tsx
<svg viewBox="0 0 200 150" className={className}>
  {/* Goalpost frame - teal-500 */}
  <path d="..." stroke="currentColor" className="text-teal-500" />
  
  {/* Net pattern - teal-300, lighter opacity */}
  <g className="text-teal-300 opacity-60">
    {/* Diamond pattern paths */}
  </g>
</svg>
```

**Reference Asset:**
- `Gemini_Generated_Image_iitrkdiitrkdiitr.png` (teal goalpost)

**Files to Create:**
- `src/components/atoms/goalpost-svg.tsx`

**Dependencies:**
- Gate 6.5.0.1 (teal colors confirmed, though already exist)

**Testing:**
- Render at various sizes (100px, 200px, 300px width)
- Colors match teal palette
- Net pattern visible and proportional
- SVG scales cleanly without distortion

---

#### P6.5.3.2 - UI - Create FootballSvg component - Stream C (Dependent)
- **Task ID:** `11f6f9a6-cf34-47ae-9a63-7dece17151b7`
- **Status:** TODO
- **Created:** 2026-02-04T18:29:28.771+00:00

**Goal:** Create a reusable SVG component that renders the bronze/orange football with classic pentagon pattern, matching the provided asset.

**Acceptance Criteria:**
- [ ] SVG renders classic soccer ball pattern
- [ ] Hexagonal panels: bronze-400 (orange)
- [ ] Pentagonal panels: bronze-700 (rust/dark)
- [ ] Seams/outline: bronze-800
- [ ] Props: `size`, `className`, `animate?: boolean`
- [ ] Optional subtle rotation animation when `animate={true}`

**SVG Structure:**
```tsx
<svg viewBox="0 0 100 100" width={size} height={size} className={className}>
  {/* Ball outline */}
  <circle cx="50" cy="50" r="48" className="fill-bronze-400 stroke-bronze-800" />
  
  {/* Pentagon panels - bronze-700 */}
  <path d="..." className="fill-bronze-700" />
  
  {/* Hexagon panels - bronze-400 (already base) */}
  {/* Seam lines - bronze-800 */}
  <path d="..." className="stroke-bronze-800" strokeWidth="1.5" />
</svg>
```

**Reference Asset:**
- `Gemini_Generated_Image_53tgk553tgk553tg.png` (bronze football)

**Files to Create:**
- `src/components/atoms/football-svg.tsx`

**Dependencies:**
- Gate 6.5.0.1 (bronze colors available)

**Testing:**
- Render at 32px, 48px, 64px sizes
- Colors match bronze palette from asset
- Pattern recognizable as soccer ball
- Animation smooth if enabled

---

#### P6.5.3.3 - UI - Create GoalAnimation component - Stream C (Dependent)
- **Task ID:** `070313dc-43ab-4444-b9db-2a6dfc589f86`
- **Status:** TODO
- **Created:** 2026-02-04T18:29:37.526+00:00

**Goal:** Create a Framer Motion animation component that animates the football flying into the goalpost net.

**Acceptance Criteria:**
- [ ] Ball starts off-screen (below goalpost)
- [ ] Ball animates upward with slight arc trajectory
- [ ] Duration: 400ms, Easing: easeOut
- [ ] Ball scales down as it "enters" the net (perspective)
- [ ] Ball fades out after reaching net
- [ ] Callback fires when animation completes
- [ ] Debounced: rapid triggers queue animations

**Animation Sequence:**
```
1. Ball at (x: 50%, y: 120%, scale: 0.8, opacity: 1)
2. Ball moves along cubic-bezier curve to (x: 50%, y: 40%)
3. Ball scales to 0.5 as it "recedes" into net
4. Ball opacity fades to 0
5. onComplete callback fires
```

**Framer Motion Implementation:**
```tsx
const ballVariants = {
  initial: { y: '120%', scale: 0.8, opacity: 1 },
  animate: { 
    y: '40%', 
    scale: 0.5, 
    opacity: 0,
    transition: { 
      duration: 0.4, 
      ease: 'easeOut',
      opacity: { delay: 0.3, duration: 0.1 }
    }
  }
};
```

**Files to Create:**
- `src/components/molecules/goal-animation.tsx`

**Dependencies:**
- P6.5.3.1 (GoalpostSvg)
- P6.5.3.2 (FootballSvg)

**Testing:**
- Trigger animation -> ball flies smoothly into goal
- Animation is 60fps (check with DevTools)
- Callback fires exactly once per animation
- Rapid clicks -> animations queue, don't overlap

---

#### P6.5.3.4 - UI - Create GoalCounter organism - Stream C (Dependent)
- **Task ID:** `5e28ac64-3622-4bbf-be36-1278c9eccda7`
- **Status:** TODO
- **Created:** 2026-02-04T18:29:46.478+00:00

**Goal:** Create the complete GoalCounter organism that combines the goalpost, ball animation, count display, and interaction handling.

**Acceptance Criteria:**
- [ ] Displays GoalpostSvg as main visual
- [ ] Tapping goalpost area triggers GoalAnimation + increments count
- [ ] Count displayed prominently below goalpost
- [ ] [-] button available for decrementing (no animation)
- [ ] Count cannot go below 0
- [ ] Subtle tap feedback (scale pulse on goalpost)
- [ ] "Tap goalpost to add" hint text

**Layout:**
```
+----------------------------------+
|                                  |
|     [=====GOALPOST=====]         |
|     |    NET AREA     |          |
|     |   (tap target)  |          |
|     +-----------------+          |
|                                  |
|          GOALS: 3                |
|     [Tap goalpost to add]        |
|                                  |
|     [-]              [reset]     |
+----------------------------------+
```

**Props Interface:**
```typescript
interface GoalCounterProps {
  value: number;
  onChange: (value: number) => void;
  max?: number;  // Optional max limit
  disabled?: boolean;
}
```

**Files to Create:**
- `src/components/organisms/goal-counter.tsx`

**Dependencies:**
- P6.5.3.3 (GoalAnimation working)

**Testing:**
- Tap goalpost -> animation plays, count increments
- Tap [-] -> count decrements, no animation
- Count at 0 -> [-] disabled
- Props onChange called with new value

---

#### P6.5.3.5 - UI - Implement hat-trick milestone system - Stream C (Dependent)
- **Task ID:** `a54aaec8-6733-49ef-9e8c-f47448b89c47`
- **Status:** TODO
- **Created:** 2026-02-04T18:29:56.713+00:00

**Goal:** Add the hat-trick milestone celebration system that triggers special animations and color changes at 3, 6, 9... goals.

**Acceptance Criteria:**
- [ ] Milestone triggers at 3, 6, 9, 12... goals
- [ ] Particle burst animation emanates from count number
- [ ] Count number color changes at each milestone threshold
- [ ] Number scales up 1.2x then springs back on milestone
- [ ] Glow effect pulses behind number
- [ ] Colors persist until next threshold
- [ ] Decrementing reverts color appropriately

**Color Progression:**
| Goals | Color Class |
|-------|-------------|
| 0-2 | `text-white` |
| 3-5 | `text-bronze-400` |
| 6-8 | `text-bronze-500` |
| 9-11 | `text-bronze-600` |
| 12+ | `text-bronze-700` |

**Particle Burst Config:**
```typescript
const milestoneConfigs = {
  3: { particleCount: 8, spread: 60, distance: 40 },   // Hat-trick
  6: { particleCount: 12, spread: 90, distance: 60 },  // Double
  9: { particleCount: 16, spread: 120, distance: 80 }, // Triple
  12: { particleCount: 20, spread: 120, distance: 100 }, // Quadruple
};
```

**Milestone Animation Sequence:**
1. Standard goal animation completes
2. 200ms delay
3. Number scales to 1.2x (spring)
4. Particles burst radially from number
5. Glow pulses behind number
6. Color transitions to new milestone color
7. Celebration fades after 800ms

**Files to Modify:**
- `src/components/organisms/goal-counter.tsx`
- New: `src/components/molecules/milestone-celebration.tsx` (optional)

**Dependencies:**
- P6.5.3.4 (GoalCounter base working)
- Gate 6.5.0.1 (bronze colors)

**Testing:**
- Score 3 goals -> hat-trick celebration, color to bronze-400
- Score 6 goals -> double hat-trick, larger burst, bronze-500
- Decrement from 6 to 5 -> color stays bronze-400
- Decrement from 3 to 2 -> color reverts to white
- Rapid goals across milestone -> animation queues properly

---

#### P6.5.3.6 - Integration - Integrate GoalCounter into stats wizard - Stream C (Dependent)
- **Task ID:** `c6d1ac90-2c41-488b-abd3-fb34d36b8812`
- **Status:** TODO
- **Created:** 2026-02-04T18:30:05.382+00:00

**Goal:** Replace the plain goal counter in the stats wizard Screen 2 (Performance) with the new animated GoalCounter component.

**Acceptance Criteria:**
- [ ] GoalCounter replaces existing goal input in Screen 2
- [ ] Assists counter remains as simple counter (unchanged)
- [ ] State properly connected to wizard form state
- [ ] Goal count persists when navigating wizard steps
- [ ] Layout balanced: GoalCounter prominent, assists below
- [ ] Match score reference still visible for context

**Screen 2 Layout Update:**
```
+----------------------------------+
|         GOALS                    |
|                                  |
|     [=====GOALPOST=====]         |
|     |    NET AREA     |          |
|     +-----------------+          |
|          3                       |  <- Animated count with milestone colors
|     [-]                          |
|                                  |
+----------------------------------+
|         ASSISTS                  |
|           [ 1 ]                  |  <- Simple counter
|        [-]   [+]                 |
+----------------------------------+
|    Match Score: 5 - 3            |
+----------------------------------+
```

**Files to Modify:**
- `src/app/matches/[id]/stats/submit/page.tsx` (or relevant wizard page)
- Stats wizard step 2 component

**Dependencies:**
- P6.5.3.5 (milestone system complete)
- P6.5.3.4 (GoalCounter working)

**Testing:**
- Open stats wizard, navigate to Screen 2
- Tap goalpost -> animation plays, count updates
- Milestone at 3 goals -> celebration visible
- Navigate to Screen 3 and back -> count preserved
- Submit stats -> correct goal count sent to API

---

#### P6.5.3.7 - Polish - Add haptic feedback on goal - Stream C (Optional)
- **Task ID:** `f1abbd4a-ca9f-41ac-ad3f-fcd70183fc6d`
- **Status:** TODO
- **Created:** 2026-02-04T18:30:11.140+00:00

**Goal:** Add haptic (vibration) feedback when scoring goals for enhanced mobile experience.

**Acceptance Criteria:**
- [ ] Standard goal: light vibration (20ms)
- [ ] Milestone goal: stronger vibration pattern (50ms-30ms-50ms)
- [ ] Only triggers on devices that support Vibration API
- [ ] Graceful fallback: no error if unsupported
- [ ] Can be disabled via user preference (future)

**Implementation:**
```typescript
const triggerHaptic = (type: 'goal' | 'milestone') => {
  if (!navigator.vibrate) return;
  
  if (type === 'goal') {
    navigator.vibrate(20);
  } else {
    navigator.vibrate([50, 30, 50]); // Pattern for milestone
  }
};
```

**Files to Modify:**
- `src/components/organisms/goal-counter.tsx`
- Possibly new: `src/lib/haptics.ts` utility

**Dependencies:**
- P6.5.3.4 (GoalCounter working)

**Testing:**
- Test on mobile device with haptics
- Standard goal -> light vibration
- Hat-trick -> stronger pattern
- Desktop browser -> no errors, no vibration
- Check no console warnings about unsupported API

---

#### P6.5.3.8 - Polish - Add net ripple effect - Stream C (Nice-to-have)
- **Task ID:** `66cade7c-5c22-4f36-b2f1-f247422419e3`
- **Status:** TODO
- **Created:** 2026-02-04T18:30:17.254+00:00

**Goal:** Add a subtle ripple effect to the goalpost net when the ball "hits" it, enhancing the visual feedback.

**Acceptance Criteria:**
- [ ] Net lines animate outward from ball impact point
- [ ] Ripple effect lasts ~300ms
- [ ] Effect is subtle, not distracting
- [ ] Works with SVG path animation or Framer Motion
- [ ] Performance: no frame drops during animation

**Animation Concept:**
```
1. Ball reaches net area
2. Net paths at impact point distort outward
3. Distortion ripples outward in concentric pattern
4. Net returns to original position (spring)
```

**Implementation Options:**
1. **SVG SMIL animation**: Animate path `d` attribute
2. **Framer Motion**: Animate individual net line positions
3. **CSS transforms**: Scale/translate net sections

**Files to Modify:**
- `src/components/atoms/goalpost-svg.tsx` (add ripple capability)
- `src/components/molecules/goal-animation.tsx` (trigger ripple)

**Dependencies:**
- P6.5.3.1 (GoalpostSvg structure)
- P6.5.3.3 (GoalAnimation timing)

**Testing:**
- Score goal -> net visibly reacts
- Animation smooth at 60fps
- Effect doesn't interfere with next goal animation
- Works on mobile viewports

---

## IN PROGRESS (0 Tasks)

No tasks are currently in progress.

---

## Phase 6.5 Overview

### Streams

| Stream | Name | Status | Tasks |
|--------|------|--------|-------|
| Gate 6.5.0 | Foundation (Theme + DB) | In Review | 5 |
| Stream A | Squad Allocation UI | In Review | 7 |
| Stream B | Match Details Consolidation | Mixed (In Review + TODO) | 6 |
| Stream C | Goal Counter Animation | TODO | 8 |

### Dependency Map

```
Gate 6.5.0.1 (Bronze Colors) ─────────────────┬──> P6.5.1.1 ──> P6.5.1.2 ──> P6.5.1.3
                                              │              │
Gate 6.5.0.3 (DB Column) ───> Gate 6.5.0.4 ──┼──> P6.5.1.6 ──┼──> P6.5.1.7
                             (API Update)     │              │
                             Gate 6.5.0.5 ────┼──> P6.5.2.2 ──┴──> P6.5.2.3
                             (Validation)     │              │
                                              └──> P6.5.3.1 ──> P6.5.3.2 ──> P6.5.3.3
                                                              │              │
                                                              └──> P6.5.3.4 ──> P6.5.3.5
                                                                             │
                                                                             ├──> P6.5.3.6
                                                                             ├──> P6.5.3.7 (Optional)
                                                                             └──> P6.5.3.8 (Nice-to-have)
```

---

*Document generated automatically from Kanban server data.*
