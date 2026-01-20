# 5Aside Footy - Software Requirements Specification (SRS)

## 1. Introduction

### 1.1 Purpose
This Software Requirements Specification (SRS) document describes the functional and non-functional requirements for the 5Aside Footy application. It is intended for developers, testers, and stakeholders involved in the development and validation of the system.

### 1.2 Scope
5Aside Footy is a mobile-first web application for tracking football match statistics, player ratings, and awards voting for a closed group of friends. The system will replace manual Excel and Google Sheet tracking with an interactive, collaborative platform.

### 1.3 Definitions, Acronyms, and Abbreviations
| Term | Definition |
|------|------------|
| MOTM | Man of the Match - award voted by players for best performer |
| GOTM | Goal of the Match - award voted by players for best goal |
| OAuth | Open Authorization - external provider authentication |
| Admin | User with elevated permissions to manage matches and stats |
| Super Admin | Primary administrator with full system access |
| Season | A defined period of matches with cumulative standings |
| Roster | The list of registered players in the group |

### 1.4 References
- 5Aside Footy Product Requirements Document (PRD) v0.1
- 5Aside Footy Technology Stack Specification v0.1
- IEEE 830-1998 Standard for Software Requirements Specifications

### 1.5 Overview
Section 2 provides an overall description of the product. Section 3 details the functional requirements. Section 4 specifies the non-functional requirements.

---

## 2. Overall Description

### 2.1 Product Perspective
5Aside Footy is a serverless web application built on the **Next.js** framework. It interfaces with:
- **Supabase Auth** for Google OAuth authentication
- **Supabase (PostgreSQL)** for data persistence
- **Vercel** for hosting and serverless API execution
- Web browsers on mobile and desktop devices

### 2.2 Product Functions
The system provides the following high-level functions:
- User authentication and player profile claiming
- Match recording with attendance, stats, and metadata
- Player rating system (peer-to-peer)
- Anonymous voting for match awards
- Player progress tracking and visualisation
- Leaderboards and streak tracking
- Season management with summaries
- In-app notifications
- Data export capabilities

### 2.3 User Classes and Characteristics

| User Class | Description | Technical Proficiency |
|------------|-------------|----------------------|
| Super Admin | System owner, manages all settings and users | Moderate |
| Admin | Records matches, manages stats, resolves disputes | Moderate |
| Player | Views stats, rates peers, votes for awards | Low to Moderate |

### 2.4 Operating Environment
- **Client**: Modern web browsers (Chrome, Safari, Firefox, Edge) on iOS, Android, Windows, and macOS
- **Server**: Cloud-hosted backend services
- **Database**: Cloud-hosted database service

### 2.5 Design and Implementation Constraints
- Must function as a progressive web application (PWA)
- Must support Google OAuth authentication
- Must be responsive across mobile and desktop viewports
- Limited to a closed user group (no public registration)

### 2.6 Assumptions and Dependencies
- Users have access to Google accounts for authentication
- Users have stable internet connectivity during use
- Third-party authentication service remains available
- Group size remains under 20 active players

---

## 3. Functional Requirements

### 3.1 Authentication & Onboarding

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-AUTH-01 | The system shall allow users to sign in using Google OAuth | High |
| FR-AUTH-02 | The system shall verify the Google OAuth callback before creating a session | High |
| FR-AUTH-03 | The system shall store the user email and provider ID on first sign-in | High |
| FR-AUTH-04 | Upon successful verification, the system shall prompt first-time users to claim an existing player profile from the roster | High |
| FR-AUTH-05 | The system shall only display unclaimed player profiles for selection | High |
| FR-AUTH-06 | The system shall prevent users from claiming already-claimed profiles | High |
| FR-AUTH-07 | The system shall allow users to log out | Medium |
| FR-AUTH-08 | The system shall maintain user sessions until explicit logout or expiration | Medium |

