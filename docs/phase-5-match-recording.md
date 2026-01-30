# Phase 5 - Match Recording Plan

This document details the Phase 5 work breakdown and parallelizable streams. It is scoped to the Match Recording requirements in `docs/tasks.md` (sections 5.1, 5.2, 5.3).

## Goals

- Enable admins to record matches through a guided 4-step wizard.
- Provide API endpoints for match CRUD operations and attendance tracking.
- Display matches in a list view accessible to all authenticated users.
- Generate shareable links for matches.
- Integrate with Dynamic Notch for admin quick-entry.

## Dependencies

### From Previous Phases
| Dependency | Source | Status |
|------------|--------|--------|
| Role-based access control (guards) | Phase 4.1 | ✅ Done |
| `AdminGuard` component | Phase 4.1 | ✅ Done |
| `useCurrentUser` hook | Phase 3 | ✅ Done |
| `WizardLayout` template | Phase 2.1 | ✅ Done |
| `CalendarWidget` organism | WP3 / Phase 5.2.1 | ✅ Done |
| `TimeSelector` molecule | Phase 1.3 | ✅ Done |
| `Pill` atom (for venue selection) | Phase 1.2 | ✅ Done |
| `Counter` molecule (for scores) | Phase 1.3 | ✅ Done |
| `Slider` atom (for intensity/opposition) | Phase 1.2 | ✅ Done |
| `MatchCard` organism | Phase 5.3 | ✅ Done |

### Data Model Dependencies
All required tables from `data-model-spec.md`:
- `matches` - Match records
- `venues` - Venue list (active venues for selection)
- `seasons` - Active season for match association
- `players` - Player roster for attendance
- `match_attendance` - Player attendance records

---

## Parallel Streams

Phase 5 is organized into **3 parallel streams** that can be developed concurrently after the Gate is completed.

### Gate 5.0 - Match Recording API Foundation

This gate must complete before UI streams can fully function. The API provides the data layer for all UI work.

| Task ID | Task Name | Duration | Notes |
|---------|-----------|----------|-------|
| 5.0.1 | `POST /api/matches` - Create match shell | 1 | Creates match with date, time, venue, format, intensity, opposition, scores |
| 5.0.2 | `PATCH /api/matches/:id` - Update match details | 0.5 | Update any match field (before finalization) |
| 5.0.3 | `DELETE /api/matches/:id` - Soft delete match | 0.5 | Sets `deleted_at` timestamp |
| 5.0.4 | `POST /api/matches/:id/attendance` - Record attendance | 0.5 | Bulk upsert player attendance |
| 5.0.5 | `GET /api/matches` - List matches | 0.5 | With season filter, pagination |
| 5.0.6 | `GET /api/matches/:id` - Get match details | 0.5 | Include venue, attendance count |
| 5.0.7 | `GET /api/matches/:id/shareable-link` - Generate link | 0.5 | Creates unique token if not exists |

**Gate Acceptance Criteria:**
- [ ] All endpoints require authentication via middleware.
- [ ] Match creation associates match with current active season.
- [ ] `recorded_by_admin_id` is set from session.
- [ ] Soft delete sets `deleted_at` and excludes from default queries.
- [ ] Attendance endpoint validates player exists and is not archived.
- [ ] Shareable link generates unique token and stores in `matches.shareable_link`.

**API Request/Response Contracts:**

```typescript
// POST /api/matches
interface CreateMatchRequest {
  match_date: string        // ISO date: "2026-01-30"
  match_time: string        // HH:MM format: "18:00"
  venue_id: string          // UUID
  format: '5-a-side' | '6-a-side' | '7-a-side'
  intensity_level?: number  // 1-5
  opposition_level?: number // 1-5
  home_score?: number       // >= 0
  away_score?: number       // >= 0
}

// POST /api/matches/:id/attendance
interface RecordAttendanceRequest {
  player_ids: string[]      // Array of player UUIDs who attended
}
```

---

