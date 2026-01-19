# 5Aside Footy - Test Specification

## 1. Testing Philosophy & Strategy

### 1.1 Testing Pyramid
The testing strategy follows the standard testing pyramid with emphasis on unit and integration tests:

| Layer | Coverage Target | Focus |
|-------|-----------------|-------|
| **Unit Tests** | 80%+ | Components, hooks, utilities, pure functions |
| **Integration Tests** | 70%+ | API routes, database operations, user flows |
| **E2E Tests** | Critical paths | Complete user journeys |

### 1.2 Core Principles
- **Test Behavior, Not Implementation:** Focus on what the code does, not how
- **Isolation:** Each test should be independent and repeatable
- **Readability:** Tests serve as documentation; use descriptive names
- **Fast Feedback:** Unit tests should run in milliseconds
- **Realistic Data:** Use realistic test fixtures that mirror production scenarios

### 1.3 Testing Tools

| Tool | Purpose |
|------|---------|
| **Vitest** | Unit and integration test runner (fast, Vite-native) |
| **React Testing Library** | Component testing with accessibility focus |
| **MSW (Mock Service Worker)** | API mocking for frontend tests |
| **Supabase Local** | Local database for integration tests |
| **Playwright** | E2E testing (optional, for critical paths) |
| **@testing-library/user-event** | Realistic user interaction simulation |

---

## 2. Test Environment Setup

### 2.1 Configuration Files
- [ ] `vitest.config.ts` - Vitest configuration with path aliases
- [ ] `vitest.setup.ts` - Global test setup (mocks, providers)
- [ ] `src/test/utils.tsx` - Custom render with providers
- [ ] `src/test/fixtures/` - Test data factories
- [ ] `src/test/mocks/` - MSW handlers

### 2.2 Test Database
- [ ] Docker Compose for local Supabase instance
- [ ] Seed scripts for test data
- [ ] Database reset between test suites
- [ ] Separate `.env.test` configuration

### 2.3 CI/CD Integration
- [ ] GitHub Actions workflow for test execution
- [ ] Test coverage reporting
- [ ] PR checks requiring passing tests
- [ ] Coverage threshold enforcement (80% minimum)

---

## 3. Unit Tests - UI Components

### 3.1 Atoms

#### Button Component
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `BTN-001` | Renders primary variant | Displays with teal-500 background |
| `BTN-002` | Renders secondary variant | Displays with outlined style |
| `BTN-003` | Renders ghost variant | Displays with transparent background |
| `BTN-004` | Handles click events | onClick callback is invoked |
| `BTN-005` | Shows disabled state | Button is non-interactive, visually dimmed |
| `BTN-006` | Shows loading state | Displays spinner, disables interaction |
| `BTN-007` | Renders with icon | Icon displays alongside text |
| `BTN-008` | Applies size variants | sm/md/lg sizes render correctly |

#### Input Component
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `INP-001` | Renders with placeholder | Placeholder text visible |
| `INP-002` | Handles value changes | onChange callback receives new value |
| `INP-003` | Shows focus state | Teal focus ring appears on focus |
| `INP-004` | Shows error state | Red border and error styling applied |
| `INP-005` | Shows disabled state | Input is non-interactive |
| `INP-006` | Supports different types | text, number, tel types work correctly |

#### AvatarImage Component
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `AVT-001` | Renders image when src provided | Image displays correctly |
| `AVT-002` | Shows fallback initials | Initials display when no image |
| `AVT-003` | Handles image load error | Falls back to initials on error |
| `AVT-004` | Applies size variants | sm/md/lg sizes render correctly |

#### Badge Component
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `BDG-001` | Renders with text content | Text displays correctly |
| `BDG-002` | Applies color variants | success/warning/error colors work |
| `BDG-003` | Renders approval status | 0/2, 1/2, 2/2 states display correctly |

#### Slider Component
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `SLD-001` | Renders with initial value | Shows correct position |
| `SLD-002` | Updates value on drag | onChange receives new value |
| `SLD-003` | Respects min/max bounds | Cannot exceed 1-5 range |
| `SLD-004` | Shows teal fill | Filled portion uses teal-500 |
| `SLD-005` | Displays value label | Current value shown alongside |