### 3.2 Roster Management

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-ROSTER-01 | Admins shall be able to add a new player to the roster | High |
| FR-ROSTER-02 | Admins shall be able to edit player details (name) | Medium |
| FR-ROSTER-03 | Admins shall be able to archive a player | Medium |
| FR-ROSTER-04 | Archived players shall retain all historical data | High |
| FR-ROSTER-05 | Archived players shall not appear in attendance selection for new matches | Medium |
| FR-ROSTER-06 | The system shall display roster with claimed/unclaimed status | Low |

### 3.3 Player Profile

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-PROFILE-01 | Admins shall be able to set a player's profile picture | Medium |
| FR-PROFILE-02 | Players shall be able to set their own profile picture | Medium |
| FR-PROFILE-03 | Admins shall be able to assign a jersey number to a player | High |
| FR-PROFILE-04 | Each jersey number shall be unique - no two players may have the same number | High |
| FR-PROFILE-05 | The system shall prevent assignment of a jersey number already in use | High |
| FR-PROFILE-06 | Players shall be able to set their own nickname (jersey name) | Medium |
| FR-PROFILE-07 | The nickname shall be displayed on the player's profile and in match contexts | Medium |
| FR-PROFILE-08 | Players shall be able to set their preferred footing (left, right, or both) | Medium |
| FR-PROFILE-09 | First-time players shall be required to complete account setup before accessing the app | High |
| FR-PROFILE-10 | Required account setup shall include: nickname, preferred footing, and profile picture (optional) | High |

### 3.4 Venue Management

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-VENUE-01 | Super Admin shall be able to add a new venue | High |
| FR-VENUE-02 | Super Admin shall be able to edit venue details (name, location) | Medium |
| FR-VENUE-03 | Super Admin shall be able to deactivate a venue | Low |
| FR-VENUE-04 | Deactivated venues shall not appear in match recording but remain in historical data | Low |

### 3.5 Match Recording

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-MATCH-01 | The system shall display a prompt widget on the home screen asking "Did you finish a match?" | High |
| FR-MATCH-02 | Upon confirmation, the system shall ask if the match was "Today" or allow custom date selection | High |
| FR-MATCH-03 | The system shall allow admins to select match time | High |
| FR-MATCH-04 | The system shall allow admins to select a venue from the list of active venues | High |
| FR-MATCH-05 | The system shall allow admins to select match format (5-a-side, 6-a-side, 7-a-side) | High |
| FR-MATCH-06 | The system shall allow admins to set match intensity level (1-5 scale) | Medium |
| FR-MATCH-07 | The system shall allow admins to set opposition level (1-5 scale) | Medium |
| FR-MATCH-08 | The system shall allow admins to enter the match score (Team A / Team B or Home / Away) | High |
| FR-MATCH-09 | The system shall enforce the recording flow sequence: Date → Time → Venue → Format → Intensity → Opposition → Score → Attendance | High |
| FR-MATCH-10 | The system shall allow admins to edit match details after recording | Medium |
| FR-MATCH-11 | The system shall soft-delete matches with recovery option | Low |

### 3.6 Attendance Tracking

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-ATT-01 | During match recording, the system shall display all active roster players for attendance selection | High |
| FR-ATT-02 | Admins shall be able to mark players as attended or not attended | High |
| FR-ATT-03 | The system shall store attendance records per match | High |
| FR-ATT-04 | The system shall calculate and display attendance statistics per player | Medium |
| FR-ATT-05 | Only players marked as attended shall be eligible for stats, ratings, and voting for that match | High |

### 3.7 Stats Logging (Self-Reporting)

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-STATS-01 | After a match is recorded, attending players shall be notified to input their own statistics | High |
| FR-STATS-02 | Players shall be able to input their Goals Scored using increment/decrement controls | High |
| FR-STATS-03 | Players shall be able to input their Assists using increment/decrement controls | High |
| FR-STATS-04 | The system shall validate that total reported goals do not exceed the recorded match score | High |
| FR-STATS-05 | Players shall be able to select their positions played from the available combinations | High |
| FR-STATS-06 | Stats shall be visible to all users immediately upon submission | Medium |
| FR-STATS-07 | Admins shall be able to edit player stats if corrections are needed | High |
| FR-STATS-08 | Admins shall be able to input stats on behalf of players who have not submitted their own | Medium |