## Stream A - Match Recording Wizard (Admin)

**Dependency:** Gate 5.0 (API must be available)
**Protected By:** `AdminGuard`

This stream implements the 4-screen wizard for recording a new match.

### Wizard State Management

| Task ID | Task Name | Duration | Notes |
|---------|-----------|----------|-------|
| A.1 | Create `useMatchWizard` hook | 1 | State machine for wizard steps, form data, validation |
| A.2 | Create match wizard page route | 0.5 | `/admin/matches/new` with `WizardLayout` |

**Wizard State Shape:**
```typescript
interface MatchWizardState {
  currentStep: 1 | 2 | 3 | 4
  data: {
    // Step 1: The Event
    matchDate: Date | null
    matchTime: string | null
    venueId: string | null
    
    // Step 2: The Setup
    format: '5-a-side' | '6-a-side' | '7-a-side'
    intensityLevel: number  // 1-5
    oppositionLevel: number // 1-5
    
    // Step 3: The Roster
    attendingPlayerIds: string[]
    
    // Step 4: The Outcome
    homeScore: number
    awayScore: number
  }
  isSubmitting: boolean
  error: string | null
}
```

### Screen 1: The Event

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| A.3 | Implement Event step UI | 1.5 | A.1, A.2 | CalendarWidget + TimeSelector + VenuePills |
| A.4 | Fetch active venues hook | 0.5 | 5.0.5 | `useVenues({ active: true })` |
| A.5 | Create `VenuePillGroup` molecule | 1 | - | Horizontal scrollable pill group for venue selection |

**Screen 1 Acceptance Criteria:**
- [ ] Calendar defaults to today's date.
- [ ] Time selector defaults to nearest 15-minute increment from current time.
- [ ] Only active venues are shown as pills.
- [ ] Venue selection is single-select (tapping new venue deselects previous).
- [ ] Next button enabled only when date, time, and venue are selected.

### Screen 2: The Setup

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| A.6 | Implement Setup step UI | 1 | A.1 | Format selector + Intensity slider + Opposition slider |
| A.7 | Create `FormatSegmentedControl` molecule | 0.75 | - | 3-option segmented control (5/6/7-a-side) |
| A.8 | Create `LabeledSlider` molecule | 0.75 | - | Slider with emoji/label indicators |

**Screen 2 Acceptance Criteria:**
- [ ] Format defaults to 5-a-side.
- [ ] Intensity slider shows emoji labels (1=😴, 3=😊, 5=🔥).
- [ ] Opposition slider shows descriptive labels (1="Beginners", 3="Average", 5="Pros").
- [ ] All fields have sensible defaults, so Next is always enabled.

### Screen 3: The Roster

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| A.9 | Implement Roster step UI | 1.5 | A.1 | Player grid with selection |
| A.10 | Fetch active players hook | 0.5 | - | `usePlayers({ archived: false })` |
| A.11 | Create `PlayerSelectCard` molecule | 1 | - | Avatar + name with selected state |
| A.12 | Create `PlayerSelectGrid` organism | 1 | A.11 | Grid layout with Select All / Clear buttons |

**Screen 3 Acceptance Criteria:**
- [ ] Shows all non-archived players in a grid (3-4 columns on mobile).
- [ ] Tapping a player toggles their selection.
- [ ] Selected state: teal-500 border, slight scale up.
- [ ] Unselected state: faded opacity, muted border.
- [ ] "Select All" button selects all players.
- [ ] "Clear" button deselects all players.
- [ ] Next button enabled only when at least 1 player is selected.

### Screen 4: The Outcome

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| A.13 | Implement Outcome step UI | 1 | A.1 | Score display with counters |
| A.14 | Create `ScoreDisplay` organism | 1 | - | Large "Us vs Them" score with +/- controls |
| A.15 | Integrate wizard submission | 1 | 5.0.1, 5.0.4 | Submit match + attendance, handle success/error |