#### Counter Component
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `CTR-001` | Renders with initial value | Displays correct number |
| `CTR-002` | Increments on + click | Value increases by 1 |
| `CTR-003` | Decrements on - click | Value decreases by 1 |
| `CTR-004` | Respects minimum bound | Cannot go below 0 |
| `CTR-005` | Respects maximum bound | Cannot exceed max if specified |
| `CTR-006` | Triggers animation on change | Flip animation plays |

#### Skeleton Component
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `SKL-001` | Renders with shimmer | Gradient animation active |
| `SKL-002` | Applies custom dimensions | Width/height props work |
| `SKL-003` | Supports different shapes | circle/rectangle variants |

#### Pill Component
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `PIL-001` | Renders with label | Text displays correctly |
| `PIL-002` | Shows selected state | Teal-500 styling when selected |
| `PIL-003` | Shows unselected state | Faded styling when unselected |
| `PIL-004` | Toggles on click | Selection state changes |

### 3.2 Molecules

#### FormField Component
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `FRM-001` | Renders label and input | Both elements present |
| `FRM-002` | Associates label with input | Clicking label focuses input |
| `FRM-003` | Displays error message | Error text appears below input |
| `FRM-004` | Shows required indicator | Asterisk shows for required fields |

#### UserBadge Component
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `UBG-001` | Renders avatar and name | Both elements display |
| `UBG-002` | Shows role badge | Admin/Super Admin badge visible |
| `UBG-003` | Handles missing avatar | Falls back to initials |

#### ScoreInput Component
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `SCR-001` | Renders large counter | Score displays prominently |
| `SCR-002` | Increments/decrements | +/- buttons work correctly |
| `SCR-003` | Shows team label | "Us" or "Them" label visible |

#### ApprovalStatusPill Component
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `APR-001` | Shows 0/2 state | Rose-700 background |
| `APR-002` | Shows 1/2 state | Amber-600 background |
| `APR-003` | Shows 2/2 state | Teal-500 background or hidden |

#### PlayerStatRow Component
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `PSR-001` | Renders player info | Avatar, name, stats display |
| `PSR-002` | Shows goals and assists | Correct counts displayed |
| `PSR-003` | Displays position tags | Position pills render |
| `PSR-004` | Shows action buttons | Approve/Edit icons visible (admin) |
| `PSR-005` | Shows approved state | Checkmark when approved |

#### RatingGauge Component
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `RTG-001` | Renders category label | Label text displays |
| `RTG-002` | Shows slider with value | Slider and number visible |
| `RTG-003` | Updates on interaction | Value changes on drag |

### 3.3 Organisms

#### DynamicNotch Component
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `NTC-001` | Renders collapsed state | Pill shape with context text |
| `NTC-002` | Expands on tap | Animates to expanded card |
| `NTC-003` | Shows pending actions | Displays "Rate Players (3)" etc. |
| `NTC-004` | Shows admin badge | Pending approvals count for admins |
| `NTC-005` | Collapses on outside tap | Returns to pill state |

#### BottomTabBar Component
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `TAB-001` | Renders three tabs | Matches, Progress, Profile icons |
| `TAB-002` | Shows active state | Active tab highlighted teal-500 |
| `TAB-003` | Navigates on tap | Router navigation triggered |
| `TAB-004` | Applies glassmorphic style | Blur effect visible |

#### PitchView Component
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `PTV-001` | Renders pitch grid | Forward/Mid/Defense/Goal zones |
| `PTV-002` | Highlights selected zones | Teal-400 fill on selection |
| `PTV-003` | Supports multi-select | Multiple zones selectable |
| `PTV-004` | Shows player positions | Avatars placed in zones |
| `PTV-005` | Handles overlapping positions | Players spaced dynamically |

#### MatchCard Component
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `MTC-001` | Renders match info | Date, venue, score display |
| `MTC-002` | Shows attendance count | "8 players" indicator |
| `MTC-003` | Shows approval status | Status pill visible |
| `MTC-004` | Navigates on tap | Opens match detail |

#### Toast Component
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `TST-001` | Renders success variant | Teal-900 with checkmark |
| `TST-002` | Renders error variant | Rose-700 with alert icon |
| `TST-003` | Auto-dismisses | Disappears after 3 seconds |
| `TST-004` | Dismisses on tap | Closes immediately on tap |
| `TST-005` | Animates enter/exit | Slide up/down animations |