### 3.8 Goal Details & GOTM Selection

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-GOAL-01 | If a player logs > 0 goals, they must select their "Best Goal" for GOTM eligibility | High |
| FR-GOAL-02 | Players must provide a description for their "Best Goal" (mandatory) | High |
| FR-GOAL-03 | The system shall provide text presets (e.g., "rocket", "tap in") and custom text input for descriptions | Medium |
| FR-GOAL-04 | Players shall be able to specify foot used (left/right/header) for their goals | Low |
| FR-GOAL-05 | Only the selected "Best Goal" shall appear in the GOTM voting list | High |

### 3.9 Stat Verification & Approval

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-VERIFY-01 | Submitted stats shall require approval from 2 unique Admins | High |
| FR-VERIFY-02 | The system shall track the "Approval Count" for the match stats | High |
| FR-VERIFY-03 | Admins shall see a summary view of reported stats with "Approve" or "Edit" options | High |
| FR-VERIFY-04 | The system shall display the current approval status (e.g., "1/2 Approvals") to users | Medium |
| FR-VERIFY-05 | Match stats shall be considered "Finalized" when Approval Count reaches 2 | High |
| FR-VERIFY-06 | Admins shall be able to retract their approval before the match stats are finalized | Medium |

### 3.10 Player Ratings

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-RATING-01 | After a match is recorded, attending players shall be able to rate other attending players | High |
| FR-RATING-02 | Players shall not be able to rate themselves | High |
| FR-RATING-03 | Rating categories shall include: Passing, Dribbling, Impact, Shooting (each 1-5 scale) | High |
| FR-RATING-04 | Players shall provide an Overall rating (1-5 scale) | High |
| FR-RATING-05 | The system shall store individual ratings per rater per match | High |
| FR-RATING-06 | The system shall calculate average ratings per category per player per match | High |
| FR-RATING-07 | The system shall aggregate ratings over time for progress tracking | Medium |

### 3.11 Voting

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-VOTE-01 | After a match is recorded, attending players shall be able to vote for Man of the Match (MOTM) | High |
| FR-VOTE-02 | The MOTM voting interface shall visualize players on a pitch based on their reported positions | Medium |
| FR-VOTE-03 | After a match is recorded, attending players shall be able to vote for Goal of the Match (GOTM) | High |
| FR-VOTE-04 | The GOTM voting list shall display the "Best Goal" description + profile picture of scoring players | High |
| FR-VOTE-05 | Players shall not be able to vote for themselves for MOTM | High |
| FR-VOTE-06 | The system shall store individual vote records (who voted for whom) | High |
| FR-VOTE-07 | Vote records shall be hidden from players | High |
| FR-VOTE-08 | Admins shall be able to view vote records | Medium |
| FR-VOTE-09 | The system shall display voting results (winner) to all users | High |

### 3.12 Shareable Match Links

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-LINK-01 | Admins shall be able to generate a shareable link for a recorded match | High |
| FR-LINK-02 | The shareable link shall be general (not player-specific) | High |
| FR-LINK-03 | When a logged-in player accesses the link, the system shall identify them | High |
| FR-LINK-04 | The system shall display pending actions (vote, rate) for the identified player | High |
| FR-LINK-05 | The link shall be copyable for sharing via external apps | Medium |

