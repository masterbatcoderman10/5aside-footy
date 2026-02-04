# 5Aside Footy - Development Task Breakdown

This document outlines the complete development roadmap for the 5Aside Footy application, organized into logical phases with dependencies clearly marked.

---

## Phase 0: Project Foundation

### 0.1 Project Setup
- [x] Initialize Next.js 14+ project with App Router and TypeScript (strict mode)
- [x] Configure ESLint and Prettier with project rules
- [x] Set up Tailwind CSS with custom teal color palette from design-spec
- [x] Install and configure shadcn/ui component library
- [x] Install Effect-TS for functional logic
- [x] Install Framer Motion for animations
- [x] Install TanStack Query for server state management
- [x] Set up project directory structure following Atomic Design:
  - `src/components/atoms/`
  - `src/components/molecules/`
  - `src/components/organisms/`
  - `src/components/templates/`
  - `src/lib/` (utilities, supabase client, etc.)
  - `src/hooks/`
  - `src/types/`
- [x] Configure path aliases in tsconfig.json (`@/components`, `@/lib`, etc.)

### 0.2 Supabase Setup
- [x] Create Supabase project
- [x] Enable Google OAuth authentication
- [x] Configure Google OAuth client (redirect URI, client ID/secret)
- [x] Set up Supabase Storage bucket for profile pictures
- [x] Generate TypeScript types from Supabase schema
- [x] Create Supabase client utility (`src/lib/supabase/client.ts`)
- [x] Create Supabase server client for Server Components

### 0.3 Database Schema (Migrations)
**Dependency:** 0.2 Supabase Setup

- [x] Create migration: Enable UUID extension
- [x] Create migration: `users` table with phone auth fields
- [x] Create migration: `players` table with profile fields
- [x] Create migration: `seasons` table
- [x] Create migration: `venues` table
- [x] Create migration: `matches` table
- [x] Create migration: `match_attendance` table
- [x] Create migration: `match_stats` table
- [x] Create migration: `goal_details` table
- [x] Create migration: `player_ratings` table
- [x] Create migration: `votes` table
- [x] Create migration: `stat_contestations` table
- [x] Create migration: `contestation_resolutions` table
- [x] Create migration: `notifications` table
- [x] Create migration: `match_stat_approvals` table
- [x] Create migration: `season_summaries` table
- [x] Create migration: All foreign key constraints
- [x] Create migration: All indexes per data-model-spec
- [x] Create migration: Check constraints (rating ranges, score >= 0, etc.)
- [x] Create migration: `updated_at` trigger function
- [x] Create migration: Single active season constraint trigger
- [x] Seed initial data: First season, default venues

### 0.4 Row Level Security (RLS)
**Dependency:** 0.3 Database Schema

- [x] Enable RLS on all tables
- [x] RLS Policy: `users` - Users can read own record, admins can read all
- [x] RLS Policy: `players` - All authenticated users can read, admins can insert/update
- [x] RLS Policy: `seasons` - All authenticated users can read, super_admin can manage
- [x] RLS Policy: `venues` - All authenticated users can read, super_admin can manage
- [x] RLS Policy: `matches` - All authenticated users can read, admins can insert/update
- [x] RLS Policy: `match_attendance` - All authenticated can read, admins can manage
- [x] RLS Policy: `match_stats` - All authenticated can read, players can insert own, admins can manage
- [x] RLS Policy: `goal_details` - All authenticated can read, players can manage own
- [x] RLS Policy: `player_ratings` - Ratees can read own aggregated ratings, admins can read all
- [x] RLS Policy: `votes` - Results visible to all, individual votes visible to admins only
- [x] RLS Policy: `stat_contestations` - Players can read/create own, admins can read all
- [x] RLS Policy: `contestation_resolutions` - Players can read own, admins can manage
- [x] RLS Policy: `notifications` - Users can read/update own only
- [x] RLS Policy: `match_stat_approvals` - Admins can manage, all can read status

---

## Phase 1: Core UI Components (Atoms & Molecules)