---

## 4. Unit Tests - Hooks

### 4.1 Authentication Hooks

#### useCurrentUser
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `UCU-001` | Returns null when not logged in | user is null, isLoading false |
| `UCU-002` | Returns user data when logged in | user object with id, role |
| `UCU-003` | Returns correct role | role matches database value |
| `UCU-004` | Updates on auth state change | Reflects login/logout |

#### useAuth
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `UAT-001` | sendOTP triggers SMS | Returns success, OTP sent |
| `UAT-002` | verifyOTP with valid code | Returns session, user logged in |
| `UAT-003` | verifyOTP with invalid code | Returns error, user not logged in |
| `UAT-004` | logout clears session | Session removed, user null |

### 4.2 Data Hooks

#### useMatches
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `UMT-001` | Fetches matches for season | Returns array of matches |
| `UMT-002` | Handles empty state | Returns empty array |
| `UMT-003` | Filters by season | Only returns matches for selected season |
| `UMT-004` | Excludes soft-deleted | Deleted matches not returned |

#### usePlayers
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `UPL-001` | Fetches all active players | Returns array of players |
| `UPL-002` | Excludes archived players | Archived not in list |
| `UPL-003` | Includes claimed status | Shows which players are claimed |

#### useMatchStats
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `UMS-001` | Fetches stats for match | Returns player stats array |
| `UMS-002` | Includes goal details | Nested goal details present |
| `UMS-003` | Handles no stats | Returns empty array |

#### useNotifications
| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `UNF-001` | Fetches user notifications | Returns notification array |
| `UNF-002` | Returns unread count | Correct count of unread |
| `UNF-003` | markAsRead updates state | Notification marked read |

---

## 5. Unit Tests - Utilities

### 5.1 Validation Utilities

| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `VAL-001` | validatePhoneNumber with valid E.164 | Returns true |
| `VAL-002` | validatePhoneNumber with invalid format | Returns false |
| `VAL-003` | validateJerseyNumber unique check | Returns error if duplicate |
| `VAL-004` | validateGoalCount vs match score | Returns warning if exceeds |
| `VAL-005` | validateRating bounds | Returns error if outside 1-5 |

### 5.2 Calculation Utilities

| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `CAL-001` | calculateAverageRating | Returns correct average |
| `CAL-002` | calculateScoringStreak | Returns consecutive matches with goals |
| `CAL-003` | calculateAttendancePercentage | Returns correct percentage |
| `CAL-004` | calculatePlayerOfSeason | Returns score based on formula |
| `CAL-005` | determineVoteWinner | Returns winner(s), handles ties |

### 5.3 Formatting Utilities

| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `FMT-001` | formatDate | Returns "Mon, 15 Jan" format |
| `FMT-002` | formatTime | Returns "8:00 PM" format |
| `FMT-003` | formatPosition | Returns "Left Mid" from array |
| `FMT-004` | formatPhoneNumber | Returns displayable format |

---

## 6. Integration Tests - API Routes

### 6.1 Authentication API

| Test ID | Endpoint | Method | Description | Expected Behavior |
|---------|----------|--------|-------------|-------------------|
| `API-AUTH-001` | `/api/auth/send-otp` | POST | Send OTP to valid phone | 200, OTP sent |
| `API-AUTH-002` | `/api/auth/send-otp` | POST | Send OTP to invalid phone | 400, validation error |
| `API-AUTH-003` | `/api/auth/verify-otp` | POST | Verify with correct OTP | 200, session created |
| `API-AUTH-004` | `/api/auth/verify-otp` | POST | Verify with incorrect OTP | 401, error message |
| `API-AUTH-005` | `/api/auth/verify-otp` | POST | Verify with expired OTP | 401, expired error |
| `API-AUTH-006` | `/api/auth/logout` | POST | Logout authenticated user | 200, session cleared |

### 6.2 Players API