### 3.13 Player Progress

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-PROG-01 | Each player shall have access to a personal progress page | High |
| FR-PROG-02 | The progress page shall display goals scored over time | High |
| FR-PROG-03 | The progress page shall display assists over time | High |
| FR-PROG-04 | The progress page shall display average ratings per category over time | High |
| FR-PROG-05 | The progress page shall display overall rating trend | High |
| FR-PROG-06 | The progress page shall display positions played frequency | Medium |
| FR-PROG-07 | The progress page shall display attendance record and percentage | Medium |
| FR-PROG-08 | The progress page shall be filterable by season | Medium |

### 3.14 Leaderboards & Streaks

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-LEADER-01 | The system shall display a top scorers leaderboard | High |
| FR-LEADER-02 | The system shall display a top playmakers (assists) leaderboard | High |
| FR-LEADER-03 | The system shall display a MOTM count leaderboard | High |
| FR-LEADER-04 | Leaderboards shall be filterable by season or all-time | Medium |
| FR-LEADER-05 | The system shall track consecutive matches with a goal (scoring streak) | Medium |
| FR-LEADER-06 | The system shall track consecutive matches attended (attendance streak) | Medium |
| FR-LEADER-07 | The system shall display active streaks on player profiles | Medium |
| FR-LEADER-08 | The system shall display streak records (longest ever) | Low |

### 3.15 Season Management

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-SEASON-01 | Super Admin shall be able to start a new season | High |
| FR-SEASON-02 | The system shall allow only one active season at a time | High |
| FR-SEASON-03 | Super Admin shall be able to initiate season end | High |
| FR-SEASON-04 | Season end shall require confirmation from at least one other admin | High |
| FR-SEASON-05 | Upon season end, the system shall generate a season summary | High |
| FR-SEASON-06 | Season summary shall include: Top Scorer, Top Playmaker, Player of the Season | High |
| FR-SEASON-07 | Player of the Season shall be calculated based on MOTM count and average ratings (formula TBD) | Medium |
| FR-SEASON-08 | Historical seasons shall remain viewable | Medium |
| FR-SEASON-09 | The system shall associate all matches with the active season at time of recording | High |

### 3.16 Notifications

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-NOTIF-01 | The system shall support in-app notifications | High |
| FR-NOTIF-02 | Players shall be notified when a new match is recorded | High |
| FR-NOTIF-03 | Players shall be notified when voting/rating is open for a match they attended | High |
| FR-NOTIF-04 | Players shall be notified to add goal details after stats are recorded | High |
| FR-NOTIF-05 | Players shall be notified when their contested stat is resolved | Medium |
| FR-NOTIF-06 | Admins shall be notified when a stat contestation is submitted | Medium |
| FR-NOTIF-07 | The system shall display an unread notification indicator | High |
| FR-NOTIF-08 | Users shall be able to mark notifications as read | Medium |
| FR-NOTIF-09 | Users shall be able to view notification history | Low |

### 3.17 Data Export

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-EXPORT-01 | Admins shall be able to export match data as CSV | Medium |
| FR-EXPORT-02 | Admins shall be able to export player statistics as CSV | Medium |
| FR-EXPORT-03 | Admins shall be able to export season summaries as CSV | Medium |
| FR-EXPORT-04 | Export shall include all relevant fields for the selected data type | Medium |

### 3.18 Admin Management

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-ADMIN-01 | Super Admin shall be able to promote a player to Admin | High |
| FR-ADMIN-02 | Super Admin shall be able to demote an Admin to Player | High |
| FR-ADMIN-03 | The system shall support a maximum of 3 admins (1 Super Admin + 2 Admins) | Medium |
| FR-ADMIN-04 | Super Admin role shall not be transferable (system constraint) | High |

---

## 4. Non-Functional Requirements

### 4.1 Performance

| ID | Requirement | Priority |
|----|-------------|----------|
| NFR-PERF-01 | Pages shall load within 3 seconds on a standard 4G mobile connection | High |
| NFR-PERF-02 | The system shall support up to 20 concurrent users | Medium |
| NFR-PERF-03 | Database queries shall complete within 500ms | Medium |
| NFR-PERF-04 | The match recording flow shall complete within 2 minutes of user interaction | Medium |