### 1.1 Design System Setup
- [x] Define CSS custom properties for teal palette in globals.css
- [x] Configure shadcn/ui theme with teal colors
- [x] Set up typography scale (Display, H1-H3, Body, Caption, Micro)
- [x] Configure Lucide icons with 2px stroke weight

### 1.2 Atoms
- [x] `Button` - Primary (teal-500), Secondary (outlined), Ghost variants
- [x] `Input` - Text input with teal focus ring
- [x] `Typography` - Text components for each scale level
- [x] `AvatarImage` - Player profile picture with fallback initials
- [x] `Badge` - Status badges (approval count, role, etc.)
- [x] `Slider` - Rating slider (1-5) with teal fill
- [x] `Counter` - Increment/decrement counter with +/- buttons
- [x] `Icon` - Lucide icon wrapper with size variants
- [x] `Pill` - Selectable pill/chip component
- [x] `Spinner` - Loading spinner
- [x] `Skeleton` - Skeleton loader with teal shimmer

### 1.3 Molecules
- [x] `FormField` - Label + Input + Error message
- [x] `UserBadge` - Avatar + Name + optional role badge
- [x] `ScoreInput` - Label + Large counter display
- [x] `ApprovalStatusPill` - Dynamic color pill (0/2, 1/2, 2/2)
- [x] `PositionPill` - Position tag (e.g., "Left Mid")
- [x] `StatDisplay` - Icon + Value + Label (for G/A display)
- [x] `RatingGauge` - Category label + Slider + Value
- [x] `PlayerStatRow` - Avatar + Name + Goals + Assists + Positions + Actions
- [x] `NotificationBadge` - Bell icon with unread count
- [x] `TimeSelector` - Time wheel/picker component
- [x] `VenuePill` - Selectable venue chip

### 1.4 Feedback Components
- [x] `Toast` - Toast notification component (success, error, info variants)
- [x] `ToastProvider` - Context provider for toast queue
- [x] `InlineConfirmation` - Button morph to checkmark animation
- [x] `ErrorMessage` - Inline form error with alert icon

---

## Phase 2: Layout & Navigation

### 2.1 Templates
- [x] `WizardLayout` - Progress bar + Content area + Nav buttons (for multi-step flows)
- [x] `DashboardLayout` - Mobile: Bottom bar + Notch | Desktop: Sidebar + Content
- [x] `AuthLayout` - Centered card layout for auth screens
- [x] `ModalLayout` - Overlay modal wrapper

### 2.2 Mobile Navigation
- [x] `BottomTabBar` - Glassmorphic bar with 3 icons (Matches, Progress, Profile)
- [x] `DynamicNotch` - Floating pill with collapsed/expanded states
- [x] `NotchContent` - Context-aware content (next match, pending actions, etc.)
- [x] Notch expansion animation (scale + height)

### 2.3 Desktop Navigation
- [x] `Sidebar` - Fixed left sidebar with nav items
- [x] `ActionWidget` - Desktop equivalent of Dynamic Notch
- [x] Admin section in sidebar (conditional)

### 2.4 Responsive Behavior
- [x] Implement breakpoint switching (mobile <768px, desktop >=768px)
- [x] Mobile: Show bottom bar + notch
- [x] Desktop: Show sidebar + action widget

---

## Phase 3: Authentication & Onboarding

### 3.1 Auth API Routes
- [x] `GET /api/auth/oauth/google` - Start Google OAuth flow
- [x] `GET /api/auth/callback` - Handle Google OAuth callback and create session
- [x] `POST /api/auth/logout` - Clear session
- [x] Middleware for protected routes

### 3.2 Auth Screens
- [x] Google sign-in screen with CTA
- [x] Session persistence and auto-login

### 3.3 Onboarding Flow
**Dependency:** 3.1, 3.2

- [x] `ClaimProfileScreen` - Searchable list of unclaimed players
- [x] `PlayerAttributesScreen` - Footing selector + Jersey number input
- [x] `ProfilePictureScreen` - Avatar upload with camera/gallery options
- [x] Onboarding completion confetti animation
- [x] Redirect logic: Auth check → Onboarding check → Dashboard