| Test ID | Endpoint | Method | Description | Expected Behavior |
|---------|----------|--------|-------------|-------------------|
| `API-PLR-001` | `/api/players` | GET | List all active players | 200, array of players |
| `API-PLR-002` | `/api/players` | POST | Admin creates player | 201, player created |
| `API-PLR-003` | `/api/players` | POST | Non-admin creates player | 403, forbidden |
| `API-PLR-004` | `/api/players/:id` | GET | Get player by ID | 200, player object |
| `API-PLR-005` | `/api/players/:id` | PATCH | Admin updates player | 200, player updated |
| `API-PLR-006` | `/api/players/:id` | PATCH | Duplicate jersey number | 400, validation error |
| `API-PLR-007` | `/api/players/:id/archive` | POST | Admin archives player | 200, player archived |
| `API-PLR-008` | `/api/players/:id/claim` | POST | User claims profile | 200, profile linked |
| `API-PLR-009` | `/api/players/:id/claim` | POST | Claim already-claimed profile | 400, already claimed |

### 6.3 Matches API

| Test ID | Endpoint | Method | Description | Expected Behavior |
|---------|----------|--------|-------------|-------------------|
| `API-MTH-001` | `/api/matches` | GET | List matches for season | 200, array of matches |
| `API-MTH-002` | `/api/matches` | POST | Admin creates match | 201, match created |
| `API-MTH-003` | `/api/matches` | POST | Non-admin creates match | 403, forbidden |
| `API-MTH-004` | `/api/matches/:id` | GET | Get match by ID | 200, match with details |
| `API-MTH-005` | `/api/matches/:id` | PATCH | Admin updates match | 200, match updated |
| `API-MTH-006` | `/api/matches/:id` | DELETE | Admin soft-deletes match | 200, deleted_at set |
| `API-MTH-007` | `/api/matches/:id/attendance` | POST | Admin records attendance | 200, attendance saved |
| `API-MTH-008` | `/api/matches/:id/shareable-link` | GET | Generate shareable link | 200, link token returned |

### 6.4 Stats API

| Test ID | Endpoint | Method | Description | Expected Behavior |
|---------|----------|--------|-------------|-------------------|
| `API-STS-001` | `/api/matches/:id/stats` | GET | Get all stats for match | 200, stats array |
| `API-STS-002` | `/api/matches/:id/stats` | POST | Player submits own stats | 201, stats created |
| `API-STS-003` | `/api/matches/:id/stats` | POST | Player submits for another | 403, forbidden |
| `API-STS-004` | `/api/matches/:id/stats` | POST | Admin submits for player | 201, stats created |
| `API-STS-005` | `/api/matches/:id/stats/:playerId` | PATCH | Player updates own stats | 200, stats updated |
| `API-STS-006` | `/api/matches/:id/stats/:playerId` | PATCH | Admin updates any stats | 200, stats updated |
| `API-STS-007` | `/api/matches/:id/stats` | POST | Non-attending player | 400, not in attendance |

### 6.5 Approvals API

| Test ID | Endpoint | Method | Description | Expected Behavior |
|---------|----------|--------|-------------|-------------------|
| `API-APV-001` | `/api/matches/:id/approvals` | GET | Get approval status | 200, count and details |
| `API-APV-002` | `/api/matches/:id/approvals` | POST | Admin approves stats | 200, approval recorded |
| `API-APV-003` | `/api/matches/:id/approvals` | POST | Non-admin approves | 403, forbidden |
| `API-APV-004` | `/api/matches/:id/approvals` | POST | Same admin approves twice | 400, already approved |
| `API-APV-005` | `/api/matches/:id/approvals` | DELETE | Admin retracts approval | 200, approval removed |
| `API-APV-006` | `/api/matches/:id/approvals` | DELETE | Retract after finalized | 400, cannot retract |
| `API-APV-007` | `/api/matches/:id/approvals` | POST | Second admin finalizes | 200, stats finalized |

### 6.6 Ratings API

| Test ID | Endpoint | Method | Description | Expected Behavior |
|---------|----------|--------|-------------|-------------------|
| `API-RTG-001` | `/api/matches/:id/ratings` | POST | Player submits ratings | 201, ratings saved |
| `API-RTG-002` | `/api/matches/:id/ratings` | POST | Player rates self | 400, cannot rate self |
| `API-RTG-003` | `/api/matches/:id/ratings` | POST | Non-attending player | 400, not in attendance |
| `API-RTG-004` | `/api/matches/:id/ratings/:playerId` | GET | Get player's ratings | 200, aggregated ratings |
| `API-RTG-005` | `/api/players/:id/ratings` | GET | Get all-time ratings | 200, career averages |