**Screen 4 Acceptance Criteria:**
- [ ] Large score display (Us on left, Them on right).
- [ ] +/- buttons for each score, minimum 0.
- [ ] "Create Match" button with pulse animation on hover.
- [ ] On success: Toast notification + redirect to match list.
- [ ] On error: Show error message, allow retry.
- [ ] Creates match record AND attendance records in one flow.

### Wizard Navigation & Transitions

| Task ID | Task Name | Duration | Notes |
|---------|-----------|----------|-------|
| A.16 | Wizard navigation (Next/Back) | 0.5 | Step validation, progress indicator |
| A.17 | Horizontal slide transitions | 0.5 | Framer Motion for step transitions |

**Stream A Total Duration:** ~12.5 units

---

## Stream B - Match List View

**Dependency:** Gate 5.0.5, 5.0.6 (List and detail APIs)
**Accessible To:** All authenticated users

This stream implements the match list for viewing recorded matches.

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| B.1 | Create matches list page | 1 | - | `/matches` route with layout |
| B.2 | Implement `useMatches` hook | 0.75 | 5.0.5 | Fetch matches with TanStack Query, season filter |
| B.3 | Season filter dropdown | 0.75 | - | Select component for filtering by season |
| B.4 | Match list grouped by month | 1 | B.2 | Group matches by month, section headers |
| B.5 | Empty state illustration | 0.5 | - | "No matches yet" illustration with CTA for admins |
| B.6 | Loading skeleton state | 0.5 | - | Skeleton cards while loading |
| B.7 | Match card click navigation | 0.5 | - | Navigate to match detail page (placeholder for Phase 6+) |

**Stream B Acceptance Criteria:**
- [ ] Matches displayed in chronological order (newest first).
- [ ] Grouped by month with sticky headers.
- [ ] Each match shows: date, venue, score, attendance count.
- [ ] Season dropdown filters matches (default: current season).
- [ ] Empty state shown when no matches in selected season.
- [ ] Loading skeletons match MatchCard dimensions.

**Stream B Total Duration:** ~5 units

---

## Stream C - Dynamic Notch Integration

**Dependency:** Stream A (Wizard complete), Gate 5.0
**Protected By:** `AdminGuard`

This stream adds the "Record Match" quick-action for admins via the Dynamic Notch.

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| C.1 | Update `NotchContent` for admin state | 1 | A.15 | Show "Record Match" action when no pending actions |
| C.2 | Add admin context to Dynamic Notch | 0.5 | - | Role-aware content switching |
| C.3 | Navigation from notch to wizard | 0.5 | A.2 | Button navigates to `/admin/matches/new` |

**Stream C Acceptance Criteria:**
- [ ] Admin users see "Record Match" button in Dynamic Notch.
- [ ] Regular players do not see admin actions.
- [ ] Tapping "Record Match" navigates to wizard.
- [ ] Notch can show other context (pending votes, etc.) - leave extensible.

**Stream C Total Duration:** ~2 units

---

## Component Dependency Summary

### New Molecules (Stream A)

| Component | Purpose | Atoms Used |
|-----------|---------|------------|
| `VenuePillGroup` | Horizontal scrollable venue selection | `Pill` |
| `FormatSegmentedControl` | 5/6/7-a-side selector | `Button` or custom |
| `LabeledSlider` | Slider with dynamic labels | `Slider`, `Typography` |
| `PlayerSelectCard` | Selectable player card | `AvatarImage`, `Typography`, `Card` |

### New Organisms (Stream A)

| Component | Purpose | Molecules Used |
|-----------|---------|----------------|
| `PlayerSelectGrid` | Grid of selectable players | `PlayerSelectCard` |
| `ScoreDisplay` | Large score with +/- controls | `Counter`, `Typography` |

### Existing Components Used