### 3.4 Profile Management
- [x] Profile view page (player details, stats summary)
- [x] Edit nickname functionality
- [x] Edit preferred footing
- [x] Change profile picture
- [x] Edit profile modal organism (AvatarPicker + jersey number + preferred foot select)
- [x] Settings page (logout, app info)

---

## Phase 4: Admin Foundation

### 4.1 Role-Based Access Control
- [x] Create `useCurrentUser` hook with role info
- [x] Create `AdminGuard` component for protected admin UI
- [x] Create `SuperAdminGuard` for super admin only features
- [x] Role checking utilities

### 4.2 Roster Management (Admin)
**Dependency:** 4.1

- [x] Roster list view (all players with claimed/unclaimed status)
- [x] Add new player form (name only initially)
- [x] Edit player details modal
- [x] Archive player functionality (with confirmation)
- [x] Assign jersey number (unique validation)

### 4.3 Venue Management (Super Admin)
**Dependency:** 4.1

- [x] Venue list view
- [x] Add venue form (name, location)
- [x] Edit venue modal
- [x] Deactivate venue toggle

### 4.4 Admin Promotion (Super Admin)
**Dependency:** 4.1

- [x] View current admins list
- [x] Promote player to admin (max 2 admins check)
- [x] Demote admin to player

---

## Phase 5: Match Recording

### 5.1 Match Recording API
- [x] `POST /api/matches` - Create match shell
- [x] `PATCH /api/matches/:id` - Update match details
- [x] `DELETE /api/matches/:id` - Soft delete match
- [x] `POST /api/matches/:id/attendance` - Record attendance
- [x] `GET /api/matches/:id/shareable-link` - Generate shareable link

### 5.2 Match Recording Wizard (Admin)
**Dependency:** 5.1

- [x] **Screen 1: The Event**
  - [x] Calendar widget (teal themed, current week expanded)
  - [x] Start/end time selectors (hourly)
  - [x] Venue pills (from active venues)
  - [x] Auto-select today + nearest hour
- [x] **Screen 2: The Setup**
  - [x] Format segmented control (5/6/7-a-side)
  - [x] Intensity slider (1-5) with emoji labels
  - [x] Opposition level slider (1-5)
- [x] **Screen 3: The Roster**
  - [x] Player cards grid (avatar + name)
  - [x] Toggle attendance on tap
  - [x] Select All / Clear shortcuts
  - [x] Visual states: selected (teal-500 border) vs unselected (faded)
- [x] **Screen 4: The Outcome**
  - [x] Large score display (Us vs Them)
  - [x] +/- buttons for each score
  - [x] "Create Match" button with pulse animation
- [x] Wizard navigation (Next/Back)
- [x] Progress indicator
- [x] Horizontal slide transitions

### 5.3 Match List View
- [x] Matches list grouped by season
- [x] Match card component (date, venue, score, attendance count)
- [x] Filter by season dropdown
- [x] Empty state illustration ("No matches yet")
- [x] Loading skeleton state
- [x] Admin: "Record Match" entry via Dynamic Notch

---

## Phase 6: Stats Logging (Self-Reporting)

### 6.1 Stats API
- [x] `POST /api/matches/:id/stats` - Submit player stats
- [x] `PATCH /api/matches/:id/stats/:playerId` - Update stats
- [x] `GET /api/matches/:id/stats` - Get all stats for match
- [x] Goal validation: total goals <= match score

### 6.2 Stats Logging Flow (Player)
**Dependency:** 6.1

- [ ] **Screen 1: Positions**
  - [ ] Pitch view grid (Forward/Mid/Defense/Goal zones)
  - [ ] Left/Right/Center subdivisions
  - [ ] Multi-select zones
  - [ ] Visual fill on selection (teal-400)
- [ ] **Screen 2: Performance (G/A)**
  - [ ] Split screen: Goals (top) / Assists (bottom)
  - [ ] Large counter with slot-machine animation
  - [ ] Tap to focus area, reveal +/- buttons
- [ ] **Screen 3: Best Goal** (conditional: Goals >= 1)
  - [ ] Single goal: Description input + preset pills + foot selector
  - [ ] Multiple goals: Horizontal carousel to select best
  - [ ] Preset pills: Rocket, Curler, Tap-in, Header, Solo run, Messy
  - [ ] Validation: description required (min 3 chars)