### 6.7 Voting API

| Test ID | Endpoint | Method | Description | Expected Behavior |
|---------|----------|--------|-------------|-------------------|
| `API-VTE-001` | `/api/matches/:id/votes/motm` | POST | Player votes MOTM | 201, vote recorded |
| `API-VTE-002` | `/api/matches/:id/votes/motm` | POST | Player votes for self | 400, cannot vote self |
| `API-VTE-003` | `/api/matches/:id/votes/gotm` | POST | Player votes GOTM | 201, vote recorded |
| `API-VTE-004` | `/api/matches/:id/votes/gotm` | POST | Vote for own goal | 201, allowed for GOTM |
| `API-VTE-005` | `/api/matches/:id/votes/results` | GET | Get vote results | 200, winners returned |
| `API-VTE-006` | `/api/matches/:id/votes/records` | GET | Admin gets all votes | 200, individual votes |
| `API-VTE-007` | `/api/matches/:id/votes/records` | GET | Player gets all votes | 403, forbidden |
| `API-VTE-008` | `/api/matches/:id/votes/motm` | POST | Duplicate vote | 400, already voted |

### 6.8 Seasons API

| Test ID | Endpoint | Method | Description | Expected Behavior |
|---------|----------|--------|-------------|-------------------|
| `API-SSN-001` | `/api/seasons` | GET | List all seasons | 200, seasons array |
| `API-SSN-002` | `/api/seasons` | POST | Super admin creates season | 201, season created |
| `API-SSN-003` | `/api/seasons` | POST | Create with active exists | 400, only one active |
| `API-SSN-004` | `/api/seasons/:id/end` | POST | Super admin initiates end | 200, end initiated |
| `API-SSN-005` | `/api/seasons/:id/confirm-end` | POST | Second admin confirms | 200, season ended |
| `API-SSN-006` | `/api/seasons/:id/summary` | GET | Get season summary | 200, summary data |

### 6.9 Notifications API

| Test ID | Endpoint | Method | Description | Expected Behavior |
|---------|----------|--------|-------------|-------------------|
| `API-NTF-001` | `/api/notifications` | GET | Get user notifications | 200, notifications array |
| `API-NTF-002` | `/api/notifications/:id/read` | PATCH | Mark as read | 200, is_read = true |
| `API-NTF-003` | `/api/notifications/read-all` | POST | Mark all as read | 200, all marked read |

### 6.10 Contestations API

| Test ID | Endpoint | Method | Description | Expected Behavior |
|---------|----------|--------|-------------|-------------------|
| `API-CNT-001` | `/api/contestations` | POST | Player contests stat | 201, contestation created |
| `API-CNT-002` | `/api/contestations` | POST | Contest another's stat | 403, can only contest own |
| `API-CNT-003` | `/api/contestations` | GET | Player lists own | 200, own contestations |
| `API-CNT-004` | `/api/contestations` | GET | Admin lists all | 200, all contestations |
| `API-CNT-005` | `/api/contestations/:id/resolve` | POST | Admin approves | 200, stats updated |
| `API-CNT-006` | `/api/contestations/:id/resolve` | POST | Admin rejects | 200, status rejected |

### 6.11 Export API

| Test ID | Endpoint | Method | Description | Expected Behavior |
|---------|----------|--------|-------------|-------------------|
| `API-EXP-001` | `/api/export/matches` | GET | Admin exports matches | 200, CSV file |
| `API-EXP-002` | `/api/export/matches` | GET | Non-admin exports | 403, forbidden |
| `API-EXP-003` | `/api/export/players` | GET | Admin exports players | 200, CSV file |
| `API-EXP-004` | `/api/export/season/:id` | GET | Admin exports season | 200, CSV file |

---

## 7. Integration Tests - Database Operations

### 7.1 Data Integrity

| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `DB-INT-001` | Foreign key constraint on match_stats.player_id | Cannot insert with invalid player_id |
| `DB-INT-002` | Foreign key constraint on matches.season_id | Cannot insert with invalid season_id |
| `DB-INT-003` | Unique constraint on jersey_number | Cannot duplicate jersey numbers |
| `DB-INT-004` | Unique constraint on phone_number | Cannot duplicate phone numbers |
| `DB-INT-005` | Check constraint on rating values | Cannot insert rating outside 1-5 |
| `DB-INT-006` | Check constraint on goals >= 0 | Cannot insert negative goals |
| `DB-INT-007` | Composite unique on (match_id, player_id) in stats | Cannot duplicate stats entry |
| `DB-INT-008` | Composite unique on (match_id, voter_id, vote_type) | Cannot vote twice same type |

### 7.2 Cascade Behavior

| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `DB-CAS-001` | Delete match cascades attendance | Attendance records deleted |
| `DB-CAS-002` | Delete match cascades stats | Stats records deleted |
| `DB-CAS-003` | Delete match cascades ratings | Ratings records deleted |
| `DB-CAS-004` | Delete match cascades votes | Votes records deleted |
| `DB-CAS-005` | Delete player restricted | Cannot delete player with stats |
| `DB-CAS-006` | Delete season restricted | Cannot delete season with matches |

### 7.3 Triggers

| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `DB-TRG-001` | updated_at trigger on update | Timestamp auto-updated |
| `DB-TRG-002` | Single active season trigger | Cannot set second season active |

---

## 8. Integration Tests - User Flows

### 8.1 Authentication Flow

| Test ID | Flow Description | Steps | Expected Outcome |
|---------|------------------|-------|------------------|
| `FLW-AUTH-001` | New user registration | Enter phone → Receive OTP → Verify → Claim profile → Complete onboarding | User logged in with claimed profile |
| `FLW-AUTH-002` | Returning user login | Enter phone → Verify OTP | User logged in, redirected to dashboard |
| `FLW-AUTH-003` | Session persistence | Login → Close app → Reopen | User remains logged in |
| `FLW-AUTH-004` | Logout | Tap logout → Confirm | User logged out, redirected to login |

### 8.2 Match Recording Flow (Admin)

| Test ID | Flow Description | Steps | Expected Outcome |
|---------|------------------|-------|------------------|
| `FLW-MTH-001` | Complete match recording | Event → Setup → Roster → Score → Submit | Match created with all data |
| `FLW-MTH-002` | Edit match after creation | Open match → Edit → Save | Match updated |
| `FLW-MTH-003` | Delete match | Open match → Delete → Confirm | Match soft-deleted |
| `FLW-MTH-004` | Generate shareable link | Open match → Share → Copy link | Link in clipboard |

### 8.3 Stats Submission Flow (Player)

| Test ID | Flow Description | Steps | Expected Outcome |
|---------|------------------|-------|------------------|
| `FLW-STS-001` | Submit stats with goals | Positions → G/A → Best Goal → Submit | Stats saved with goal details |
| `FLW-STS-002` | Submit stats without goals | Positions → G/A (0 goals) → Submit | Stats saved, no goal screen |
| `FLW-STS-003` | Edit stats before approval | View stats → Edit → Save | Stats updated |

### 8.4 Approval Flow (Admin)

| Test ID | Flow Description | Steps | Expected Outcome |
|---------|------------------|-------|------------------|
| `FLW-APV-001` | Single admin approval | View pending → Approve all | 1/2 approvals recorded |
| `FLW-APV-002` | Second admin finalizes | View pending → Approve | 2/2, stats finalized |
| `FLW-APV-003` | Retract approval | View approved → Undo | Approval removed |
| `FLW-APV-004` | Edit stats before approval | View row → Edit → Save → Approve | Edited stats approved |
| `FLW-APV-005` | Add stats for missing player | View pending → Add for player → Save | Stats created by admin |

### 8.5 Rating Flow (Player)

| Test ID | Flow Description | Steps | Expected Outcome |
|---------|------------------|-------|------------------|
| `FLW-RTG-001` | Complete all ratings | Rate each player → Done | All ratings saved |
| `FLW-RTG-002` | Partial ratings | Rate some players → Exit | Completed ratings saved |

### 8.6 Voting Flow (Player)