### 4.2 Scalability

| ID | Requirement | Priority |
|----|-------------|----------|
| NFR-SCALE-01 | The system shall support a roster of up to 20 players | Medium |
| NFR-SCALE-02 | The system shall support storage of up to 500 matches | Medium |
| NFR-SCALE-03 | The system shall support up to 10 seasons of historical data | Low |

### 4.3 Security

| ID | Requirement | Priority |
|----|-------------|----------|
| NFR-SEC-01 | All data transmission shall be encrypted using HTTPS/TLS | High |
| NFR-SEC-02 | Authentication tokens shall be securely stored on client devices | High |
| NFR-SEC-03 | OAuth sessions shall follow provider expiration and be revocable | High |
| NFR-SEC-04 | The system shall enforce role-based access control | High |
| NFR-SEC-05 | Vote records shall be access-controlled to admins only | High |
| NFR-SEC-06 | The system shall log authentication attempts | Medium |

### 4.4 Reliability

| ID | Requirement | Priority |
|----|-------------|----------|
| NFR-REL-01 | The system shall have 99% uptime availability | Medium |
| NFR-REL-02 | The system shall perform automatic database backups daily | High |
| NFR-REL-03 | Deleted matches shall be soft-deleted with 30-day recovery window | Medium |
| NFR-REL-04 | The system shall handle network interruptions gracefully with user feedback | Medium |

### 4.5 Usability

| ID | Requirement | Priority |
|----|-------------|----------|
| NFR-USE-01 | The application shall be mobile-first responsive | High |
| NFR-USE-02 | The application shall be usable on desktop browsers | High |
| NFR-USE-03 | Admin data views (tables, grids) shall be optimised for desktop viewport | Medium |
| NFR-USE-04 | The system shall provide clear error messages for user actions | Medium |
| NFR-USE-05 | The match recording flow shall be completable with minimal text input | Medium |

### 4.6 Compatibility

| ID | Requirement | Priority |
|----|-------------|----------|
| NFR-COMPAT-01 | The application shall support Chrome (latest 2 versions) | High |
| NFR-COMPAT-02 | The application shall support Safari (latest 2 versions) | High |
| NFR-COMPAT-03 | The application shall support Firefox (latest 2 versions) | Medium |
| NFR-COMPAT-04 | The application shall support Edge (latest 2 versions) | Low |
| NFR-COMPAT-05 | The application shall function on iOS 14+ | High |
| NFR-COMPAT-06 | The application shall function on Android 10+ | High |

### 4.7 Maintainability

| ID | Requirement | Priority |
|----|-------------|----------|
| NFR-MAINT-01 | The codebase shall follow consistent coding standards | Medium |
| NFR-MAINT-02 | The system shall log errors for debugging purposes | Medium |
| NFR-MAINT-03 | Configuration values shall be externalized from code | Medium |

### 4.8 Data Integrity

| ID | Requirement | Priority |
|----|-------------|----------|
| NFR-DATA-01 | All match and stat data shall be persisted to the database | High |
| NFR-DATA-02 | Archived players shall retain all historical data | High |
| NFR-DATA-03 | The system shall prevent duplicate match entries for the same date/time/venue | Medium |
| NFR-DATA-04 | The system shall validate data inputs before persistence | High |

---

## 5. Appendices

### 5.1 Open Requirements
The following requirements are pending clarification:
1. Exact formula for Player of the Season calculation
2. Goal of the Match identification method in voting
3. Voting deadline policy (if any)
4. Tie-breaking logic for voting
5. Whether player ratings are mandatory or optional

### 5.2 Related Documents
- Product Requirements Document (PRD)
- Voting Logic Document (to be created)
- Data Model Specification (to be created)
- Technical Architecture Document (to be created)
- Design Specification (to be created)

---

*Document Version: 0.1 (Draft)*  
*Last Updated: January 2026*