- [ ] **Screen 4: Summary**
  - [ ] Mini pitch with highlighted positions
  - [ ] G/A count display
  - [ ] Best goal snippet
  - [ ] Swipe-to-confirm submit button
- [ ] Success feedback (button morph + transition)

### 6.3 Stats Notification Trigger
**Dependency:** 6.1

- [ ] Create notification when match recorded for attending players
- [ ] Deep link to stats submission flow

---

## Phase 6.5: UI & Quality of Life Improvements

### 6.5.0 Foundation (Theme + DB)
- [ ] Add bronze color palette to Tailwind config
- [ ] Add bronze CSS custom properties to globals.css
- [ ] DB migration: Add `team` column to `match_attendance` ('home' | 'away' | null)
- [ ] Update attendance API to accept team assignment
- [ ] Update goal validation logic per team (home goals <= home_score, away goals <= away_score)

### 6.5.1 Squad Allocation UI
**Dependency:** 6.5.0

- [ ] Update `PlayerSelectCard` with team color variants (teal=Home, bronze=Away)
- [ ] Implement tap-cycle logic (Home -> Away -> Not attending -> Home)
- [ ] Add team indicator badge ("H" or "A") to player cards
- [ ] Auto-assign home team logic (majority = home, tie = random)
- [ ] Update wizard Step 3 header/instructions
- [ ] Update `useMatchWizard` state shape for team assignments
- [ ] Integrate with attendance API on submit

### 6.5.2 Match Details Consolidation
**Dependency:** Phase 6 Stream B

- [ ] Remove redundant "Squad" card from match details
- [ ] Add team indicator column to `MatchStatsOverview`
- [ ] Group players by team in stats list (Home section, Away section)
- [ ] Update empty state for pending submissions
- [ ] Add mini pitch placeholder (nice-to-have, conditional on all positions submitted)

### 6.5.3 Goal Counter Animation
**Dependency:** 6.5.0

- [ ] Create `GoalpostSvg` component (teal frame, diamond net pattern)
- [ ] Create `FootballSvg` component (bronze/orange colors from asset)
- [ ] Create `GoalAnimation` component (ball trajectory + net interaction)
- [ ] Create `GoalCounter` organism (goalpost + ball + count display)
- [ ] Implement hat-trick milestone system (special animation at 3, 6, 9... goals)
  - [ ] Particle burst animation
  - [ ] Number color progression (white -> bronze-400 -> bronze-500 -> bronze-600)
  - [ ] Scale + glow celebration effect
- [ ] Integrate into stats wizard Screen 2 (replace plain counter for goals)
- [ ] Add haptic feedback on goal (optional)
- [ ] Add net ripple effect (nice-to-have)

---

## Phase 7: Stats Verification & Approval

### 7.1 Approval API
- [ ] `POST /api/matches/:id/approvals` - Admin approve stats
- [ ] `DELETE /api/matches/:id/approvals` - Retract approval (before finalized)
- [ ] `GET /api/matches/:id/approval-status` - Get current approval count

### 7.2 Admin Approval Flow
**Dependency:** 7.1

- [ ] **Pending Matches List**
  - [ ] Match cards with submission count (6/8 players)
  - [ ] Approval status pill (0/2, 1/2)
  - [ ] "You approved" indicator if applicable
  - [ ] Empty state: "All caught up!" illustration