| Test ID | Flow Description | Steps | Expected Outcome |
|---------|------------------|-------|------------------|
| `FLW-VTE-001` | Vote MOTM | View pitch → Select player → Confirm | MOTM vote recorded |
| `FLW-VTE-002` | Vote GOTM | Swipe cards → Vote on goal | GOTM vote recorded |
| `FLW-VTE-003` | View results | After voting closed → View results | Winners displayed |

### 8.7 Contestation Flow

| Test ID | Flow Description | Steps | Expected Outcome |
|---------|------------------|-------|------------------|
| `FLW-CNT-001` | Submit contestation | View stats → Contest → Fill form → Submit | Contestation created, admin notified |
| `FLW-CNT-002` | Admin approves | View contestation → Approve | Stats updated, player notified |
| `FLW-CNT-003` | Admin rejects | View contestation → Reject with notes | Player notified with reason |

### 8.8 Season Management Flow

| Test ID | Flow Description | Steps | Expected Outcome |
|---------|------------------|-------|------------------|
| `FLW-SSN-001` | End season | Super admin initiates → Second admin confirms | Season ended, summary generated |
| `FLW-SSN-002` | Start new season | View seasons → Create new | New season active |

---

## 9. E2E Tests - Critical Paths

### 9.1 Happy Path Scenarios

| Test ID | Scenario | Steps | Expected Outcome |
|---------|----------|-------|------------------|
| `E2E-001` | Full match lifecycle | Record match → Players submit stats → Admin approves → Players rate → Players vote → View results | Complete match with all data |
| `E2E-002` | New user onboarding | Register → Claim profile → Set attributes → Join first match | User fully set up and participating |
| `E2E-003` | Season completion | Multiple matches → End season → View summary → Start new season | Season summary with awards |

### 9.2 Edge Cases

| Test ID | Scenario | Steps | Expected Outcome |
|---------|----------|-------|------------------|
| `E2E-010` | Tie in MOTM voting | Equal votes for 2 players | Both shown as winners |
| `E2E-011` | No goals scored | 0-0 match → GOTM voting | Empty state shown, no voting |
| `E2E-012` | Goal count exceeds score | Admin records 3-2 match, players report 7 total goals | Warning shown, admin can override |
| `E2E-013` | Admin retraction race | Admin 1 approves → Admin 2 approves → Admin 1 retracts | Retraction blocked (finalized) |

---

## 10. Performance Tests

### 10.1 Load Tests

| Test ID | Description | Threshold |
|---------|-------------|-----------|
| `PERF-001` | Dashboard load time | < 3 seconds on 4G |
| `PERF-002` | Match list with 100 matches | < 2 seconds |
| `PERF-003` | Player progress with 2 years data | < 2 seconds |
| `PERF-004` | Leaderboard calculation | < 1 second |

### 10.2 Concurrent Users

| Test ID | Description | Threshold |
|---------|-------------|-----------|
| `PERF-010` | 20 concurrent users | No errors |
| `PERF-011` | 10 simultaneous stat submissions | All saved correctly |
| `PERF-012` | 20 simultaneous votes | All recorded correctly |

---

## 11. Accessibility Tests

### 11.1 Keyboard Navigation

| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `A11Y-001` | Tab through all interactive elements | Logical order, all reachable |
| `A11Y-002` | Focus visible on all elements | Teal ring visible |
| `A11Y-003` | Escape closes modals | Modal dismissed |
| `A11Y-004` | Enter activates buttons | Button action triggered |

### 11.2 Screen Reader

| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `A11Y-010` | Icon buttons have labels | aria-label present |
| `A11Y-011` | Form errors announced | aria-describedby links error |
| `A11Y-012` | Loading states announced | aria-live region updates |
| `A11Y-013` | Images have alt text | Meaningful descriptions |

### 11.3 Reduced Motion

| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `A11Y-020` | prefers-reduced-motion respected | Animations disabled |
| `A11Y-021` | Functionality preserved without motion | All features work |

---

## 12. Security Tests

### 12.1 Authentication

| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `SEC-001` | OTP expires after 5 minutes | Expired OTP rejected |
| `SEC-002` | Rate limit on OTP requests | Blocked after 5 attempts |
| `SEC-003` | Session token secure | HttpOnly, Secure flags set |
| `SEC-004` | HTTPS enforced | HTTP redirects to HTTPS |