| Component | Location | Used In |
|-----------|----------|---------|
| `WizardLayout` | templates/ | Wizard page |
| `CalendarWidget` | organisms/ | Step 1 |
| `TimeSelector` | molecules/ | Step 1 |
| `Pill` | atoms/ | VenuePillGroup |
| `Counter` | molecules/ | ScoreDisplay |
| `Slider` | atoms/ | LabeledSlider |
| `MatchCard` | organisms/ | Match list |
| `DynamicNotch` | organisms/ | Stream C |

---

## Parallelization Map

```
Gate 5.0 (API) ─────────────────────────────┐
    │                                        │
    ├── Stream A (Wizard) ──────────────────►│
    │       │                                │
    │       ├── A.1-A.2 (State/Route)        │
    │       │       │                        │
    │       │       ├── A.3-A.5 (Step 1) ──►│
    │       │       ├── A.6-A.8 (Step 2) ──►│  (can run parallel)
    │       │       ├── A.9-A.12 (Step 3) ─►│
    │       │       └── A.13-A.15 (Step 4) ►│
    │       │               │                │
    │       └── A.16-A.17 (Nav/Transitions) │
    │                                        │
    ├── Stream B (Match List) ──────────────►│  (can run parallel with A)
    │       │                                │
    │       └── B.1-B.7 (List UI)            │
    │                                        │
    └── Stream C (Notch) ───────────────────►│  (after Stream A)
            │                                │
            └── C.1-C.3 (Notch integration)  │
                                             │
                                             ▼
                                    Phase 5 Complete
```

**Suggested Execution Order Per Stream:**

1. **Gate 5.0:** API endpoints first (blocking).
2. **Parallel after Gate:**
   - Stream A: Wizard state → Route → Step 1 → Step 2 → Step 3 → Step 4 → Nav
   - Stream B: List page → useMatches → Season filter → Grouped list → Empty state
3. **After Stream A:** Stream C (Notch integration)

---

## Definition of Done for Phase 5

- [ ] All API endpoints return correct responses and handle errors.
- [ ] Admin can record a match through the 4-step wizard.
- [ ] Match is created with attendance records.
- [ ] All authenticated users can view the match list.
- [ ] Match list filters by season.
- [ ] Empty states are implemented with illustrations (or placeholders).
- [ ] Admin sees "Record Match" in Dynamic Notch.
- [ ] No lint errors in files touched by Phase 5 work.
- [ ] Wizard transitions are smooth (Framer Motion).

---

## Test Scenarios

### Happy Path
1. Admin navigates to match wizard.
2. Selects date (today), time (nearest hour), venue (first active).
3. Selects format (5-a-side), sets intensity (3), opposition (3).
4. Selects 10 players from roster.
5. Sets score (3-2).
6. Submits → Match created, redirected to list.
7. New match visible in list.

### Edge Cases
- No active venues → Show empty state on Step 1.
- No players → Show empty state on Step 3.
- Duplicate date/time/venue → API warning (not blocking).
- Network error on submit → Show error, allow retry.
- Zero score (0-0) → Should be valid.

---

## Open Questions and Assumptions

- **Assumption:** Match date can be past or future (admins may record matches retroactively).
- **Assumption:** Home score is "Us" (our team), away score is "Them" (opposition).
- **Assumption:** Shareable link generation is on-demand, not automatic.
- **Question:** Should there be a match detail page in Phase 5, or defer to Phase 6?
  - **Suggested:** Defer to Phase 6 (Stats Logging), match list is sufficient for Phase 5.

---

## Estimated Duration

| Stream | Duration (units) |
|--------|------------------|
| Gate 5.0 (API) | 4 |
| Stream A (Wizard) | 12.5 |
| Stream B (Match List) | 5 |
| Stream C (Notch) | 2 |
| **Total (sequential)** | 23.5 |
| **Total (with parallelism)** | ~15 |

With 2 agents working in parallel (one on Stream A, one on Stream B after Gate), Phase 5 can complete in approximately **15 units**.

---

*Document Version: 1.0*
*Created: 2026-01-30*
*Based on: tasks.md Phase 5, data-model-spec.md, design-spec.md*