- [x] **Match Stats Summary**
  - [x] Missing stats banner (if players haven't submitted)
  - [x] Player rows with stats (submitted)
  - [x] Player rows with "No stats" state + Add button (not submitted)
  - [x] Goal validation warning (if total > score)
  - [x] Per-row Approve/Edit actions
  - [x] "Approve All" bulk action
- [ ] **Edit Stats Modal**
  - [ ] Goals/Assists counters
  - [ ] Position multi-select
  - [ ] Save/Cancel actions
- [ ] **Add Stats Modal** (admin input on behalf)
  - [ ] Same as Edit + "Adding for [Player]" header
  - [ ] Optional Best Goal section if goals > 0

### 7.3 Approval State Management
- [ ] Track approval count per match
- [ ] Finalize stats when count reaches 2
- [ ] Retraction flow (undo button, state rollback)
- [ ] Notification to players on finalization

---

## Phase 8: Player Ratings

### 8.1 Ratings API
- [ ] `POST /api/matches/:id/ratings` - Submit ratings for all players
- [ ] `GET /api/matches/:id/ratings/:playerId` - Get aggregated ratings for player
- [ ] `GET /api/players/:id/ratings` - Get all-time rating aggregates

### 8.2 Rating Flow (Player)
**Dependency:** 8.1

- [ ] Rating stack interface (one card per player to rate)
- [ ] Player card: Name + Photo
- [ ] 5 sliders: Passing, Dribbling, Impact, Shooting, Overall (1-5)
- [ ] Slider with teal track and value display
- [ ] "Done" button slides card away
- [ ] Progress bar ("3 of 9 players rated")
- [ ] Spring animation on card exit
- [ ] Haptic feedback on slider change (if supported)

### 8.3 Rating Display
- [ ] Average ratings per category per player per match
- [ ] Aggregated ratings over time (for progress page)

---

## Phase 9: Voting (MOTM & GOTM)

### 9.1 Voting API
- [ ] `POST /api/matches/:id/votes/motm` - Submit MOTM vote
- [ ] `POST /api/matches/:id/votes/gotm` - Submit GOTM vote
- [ ] `GET /api/matches/:id/votes/results` - Get voting results
- [ ] `GET /api/matches/:id/votes/records` - Get individual votes (admin only)

### 9.2 MOTM Voting View
**Dependency:** 9.1

  - [x] Pitch view with players positioned by reported positions
  - [x] Dynamic spacing for overlapping positions
  - [x] Player avatars with goal badges ("2G")
  - [x] Tap to select (scale 1.2x + teal glow)
  - [x] Self-vote prevention
- [ ] Confirm vote button
- [ ] Success feedback (pulse + checkmark)

### 9.3 GOTM Voting View
**Dependency:** 9.1

  - [x] Swipeable card stack (only "Best Goal" entries)
  - [x] Card: Large avatar + Player name + Goal description (quote style)
  - [x] Teal gradient background
  - [x] Swipe left = Skip (fly off with rotation)
  - [ ] Swipe right = Vote (fly off with glow trail)
  - [x] Vote button alternative
  - [x] Empty state if no goals ("Nil-nil thriller!" illustration)

### 9.4 Vote Results Display
- [ ] Winner announcement card
- [ ] MOTM spotlight illustration concept
- [ ] Shared winners for ties

---

## Phase 10: Shareable Match Links

### 10.1 Link Generation
- [ ] Generate unique shareable token for match
- [ ] Store in `matches.shareable_link`
- [ ] Copy-to-clipboard functionality

### 10.2 Shareable Link Page
- [ ] Route: `/match/[token]`
- [ ] Auto-identify logged-in user
- [ ] Display match summary
- [ ] Surface pending actions (vote, rate, submit stats)
- [ ] Deep links to relevant flows

---

## Phase 11: Player Progress & Leaderboards

### 11.1 Progress API
- [ ] `GET /api/players/:id/progress` - Get player progress data
- [ ] Aggregated goals/assists over time
- [ ] Rating trends by category
- [ ] Position frequency
- [ ] Attendance stats

### 11.2 Player Progress Page
**Dependency:** 11.1

- [ ] Goals trend chart
- [ ] Assists trend chart
- [ ] Rating trends by category
- [ ] Overall rating trend
- [ ] Position frequency visualization
- [ ] Attendance percentage
- [ ] Season filter
- [ ] Empty state for new players illustration

### 11.3 Leaderboards API
- [ ] `GET /api/leaderboards/scorers` - Top scorers
- [ ] `GET /api/leaderboards/playmakers` - Top assisters
- [ ] `GET /api/leaderboards/motm` - MOTM counts
- [ ] Season/All-time filtering

### 11.4 Leaderboards Page
**Dependency:** 11.3

- [ ] Top Scorers leaderboard
- [ ] Top Playmakers leaderboard
- [ ] MOTM leaderboard
- [ ] Season/All-time toggle
- [ ] Player rank cards with avatar, name, count
- [ ] Empty state for new season illustration

### 11.5 Streaks
- [ ] Calculate scoring streak (consecutive matches with goal)
- [ ] Calculate attendance streak
- [ ] Display active streaks on player profiles
- [ ] Track and display longest streaks (records)

---

## Phase 12: Season Management

### 12.1 Season API
- [ ] `POST /api/seasons` - Start new season (super admin)
- [ ] `POST /api/seasons/:id/end` - Initiate season end
- [ ] `POST /api/seasons/:id/confirm-end` - Confirm season end (2nd admin)
- [ ] `GET /api/seasons/:id/summary` - Get season summary

### 12.2 Season Management UI
**Dependency:** 12.1

- [ ] Current season display
- [ ] Start new season (only when no active season)
- [ ] End season initiation (super admin)
- [ ] End season confirmation (2nd admin required)
- [ ] Confirmation modal with warnings

### 12.3 Season Summary
- [ ] Auto-generate summary on season end
- [ ] Calculate Top Scorer
- [ ] Calculate Top Playmaker
- [ ] Calculate Player of the Season (formula TBD - MOTM + avg ratings)
- [ ] Season summary display page
- [ ] Historical seasons list
- [ ] Awards reveal animation

---

## Phase 13: Notifications

### 13.1 Notifications API
- [ ] `GET /api/notifications` - Get user notifications
- [ ] `PATCH /api/notifications/:id/read` - Mark as read
- [ ] `POST /api/notifications/read-all` - Mark all as read

### 13.2 Notification Creation Triggers
- [ ] On match recorded: Notify attending players
- [ ] On match recorded: Notify to vote/rate
- [ ] On stats submitted (with goals): Prompt goal details
- [ ] On contestation resolved: Notify player
- [ ] On contestation submitted: Notify admins
- [ ] On season start/end: Notify all users

### 13.3 Notifications UI
**Dependency:** 13.1, 13.2

- [ ] Notification bell with unread count badge
- [ ] Notifications list page
- [ ] Notification item component (icon, title, message, time)
- [ ] Mark as read on tap
- [ ] Deep link to relevant screen
- [ ] Empty state illustration ("All quiet here")

---

## Phase 14: Data Export

### 14.1 Export API
- [ ] `GET /api/export/matches` - Export matches CSV
- [ ] `GET /api/export/players` - Export player stats CSV
- [ ] `GET /api/export/season/:id` - Export season summary CSV

### 14.2 Export UI (Admin)
- [ ] Export section in admin settings
- [ ] Export matches button (with date range filter)
- [ ] Export player stats button
- [ ] Export season summary dropdown
- [ ] Download progress indicator

---

## Phase 15: Stat Contestation

### 15.1 Contestation API
- [ ] `POST /api/contestations` - Submit contestation
- [ ] `GET /api/contestations` - List contestations (admin: all, player: own)
- [ ] `POST /api/contestations/:id/resolve` - Admin resolve

### 15.2 Contestation Flow
**Dependency:** 15.1

- [ ] Contest button on player's own match stats
- [ ] Contestation form (field, current value, proposed value, reason)
- [ ] Admin notification on submission
- [ ] Admin contestation review list
- [ ] Approve/Reject with notes
- [ ] Auto-update stats on approval
- [ ] Player notification on resolution

---

## Phase 16: Polish & Optimization

### 16.1 Illustrations
- [ ] Commission/create all empty state illustrations per illustration-spec:
  - [ ] Matches list - no matches
  - [ ] Match stats - waiting for players
  - [ ] GOTM voting - no goals
  - [ ] Player ratings - no ratings
  - [ ] Notifications - all clear
  - [ ] Leaderboard - fresh season
  - [ ] Pending approvals - all caught up
  - [ ] Player progress - new player
  - [ ] Search - no results
  - [ ] Error - something went wrong
  - [ ] Onboarding complete
  - [ ] Season end - awards
  - [ ] MOTM winner

### 16.2 Animations & Micro-interactions
- [ ] Implement all animations per design-spec timing
- [ ] Dynamic Notch expand/collapse
- [ ] Wizard page transitions
- [ ] Card tap feedback
- [ ] Button press states
- [ ] Toast enter/exit
- [ ] Counter flip animation
- [ ] Success checkmark draw
- [ ] Skeleton shimmer
- [ ] Card swipe (voting)
- [ ] Modal enter/exit
- [ ] Reduced motion support

### 16.3 Accessibility
- [ ] Keyboard navigation for all interactive elements
- [ ] Focus states (ring-2 ring-teal-500)
- [ ] Semantic HTML audit
- [ ] ARIA labels for icon buttons
- [ ] Form error announcements

### 16.4 Performance
- [ ] Implement loading states (skeletons) for all data fetches
- [ ] Image optimization (profile pictures)
- [ ] Code splitting for routes
- [ ] TanStack Query caching strategy
- [ ] Lighthouse audit and fixes

---

## Phase 17: Testing

### 17.1 Unit Tests
- [ ] Component tests (atoms, molecules)
- [ ] Hook tests
- [ ] Utility function tests

### 17.2 Integration Tests
- [ ] Auth flow tests
- [ ] Match recording flow tests
- [ ] Stats submission flow tests
- [ ] Voting flow tests
- [ ] Approval flow tests

### 17.3 E2E Tests (Optional)
- [ ] Critical user journeys
- [ ] Admin workflows

---

## Phase 18: Deployment & Launch

### 18.1 Vercel Setup
- [ ] Connect GitHub repository
- [ ] Configure environment variables
- [ ] Set up production Supabase project
- [ ] Configure custom domain (if applicable)

### 18.2 Pre-Launch
- [ ] Production database migration
- [ ] Seed initial season
- [ ] Seed venues
- [ ] Create super admin account
- [ ] Add initial player roster

### 18.3 Launch
- [ ] Deploy to production
- [ ] Verify all features
- [ ] Share with group
- [ ] Monitor for issues

---

## Open Questions / TBD

The following items require clarification before implementation:

1. **Player of the Season Formula** - Exact calculation needed
   - Suggested: `(MOTM_count * 0.6) + (avg_overall_rating * 0.4)`
2. **Voting Deadline** - Should there be a time limit after match recording?
   - Suggested: 7 days
3. **Rating Requirement** - Mandatory or optional?
   - Suggested: Optional but encouraged via notifications
4. **Tie-Breaking Logic** - Secondary criteria for voting ties?
   - Current: Shared winners allowed
5. **OTP Provider** - Which SMS provider for production?
6. **Phone OTP Authentication** - Deferred to a future update (Google OAuth is the current auth method).

---

## Dependency Graph Summary

```
Phase 0 (Foundation)
    |
    v
Phase 1 (UI Components)
    |
    v
Phase 2 (Layout & Navigation)
    |
    +---> Phase 3 (Auth & Onboarding)
    |         |
    |         v
    +---> Phase 3.5 (Atomic Design Compliance)
    |         |
    |         v
    +---> Phase 4 (Admin Foundation)
              |
              v
          Phase 5 (Match Recording)
              |
              v
          Phase 6 (Stats Logging)
              |
              +---> Phase 7 (Stats Approval)
              |
              +---> Phase 8 (Player Ratings)
              |
              +---> Phase 9 (Voting)
              |
              v
          Phase 10 (Shareable Links)
              |
              v
          Phase 11 (Progress & Leaderboards)
              |
              v
          Phase 12 (Season Management)
              |
              v
          Phase 13 (Notifications)
              |
              v
          Phase 14 (Data Export)
              |
              v
          Phase 15 (Contestation)
              |
              v
          Phase 16 (Polish)
              |
              v
          Phase 17 (Testing)
              |
              v
          Phase 18 (Deployment)
```

---

*Document Version: 0.1*
*Created: January 2026*
*Based on: PRD v0.1, SRS v0.1, design-spec v0.2, data-model-spec v0.1, tech-stack v0.1*