### 12.2 Authorization (RLS)

| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `SEC-010` | Player cannot access admin routes | 403 forbidden |
| `SEC-011` | Player cannot view others' vote records | Only own votes visible |
| `SEC-012` | Player cannot update others' stats | 403 forbidden |
| `SEC-013` | Admin cannot become super admin | 403 forbidden |

### 12.3 Input Validation

| Test ID | Description | Expected Behavior |
|---------|-------------|-------------------|
| `SEC-020` | SQL injection in search | Query sanitized |
| `SEC-021` | XSS in nickname field | HTML escaped |
| `SEC-022` | Invalid UUID in URL | 400 bad request |
| `SEC-023` | Oversized file upload | 413 rejected |

---

## 13. Test Data Fixtures

### 13.1 Users

```typescript
// src/test/fixtures/users.ts
export const testUsers = {
  superAdmin: {
    id: 'uuid-super-admin',
    phone_number: '+441234567890',
    role: 'super_admin',
    player_id: 'uuid-player-1'
  },
  admin: {
    id: 'uuid-admin',
    phone_number: '+441234567891',
    role: 'admin',
    player_id: 'uuid-player-2'
  },
  player: {
    id: 'uuid-player',
    phone_number: '+441234567892',
    role: 'player',
    player_id: 'uuid-player-3'
  },
  unclaimedUser: {
    id: 'uuid-unclaimed',
    phone_number: '+441234567893',
    role: 'player',
    player_id: null
  }
}
```

### 13.2 Players

```typescript
// src/test/fixtures/players.ts
export const testPlayers = {
  player1: {
    id: 'uuid-player-1',
    name: 'Ali Khan',
    nickname: 'AK47',
    jersey_number: 7,
    preferred_footing: 'right',
    is_archived: false
  },
  player2: {
    id: 'uuid-player-2',
    name: 'James Wilson',
    nickname: 'JW',
    jersey_number: 10,
    preferred_footing: 'left',
    is_archived: false
  },
  archivedPlayer: {
    id: 'uuid-player-archived',
    name: 'Old Timer',
    nickname: 'OT',
    jersey_number: 99,
    is_archived: true,
    archived_at: '2024-01-01T00:00:00Z'
  }
}
```

### 13.3 Matches

```typescript
// src/test/fixtures/matches.ts
export const testMatches = {
  activeMatch: {
    id: 'uuid-match-1',
    season_id: 'uuid-season-1',
    venue_id: 'uuid-venue-1',
    match_date: '2026-01-15',
    match_time: '20:00:00',
    format: '5-a-side',
    intensity_level: 4,
    opposition_level: 3,
    home_score: 5,
    away_score: 3
  },
  pendingApprovalMatch: {
    id: 'uuid-match-pending',
    // ... with 0 approvals
  },
  finalizedMatch: {
    id: 'uuid-match-finalized',
    // ... with 2 approvals
  }
}
```

---

## 14. Test Coverage Requirements

### 14.1 Minimum Coverage Thresholds

| Category | Threshold |
|----------|-----------|
| **Statements** | 80% |
| **Branches** | 75% |
| **Functions** | 80% |
| **Lines** | 80% |

### 14.2 Critical Path Coverage

The following must have 100% test coverage:
- Authentication flow
- Stats submission
- Approval workflow
- Voting logic
- Season management
- Role-based access control

---

## 15. Continuous Integration

### 15.1 GitHub Actions Workflow

```yaml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run test:unit
      - run: npm run test:integration
      - run: npm run test:coverage
      - uses: codecov/codecov-action@v3
```

### 15.2 Pre-commit Hooks

- Run affected unit tests
- Lint check
- Type check

---

## 16. Related Documents

| Document | Purpose |
|----------|---------|
| `tasks.md` | Development task breakdown |
| `SRS.md` | Functional requirements |
| `data-model-spec.md` | Database schema |
| `design-spec.md` | UI/UX specifications |
| `tech-stack.md` | Technology choices |

---

*Document Version: 0.1*
*Created: January 2026*
*Based on: tasks.md v0.1, SRS v0.1, data-model-spec v0.1*
