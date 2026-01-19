# 5Aside Footy - Data Model Specification

## 1. Introduction

### 1.1 Purpose

This document defines the complete data model for the 5Aside Footy application. It specifies all database entities, relationships, constraints, and integrity rules required to support the functional requirements outlined in the SRS.

### 1.2 Database Technology

- **Database**: PostgreSQL (via Supabase)
- **Version**: PostgreSQL 15+
- **ORM/Query Builder**: Supabase JS Client (typed)
- **Schema Management**: Supabase Migrations

### 1.3 Naming Conventions

- **Tables**: Plural, snake_case (e.g., `players`, `match_stats`)
- **Columns**: Singular, snake_case (e.g., `jersey_number`, `created_at`)
- **Primary Keys**: `id` (UUID v4)
- **Foreign Keys**: `{entity}_id` (e.g., `player_id`, `match_id`)
- **Timestamps**: `created_at`, `updated_at`, `deleted_at`
- **Booleans**: Prefixed with `is_` or `has_` (e.g., `is_active`, `has_voted`)

### 1.4 Data Types Reference

| Type | PostgreSQL Type | Usage |
|------|-----------------|-------|
| ID | `UUID` | Primary and foreign keys |
| String (short) | `VARCHAR(255)` | Names, nicknames, titles |
| String (long) | `TEXT` | Descriptions, notes |
| Integer | `INTEGER` | Counts, ratings, scores |
| Decimal | `DECIMAL(10,2)` | Averages, calculated values |
| Boolean | `BOOLEAN` | Flags, status indicators |
| Timestamp | `TIMESTAMPTZ` | Date and time with timezone |
| Date | `DATE` | Date-only fields |
| Time | `TIME` | Time-only fields |
| Enum | `VARCHAR(50)` or custom ENUM | Predefined choices |
| Array | `TEXT[]` | Lists (e.g., positions) |
| JSON | `JSONB` | Flexible structured data |

---

## 2. Entity Overview

### 2.1 High-Level Entity Relationship Diagram

```mermaid
erDiagram
    users ||--o| players : "claims"
    players ||--o{ match_attendance : "attends"
    players ||--o{ match_stats : "records"
    players ||--o{ player_ratings : "rates (rater)"
    players ||--o{ player_ratings : "is rated (ratee)"
    players ||--o{ votes : "casts"
    players ||--o{ goal_details : "describes"
    players ||--o{ stat_contestations : "contests"
    players ||--o{ notifications : "receives"
    
    matches ||--o{ match_attendance : "has"
    matches ||--o{ match_stats : "contains"
    matches ||--o{ player_ratings : "generates"
    matches ||--o{ votes : "receives"
    matches ||--o{ stat_contestations : "disputed in"
    matches }o--|| venues : "played at"
    matches }o--|| seasons : "belongs to"
    
    seasons ||--o{ matches : "contains"
    seasons ||--o| season_summaries : "summarizes"
    
    stat_contestations ||--o{ contestation_resolutions : "resolved by"
    
    notifications }o--|| matches : "references"
```

### 2.2 Entity Summary

| Entity | Description | Key Relationships |
|--------|-------------|-------------------|
| `users` | Authentication accounts (phone-based) | One-to-one with players |
| `players` | Roster members with profiles | Many matches, stats, ratings |
| `seasons` | Time periods grouping matches | One-to-many matches |
| `venues` | Match locations | One-to-many matches |
| `matches` | Individual game records | Belongs to season and venue |
| `match_attendance` | Player attendance per match | Links players to matches |
| `match_stats` | Goals and assists per player per match | Links players to matches |
| `goal_details` | Detailed information about each goal | Links to match_stats |
| `player_ratings` | Peer ratings per match | Rater and ratee players |
| `votes` | MOTM and GOTM votes | Links players to matches |
| `stat_contestations` | Disputed stats | Links to match_stats |
| `contestation_resolutions` | Admin responses to contestations | Links to contestations |
| `notifications` | In-app notifications | Links to users and matches |
| `match_stat_approvals` | Admin approvals for match stats | Links to matches and users |
| `season_summaries` | Season-end awards and statistics | Links to seasons |

---

## 3. Detailed Entity Schemas

### 3.1 users

**Purpose**: Stores authentication and account information for all users.

**Schema**:

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique user identifier |
| `phone_number` | VARCHAR(20) | UNIQUE, NOT NULL | Phone number (E.164 format) |
| `phone_verified` | BOOLEAN | DEFAULT FALSE | Phone verification status |
| `role` | VARCHAR(20) | NOT NULL, DEFAULT 'player' | User role: 'super_admin', 'admin', 'player' |
| `player_id` | UUID | FOREIGN KEY → players.id, UNIQUE | Claimed player profile |
| `onboarding_completed` | BOOLEAN | DEFAULT FALSE | Account setup completion status |
| `last_login_at` | TIMESTAMPTZ | NULL | Last successful login |
| `created_at` | TIMESTAMPTZ | DEFAULT NOW() | Account creation timestamp |
| `updated_at` | TIMESTAMPTZ | DEFAULT NOW() | Last update timestamp |

**Indexes**:
- PRIMARY: `id`
- UNIQUE: `phone_number`
- UNIQUE: `player_id`
- INDEX: `role`

**Business Rules**:
- Phone number must be in E.164 format (validated at application level)
- Maximum 3 admins total (1 super_admin + 2 admin)
- Super admin role cannot be transferred (enforced at application level)

**Relationships**:
- `player_id` → `players.id` (one-to-one)

---

### 3.2 players

**Purpose**: Stores player roster information and profile details.

**Schema**:

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique player identifier |
| `name` | VARCHAR(255) | NOT NULL | Full player name |
| `nickname` | VARCHAR(100) | NULL | Jersey/display name |
| `jersey_number` | INTEGER | UNIQUE, NULL | Unique jersey number |
| `preferred_footing` | VARCHAR(10) | NULL | 'left', 'right', 'both' |
| `profile_picture` | TEXT | NULL | URL/path to profile image |
| `is_archived` | BOOLEAN | DEFAULT FALSE | Archive status |
| `archived_at` | TIMESTAMPTZ | NULL | Archive timestamp |
| `created_at` | TIMESTAMPTZ | DEFAULT NOW() | Record creation timestamp |
| `updated_at` | TIMESTAMPTZ | DEFAULT NOW() | Last update timestamp |

**Indexes**:
- PRIMARY: `id`
- UNIQUE: `jersey_number` (where not null)
- INDEX: `is_archived`
- INDEX: `name`

**Business Rules**:
- Jersey numbers must be unique across all active players
- Archived players retain all historical data
- Archived players do not appear in new match attendance selection
- Nickname is required for onboarding completion
- Preferred footing is required for onboarding completion

**Relationships**:
- One-to-one with `users` (via `users.player_id`)
- One-to-many with `match_attendance`
- One-to-many with `match_stats`
- One-to-many with `player_ratings` (as rater and ratee)
- One-to-many with `votes`
- One-to-many with `goal_details`
- One-to-many with `stat_contestations`

---

### 3.3 seasons

**Purpose**: Defines time periods for grouping matches and calculating standings.

**Schema**:

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique season identifier |
| `name` | VARCHAR(255) | NOT NULL | Season name (e.g., "Summer 2024") |
| `start_date` | DATE | NOT NULL | Season start date |
| `end_date` | DATE | NULL | Season end date (null if active) |
| `is_active` | BOOLEAN | DEFAULT TRUE | Active season flag |
| `ended_at` | TIMESTAMPTZ | NULL | Season end timestamp |
| `ended_by_admin_id` | UUID | FOREIGN KEY → users.id, NULL | Admin who initiated end |
| `confirmed_by_admin_id` | UUID | FOREIGN KEY → users.id, NULL | Admin who confirmed end |
| `created_at` | TIMESTAMPTZ | DEFAULT NOW() | Record creation timestamp |
| `updated_at` | TIMESTAMPTZ | DEFAULT NOW() | Last update timestamp |

**Indexes**:
- PRIMARY: `id`
- INDEX: `is_active`
- INDEX: `start_date`, `end_date`

**Business Rules**:
- Only one season can be active at a time
- Season end requires two admin confirmations (initiator + confirmer)
- All matches are associated with the active season at time of recording
- Historical seasons remain viewable indefinitely

**Relationships**:
- One-to-many with `matches`
- One-to-one with `season_summaries`
- `ended_by_admin_id` → `users.id`
- `confirmed_by_admin_id` → `users.id`

---

### 3.4 venues

**Purpose**: Stores match location information.

**Schema**:

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique venue identifier |
| `name` | VARCHAR(255) | NOT NULL | Venue name |
| `location` | TEXT | NULL | Address or location description |
| `is_active` | BOOLEAN | DEFAULT TRUE | Active status |
| `deactivated_at` | TIMESTAMPTZ | NULL | Deactivation timestamp |
| `created_at` | TIMESTAMPTZ | DEFAULT NOW() | Record creation timestamp |
| `updated_at` | TIMESTAMPTZ | DEFAULT NOW() | Last update timestamp |

**Indexes**:
- PRIMARY: `id`
- INDEX: `is_active`
- INDEX: `name`

**Business Rules**:
- Deactivated venues do not appear in match recording selection
- Deactivated venues remain visible in historical match data
- Only super admin can manage venues

**Relationships**:
- One-to-many with `matches`

---

### 3.5 matches

**Purpose**: Records individual match instances with metadata.

**Schema**:

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique match identifier |
| `season_id` | UUID | FOREIGN KEY → seasons.id, NOT NULL | Associated season |
| `venue_id` | UUID | FOREIGN KEY → venues.id, NOT NULL | Match venue |
| `match_date` | DATE | NOT NULL | Date of match |
| `match_time` | TIME | NOT NULL | Start time of match |
| `format` | VARCHAR(20) | NOT NULL | '5-a-side', '6-a-side', '7-a-side' |
| `intensity_level` | INTEGER | CHECK (1-5), NULL | Match intensity (1-5 scale) |
| `opposition_level` | INTEGER | CHECK (1-5), NULL | Opposition quality (1-5 scale) |
| `home_score` | INTEGER | NULL, CHECK (>= 0) | Home team score (optional) |
| `away_score` | INTEGER | NULL, CHECK (>= 0) | Away team score (optional) |
| `shareable_link` | VARCHAR(255) | UNIQUE, NULL | Generated shareable link token |
| `recorded_by_admin_id` | UUID | FOREIGN KEY → users.id, NOT NULL | Admin who recorded match |
| `deleted_at` | TIMESTAMPTZ | NULL | Soft delete timestamp |
| `created_at` | TIMESTAMPTZ | DEFAULT NOW() | Record creation timestamp |
| `updated_at` | TIMESTAMPTZ | DEFAULT NOW() | Last update timestamp |

**Indexes**:
- PRIMARY: `id`
- INDEX: `season_id`
- INDEX: `venue_id`
- INDEX: `match_date`, `match_time`
- INDEX: `deleted_at`
- UNIQUE: `shareable_link` (where not null)

**Business Rules**:
- Match recording follows enforced sequence: Date → Time → Venue → Format → Intensity → Opposition → Attendance → Stats
- Match scores (home/away) are optional and not used for standings calculations
- Soft-deleted matches have 30-day recovery window
- Shareable link is generated upon admin request
- Duplicate prevention: same date/time/venue combination should trigger warning

**Relationships**:
- `season_id` → `seasons.id` (many-to-one)
- `venue_id` → `venues.id` (many-to-one)
- `recorded_by_admin_id` → `users.id` (many-to-one)
- One-to-many with `match_attendance`
- One-to-many with `match_stats`
- One-to-many with `player_ratings`
- One-to-many with `votes`
- One-to-many with `stat_contestations`

---

### 3.6 match_attendance

**Purpose**: Tracks which players attended each match.

**Schema**:

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique attendance record |
| `match_id` | UUID | FOREIGN KEY → matches.id, NOT NULL | Associated match |
| `player_id` | UUID | FOREIGN KEY → players.id, NOT NULL | Attending player |
| `attended` | BOOLEAN | NOT NULL, DEFAULT TRUE | Attendance status |
| `created_at` | TIMESTAMPTZ | DEFAULT NOW() | Record creation timestamp |
| `updated_at` | TIMESTAMPTZ | DEFAULT NOW() | Last update timestamp |

**Indexes**:
- PRIMARY: `id`
- UNIQUE: `(match_id, player_id)` (composite)
- INDEX: `match_id`
- INDEX: `player_id`

**Business Rules**:
- Only attending players are eligible for stats, ratings, and voting
- Attendance is marked during match recording
- One record per player per match

**Relationships**:
- `match_id` → `matches.id` (many-to-one)
- `player_id` → `players.id` (many-to-one)

---

### 3.7 match_stats

**Purpose**: Records goals and assists for each player per match.

**Schema**:

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique stat record |
| `match_id` | UUID | FOREIGN KEY → matches.id, NOT NULL | Associated match |
| `player_id` | UUID | FOREIGN KEY → players.id, NOT NULL | Player who recorded stats |
| `goals` | INTEGER | DEFAULT 0, CHECK (>= 0) | Goals scored |
| `assists` | INTEGER | DEFAULT 0, CHECK (>= 0) | Assists provided |
| `positions` | TEXT[] | NULL | Array of positions played |
| `recorded_by_admin_id` | UUID | FOREIGN KEY → users.id, NOT NULL | Admin who recorded stats |
| `created_at` | TIMESTAMPTZ | DEFAULT NOW() | Record creation timestamp |
| `updated_at` | TIMESTAMPTZ | DEFAULT NOW() | Last update timestamp |

**Indexes**:
- PRIMARY: `id`
- UNIQUE: `(match_id, player_id)` (composite)
- INDEX: `match_id`
- INDEX: `player_id`

**Business Rules**:
- Only attending players can have stats recorded
- Positions are stored as array of strings (e.g., `["Left Forward", "Center Mid"]`)
- Valid positions combine horizontal (Left, Right, Center) and vertical (Forward, Mid, Defense, Goalie)
- Stats can be edited by admins after initial recording

**Relationships**:
- `match_id` → `matches.id` (many-to-one)
- `player_id` → `players.id` (many-to-one)
- `recorded_by_admin_id` → `users.id` (many-to-one)
- One-to-many with `goal_details`
- One-to-many with `stat_contestations`

---

### 3.8 goal_details

**Purpose**: Stores detailed information about individual goals.

**Schema**:

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique goal detail record |
| `match_stat_id` | UUID | FOREIGN KEY → match_stats.id, NOT NULL | Associated match stat |
| `player_id` | UUID | FOREIGN KEY → players.id, NOT NULL | Player who scored |
| `match_id` | UUID | FOREIGN KEY → matches.id, NOT NULL | Associated match |
| `goal_number` | INTEGER | NOT NULL, CHECK (>= 1) | Goal sequence (1st, 2nd, etc.) |
| `foot_used` | VARCHAR(20) | NULL | 'left', 'right', 'header' |
| `description` | TEXT | NULL | Textual description of goal (free text with UI presets) |
| `created_at` | TIMESTAMPTZ | DEFAULT NOW() | Record creation timestamp |
| `updated_at` | TIMESTAMPTZ | DEFAULT NOW() | Last update timestamp |

**Indexes**:
- PRIMARY: `id`
- UNIQUE: `(match_stat_id, goal_number)` (composite)
- INDEX: `match_stat_id`
- INDEX: `player_id`
- INDEX: `match_id`

**Business Rules**:
- Goal details are optional but encouraged
- One record per goal scored
- Goal number represents sequence (1 for first goal, 2 for second, etc.)
- Players are notified to add details after stats are recorded
- Description field accepts free text; UI provides preset options:
  - "rocket"
  - "curler"
  - "tap in"
  - "messy"
  - "solo dribble"
- Players can select preset or enter custom description

**Relationships**:
- `match_stat_id` → `match_stats.id` (many-to-one)
- `player_id` → `players.id` (many-to-one)
- `match_id` → `matches.id` (many-to-one)

---

### 3.9 player_ratings

**Purpose**: Stores peer-to-peer ratings for each match.

**Schema**:

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique rating record |
| `match_id` | UUID | FOREIGN KEY → matches.id, NOT NULL | Associated match |
| `rater_id` | UUID | FOREIGN KEY → players.id, NOT NULL | Player giving the rating |
| `ratee_id` | UUID | FOREIGN KEY → players.id, NOT NULL | Player being rated |
| `passing` | INTEGER | NOT NULL, CHECK (1-5) | Passing rating (1-5) |
| `dribbling` | INTEGER | NOT NULL, CHECK (1-5) | Dribbling rating (1-5) |
| `impact` | INTEGER | NOT NULL, CHECK (1-5) | Impact rating (1-5) |
| `shooting` | INTEGER | NOT NULL, CHECK (1-5) | Shooting rating (1-5) |
| `overall` | INTEGER | NOT NULL, CHECK (1-5) | Overall rating (1-5) |
| `created_at` | TIMESTAMPTZ | DEFAULT NOW() | Record creation timestamp |
| `updated_at` | TIMESTAMPTZ | DEFAULT NOW() | Last update timestamp |

**Indexes**:
- PRIMARY: `id`
- UNIQUE: `(match_id, rater_id, ratee_id)` (composite)
- INDEX: `match_id`
- INDEX: `rater_id`
- INDEX: `ratee_id`

**Business Rules**:
- Players cannot rate themselves (rater_id ≠ ratee_id)
- Only attending players can rate and be rated
- Each attending player rates n-1 other attending players
- Ratings are on 1-5 scale for all categories
- Individual ratings are stored; averages calculated at query time

**Relationships**:
- `match_id` → `matches.id` (many-to-one)
- `rater_id` → `players.id` (many-to-one)
- `ratee_id` → `players.id` (many-to-one)

---

### 3.10 votes

**Purpose**: Stores MOTM and GOTM votes for each match.

**Schema**:

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique vote record |
| `match_id` | UUID | FOREIGN KEY → matches.id, NOT NULL | Associated match |
| `voter_id` | UUID | FOREIGN KEY → players.id, NOT NULL | Player casting vote |
| `vote_type` | VARCHAR(10) | NOT NULL | 'MOTM' or 'GOTM' |
| `votee_id` | UUID | FOREIGN KEY → players.id, NOT NULL | Player receiving vote |
| `created_at` | TIMESTAMPTZ | DEFAULT NOW() | Record creation timestamp |
| `updated_at` | TIMESTAMPTZ | DEFAULT NOW() | Last update timestamp |

**Indexes**:
- PRIMARY: `id`
- UNIQUE: `(match_id, voter_id, vote_type)` (composite)
- INDEX: `match_id`
- INDEX: `voter_id`
- INDEX: `votee_id`
- INDEX: `vote_type`

**Business Rules**:
- Only attending players can vote
- Players cannot vote for themselves for MOTM
- Players can vote for themselves for GOTM (if they scored)
- One vote per player per vote type per match
- Vote records are hidden from players but visible to admins
- Ties result in shared winners
- Voting results (winners) are displayed to all users

**Relationships**:
- `match_id` → `matches.id` (many-to-one)
- `voter_id` → `players.id` (many-to-one)
- `votee_id` → `players.id` (many-to-one)

---

### 3.11 stat_contestations

**Purpose**: Audit trail for disputed statistics.

**Schema**:

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique contestation record |
| `match_stat_id` | UUID | FOREIGN KEY → match_stats.id, NOT NULL | Contested stat record |
| `match_id` | UUID | FOREIGN KEY → matches.id, NOT NULL | Associated match |
| `player_id` | UUID | FOREIGN KEY → players.id, NOT NULL | Player contesting |
| `contested_field` | VARCHAR(50) | NOT NULL | Field being contested ('goals', 'assists', 'positions') |
| `current_value` | TEXT | NOT NULL | Current value (JSON for positions) |
| `proposed_value` | TEXT | NOT NULL | Proposed value (JSON for positions) |
| `reason` | TEXT | NULL | Player's explanation |
| `status` | VARCHAR(20) | NOT NULL, DEFAULT 'pending' | 'pending', 'approved', 'rejected' |
| `created_at` | TIMESTAMPTZ | DEFAULT NOW() | Contestation timestamp |
| `updated_at` | TIMESTAMPTZ | DEFAULT NOW() | Last update timestamp |

**Indexes**:
- PRIMARY: `id`
- INDEX: `match_stat_id`
- INDEX: `match_id`
- INDEX: `player_id`
- INDEX: `status`

**Business Rules**:
- Players can only contest their own stats
- Contestations create audit trail (do not modify original stats)
- Admins are notified when contestation is submitted
- Players are notified when contestation is resolved
- Current and proposed values stored for comparison

**Relationships**:
- `match_stat_id` → `match_stats.id` (many-to-one)
- `match_id` → `matches.id` (many-to-one)
- `player_id` → `players.id` (many-to-one)
- One-to-one with `contestation_resolutions`

---

### 3.12 contestation_resolutions

**Purpose**: Admin responses to stat contestations.

**Schema**:

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique resolution record |
| `contestation_id` | UUID | FOREIGN KEY → stat_contestations.id, UNIQUE, NOT NULL | Associated contestation |
| `resolved_by_admin_id` | UUID | FOREIGN KEY → users.id, NOT NULL | Admin who resolved |
| `action` | VARCHAR(20) | NOT NULL | 'approved' or 'rejected' |
| `admin_notes` | TEXT | NULL | Admin's explanation |
| `resolved_at` | TIMESTAMPTZ | DEFAULT NOW() | Resolution timestamp |
| `created_at` | TIMESTAMPTZ | DEFAULT NOW() | Record creation timestamp |

**Indexes**:
- PRIMARY: `id`
- UNIQUE: `contestation_id`
- INDEX: `resolved_by_admin_id`

**Business Rules**:
- One resolution per contestation
- Approved contestations trigger stat update in match_stats
- Players are notified of resolution outcome
- Contestations are marked as resolved after admin action

**Relationships**:
- `contestation_id` → `stat_contestations.id` (one-to-one)
- `resolved_by_admin_id` → `users.id` (many-to-one)

---

### 3.13 notifications

**Purpose**: In-app notification system.

**Schema**:

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique notification record |
| `user_id` | UUID | FOREIGN KEY → users.id, NOT NULL | Recipient user |
| `type` | VARCHAR(50) | NOT NULL | Notification type (see enum below) |
| `title` | VARCHAR(255) | NOT NULL | Notification title |
| `message` | TEXT | NOT NULL | Notification content |
| `match_id` | UUID | FOREIGN KEY → matches.id, NULL | Related match (if applicable) |
| `is_read` | BOOLEAN | DEFAULT FALSE | Read status |
| `read_at` | TIMESTAMPTZ | NULL | When marked as read |
| `created_at` | TIMESTAMPTZ | DEFAULT NOW() | Notification timestamp |

**Indexes**:
- PRIMARY: `id`
- INDEX: `user_id`
- INDEX: `is_read`
- INDEX: `match_id`
- INDEX: `type`
- INDEX: `created_at`

**Notification Types**:
- `match_recorded` - New match recorded
- `voting_open` - Voting/rating available for attended match
- `goal_details_requested` - Prompt to add goal details
- `contestation_resolved` - Stat contestation resolved
- `contestation_submitted` - New contestation (admin only)
- `season_ended` - Season has ended
- `season_started` - New season started

**Business Rules**:
- Notifications are in-app only
- Unread indicator displayed to users
- Users can mark notifications as read
- Notification history viewable

**Relationships**:
- `user_id` → `users.id` (many-to-one)
- `match_id` → `matches.id` (many-to-one, nullable)

---

### 3.14 match_stat_approvals

**Purpose**: Tracks admin approvals for player-submitted match statistics.

**Schema**:

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique approval record |
| `match_id` | UUID | FOREIGN KEY → matches.id, NOT NULL | Associated match |
| `admin_id` | UUID | FOREIGN KEY → users.id, NOT NULL | Admin who approved |
| `approved_at` | TIMESTAMPTZ | DEFAULT NOW() | Approval timestamp |
| `retracted_at` | TIMESTAMPTZ | NULL | Retraction timestamp (if retracted) |
| `created_at` | TIMESTAMPTZ | DEFAULT NOW() | Record creation timestamp |

**Indexes**:
- PRIMARY: `id`
- UNIQUE: `(match_id, admin_id)` (composite)
- INDEX: `match_id`
- INDEX: `admin_id`
- INDEX: `retracted_at`

**Business Rules**:
- Maximum 2 approvals per match
- Same admin cannot approve the same match twice
- Retraction allowed only before 2nd approval finalizes stats
- Stats are finalized when 2 non-retracted approvals exist
- Retraction sets `retracted_at` timestamp (does not delete record for audit trail)

**Relationships**:
- `match_id` → `matches.id` (many-to-one)
- `admin_id` → `users.id` (many-to-one)

---

### 3.15 season_summaries

**Purpose**: Season-end awards and statistics.

**Schema**:

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique summary record |
| `season_id` | UUID | FOREIGN KEY → seasons.id, UNIQUE, NOT NULL | Associated season |
| `top_scorer_id` | UUID | FOREIGN KEY → players.id, NULL | Top scorer player |
| `top_scorer_goals` | INTEGER | NULL | Total goals by top scorer |
| `top_playmaker_id` | UUID | FOREIGN KEY → players.id, NULL | Top playmaker player |
| `top_playmaker_assists` | INTEGER | NULL | Total assists by top playmaker |
| `player_of_season_id` | UUID | FOREIGN KEY → players.id, NULL | Player of the season |
| `player_of_season_score` | DECIMAL(10,2) | NULL | Calculated score for player of season |
| `total_matches` | INTEGER | DEFAULT 0 | Total matches in season |
| `total_goals` | INTEGER | DEFAULT 0 | Total goals in season |
| `created_at` | TIMESTAMPTZ | DEFAULT NOW() | Summary creation timestamp |
| `updated_at` | TIMESTAMPTZ | DEFAULT NOW() | Last update timestamp |

**Indexes**:
- PRIMARY: `id`
- UNIQUE: `season_id`
- INDEX: `top_scorer_id`
- INDEX: `top_playmaker_id`
- INDEX: `player_of_season_id`

**Business Rules**:
- Generated when season ends
- Top scorer: Player with most goals
- Top playmaker: Player with most assists
- Player of season: Calculated based on MOTM count and average ratings (formula TBD)
- Ties allowed for shared awards
- Summary is immutable after creation

**Relationships**:
- `season_id` → `seasons.id` (one-to-one)
- `top_scorer_id` → `players.id` (many-to-one)
- `top_playmaker_id` → `players.id` (many-to-one)
- `player_of_season_id` → `players.id` (many-to-one)

---

## 4. Relationship Details

### 4.1 One-to-One Relationships

| Parent | Child | Foreign Key | Cascade Behavior |
|--------|-------|-------------|------------------|
| players | users | users.player_id | ON DELETE SET NULL |
| seasons | season_summaries | season_summaries.season_id | ON DELETE CASCADE |

### 4.2 One-to-Many Relationships

| Parent | Child | Foreign Key | Cascade Behavior |
|--------|-------|-------------|------------------|
| seasons | matches | matches.season_id | ON DELETE RESTRICT |
| venues | matches | matches.venue_id | ON DELETE RESTRICT |
| users | matches (recorded_by) | matches.recorded_by_admin_id | ON DELETE RESTRICT |
| matches | match_attendance | match_attendance.match_id | ON DELETE CASCADE |
| matches | match_stats | match_stats.match_id | ON DELETE CASCADE |
| matches | player_ratings | player_ratings.match_id | ON DELETE CASCADE |
| matches | votes | votes.match_id | ON DELETE CASCADE |
| matches | goal_details | goal_details.match_id | ON DELETE CASCADE |
| matches | notifications | notifications.match_id | ON DELETE SET NULL |
| players | match_attendance | match_attendance.player_id | ON DELETE RESTRICT |
| players | match_stats | match_stats.player_id | ON DELETE RESTRICT |
| players | goal_details | goal_details.player_id | ON DELETE RESTRICT |
| players | player_ratings (rater) | player_ratings.rater_id | ON DELETE RESTRICT |
| players | player_ratings (ratee) | player_ratings.ratee_id | ON DELETE RESTRICT |
| players | votes (voter) | votes.voter_id | ON DELETE RESTRICT |
| players | votes (votee) | votes.votee_id | ON DELETE RESTRICT |
| players | notifications | notifications.user_id | ON DELETE CASCADE |
| match_stats | goal_details | goal_details.match_stat_id | ON DELETE CASCADE |
| matches | match_stat_approvals | match_stat_approvals.match_id | ON DELETE CASCADE |
| users | match_stat_approvals | match_stat_approvals.admin_id | ON DELETE RESTRICT |

### 4.3 Many-to-Many Relationships

While not explicitly many-to-many in the traditional sense, these relationships are effectively many-to-many through junction tables:

| Entity A | Entity B | Junction Table | Description |
|----------|----------|----------------|-------------|
| players | matches | match_attendance | Players can attend many matches; matches have many players |
| players | players | player_ratings | Players rate other players (self-referential with match context) |

---

## 5. Enums & Lookup Tables

### 5.1 User Roles

**Storage**: Enum values in `users.role`

| Value | Description |
|-------|-------------|
| `super_admin` | System owner with full access |
| `admin` | Elevated permissions for match/stat management |
| `player` | Standard user with limited permissions |

### 5.2 Match Formats

**Storage**: Enum values in `matches.format`

| Value | Description |
|-------|-------------|
| `5-a-side` | Five players per side |
| `6-a-side` | Six players per side |
| `7-a-side` | Seven players per side |

### 5.3 Preferred Footing

**Storage**: Enum values in `players.preferred_footing`

| Value | Description |
|-------|-------------|
| `left` | Left-footed |
| `right` | Right-footed |
| `both` | Both feet |

### 5.4 Goal Foot Used

**Storage**: Enum values in `goal_details.foot_used`

| Value | Description |
|-------|-------------|
| `left` | Left foot |
| `right` | Right foot |
| `header` | Header |

### 5.5 Vote Types

**Storage**: Enum values in `votes.vote_type`

| Value | Description |
|-------|-------------|
| `MOTM` | Man of the Match |
| `GOTM` | Goal of the Match |

### 5.6 Contestation Status

**Storage**: Enum values in `stat_contestations.status`

| Value | Description |
|-------|-------------|
| `pending` | Awaiting admin review |
| `approved` | Approved and stats updated |
| `rejected` | Rejected, no change |

### 5.7 Resolution Actions

**Storage**: Enum values in `contestation_resolutions.action`

| Value | Description |
|-------|-------------|
| `approved` | Contestation approved |
| `rejected` | Contestation rejected |

### 5.8 Notification Types

**Storage**: Enum values in `notifications.type`

| Value | Description |
|-------|-------------|
| `match_recorded` | New match recorded |
| `voting_open` | Voting/rating available |
| `goal_details_requested` | Prompt to add goal details |
| `contestation_resolved` | Stat contestation resolved |
| `contestation_submitted` | New contestation (admin) |
| `season_ended` | Season ended |
| `season_started` | New season started |

### 5.9 Positions

**Storage**: Array of strings in `match_stats.positions`

**Valid Position Combinations**:

Horizontal: `Left`, `Right`, `Center`  
Vertical: `Forward`, `Mid`, `Defense`, `Goalie`

**Examples**:
- `"Left Forward"`
- `"Center Mid"`
- `"Right Defense"`
- `"Goalie"` (no horizontal prefix needed)

**Implementation Note**: Validation handled at application level.

---

## 6. Indexes & Performance

### 6.1 Primary Indexes

All tables use UUID primary keys with default indexes.

### 6.2 Foreign Key Indexes

All foreign key columns are indexed for join performance:
- `users.player_id`
- `matches.season_id`
- `matches.venue_id`
- `matches.recorded_by_admin_id`
- `match_attendance.match_id`
- `match_attendance.player_id`
- `match_stats.match_id`
- `match_stats.player_id`
- `match_stats.recorded_by_admin_id`
- `goal_details.match_stat_id`
- `goal_details.player_id`
- `goal_details.match_id`
- `player_ratings.match_id`
- `player_ratings.rater_id`
- `player_ratings.ratee_id`
- `votes.match_id`
- `votes.voter_id`
- `votes.votee_id`
- `stat_contestations.match_stat_id`
- `stat_contestations.match_id`
- `stat_contestations.player_id`
- `contestation_resolutions.contestation_id`
- `contestation_resolutions.resolved_by_admin_id`
- `notifications.user_id`
- `notifications.match_id`
- `match_stat_approvals.match_id`
- `match_stat_approvals.admin_id`
- `season_summaries.season_id`

### 6.3 Unique Constraints

**Composite Unique Indexes**:
- `(match_id, player_id)` on `match_attendance`
- `(match_id, player_id)` on `match_stats`
- `(match_stat_id, goal_number)` on `goal_details`
- `(match_id, rater_id, ratee_id)` on `player_ratings`
- `(match_id, voter_id, vote_type)` on `votes`
- `(match_id, admin_id)` on `match_stat_approvals`

**Single Column Unique Indexes**:
- `users.phone_number`
- `users.player_id`
- `players.jersey_number` (where not null)
- `matches.shareable_link` (where not null)

### 6.4 Query Optimization Indexes

**Frequently Queried Fields**:
- `players.is_archived` - Filter active players
- `venues.is_active` - Filter active venues
- `seasons.is_active` - Find current season
- `matches.deleted_at` - Exclude soft-deleted matches
- `notifications.is_read` - Unread notification count
- `stat_contestations.status` - Pending contestations
- `votes.vote_type` - Separate MOTM/GOTM queries

**Compound Indexes for Common Queries**:
- `(match_id, attended)` on `match_attendance` - Attending players per match
- `(season_id, match_date)` on `matches` - Season match history
- `(player_id, is_read)` on `notifications` - Unread notifications per user

---

## 7. Data Integrity Rules

### 7.1 Check Constraints

| Table | Column | Constraint |
|-------|--------|------------|
| matches | intensity_level | CHECK (intensity_level BETWEEN 1 AND 5) |
| matches | opposition_level | CHECK (opposition_level BETWEEN 1 AND 5) |
| matches | home_score | CHECK (home_score >= 0) |
| matches | away_score | CHECK (away_score >= 0) |
| match_stats | goals | CHECK (goals >= 0) |
| match_stats | assists | CHECK (assists >= 0) |
| goal_details | goal_number | CHECK (goal_number >= 1) |
| player_ratings | passing | CHECK (passing BETWEEN 1 AND 5) |
| player_ratings | dribbling | CHECK (dribbling BETWEEN 1 AND 5) |
| player_ratings | impact | CHECK (impact BETWEEN 1 AND 5) |
| player_ratings | shooting | CHECK (shooting BETWEEN 1 AND 5) |
| player_ratings | overall | CHECK (overall BETWEEN 1 AND 5) |

### 7.2 Application-Level Constraints

**Business Logic Constraints** (enforced in application code):

1. **User Management**:
   - Maximum 3 admins (1 super_admin + 2 admin)
   - Super admin role cannot be transferred
   - Phone number must be in E.164 format

2. **Player Profiles**:
   - Jersey numbers must be unique across active players
   - Onboarding requires: nickname, preferred_footing
   - Profile picture optional but encouraged

3. **Match Recording**:
   - Enforce recording flow sequence
   - Prevent duplicate matches (same date/time/venue)
   - Only admins can record matches

4. **Attendance**:
   - Only attending players eligible for stats/ratings/voting
   - Archived players excluded from new match attendance

5. **Ratings**:
   - Players cannot rate themselves (rater_id ≠ ratee_id)
   - Only attending players can rate/be rated
   - Each player rates exactly n-1 others

6. **Voting**:
   - Players cannot vote for themselves for MOTM
   - One vote per type per match per player
   - Vote records hidden from players, visible to admins

7. **Contestations**:
   - Players can only contest their own stats
   - Approved contestations update original match_stats

8. **Seasons**:
   - Only one active season at a time
   - Season end requires two admin confirmations

### 7.3 Triggers

**Recommended Database Triggers**:

1. **updated_at Timestamp**:
   ```sql
   CREATE TRIGGER set_updated_at
   BEFORE UPDATE ON {table_name}
   FOR EACH ROW
   EXECUTE FUNCTION update_updated_at_column();
   ```
   Apply to all tables with `updated_at` column.

2. **Season Active Constraint**:
   ```sql
   CREATE TRIGGER enforce_single_active_season
   BEFORE INSERT OR UPDATE ON seasons
   FOR EACH ROW
   EXECUTE FUNCTION check_active_season_limit();
   ```
   Ensures only one season has `is_active = TRUE`.

---

## 8. Migration Considerations

### 8.1 Initial Schema Setup

**Recommended Migration Order**:

1. Create enums/types
2. Create core tables: `users`, `players`, `seasons`, `venues`
3. Create match tables: `matches`, `match_attendance`, `match_stats`
4. Create detail tables: `goal_details`, `player_ratings`, `votes`
5. Create contestation tables: `stat_contestations`, `contestation_resolutions`
6. Create summary tables: `notifications`, `season_summaries`
7. Add foreign key constraints
8. Add indexes
9. Add triggers

### 8.2 Seed Data

**Required Initial Data**:

1. **First Season**:
   ```sql
   INSERT INTO seasons (name, start_date, is_active)
   VALUES ('Season 1', CURRENT_DATE, TRUE);
   ```

2. **Initial Venue** (if known):
   ```sql
   INSERT INTO venues (name, location, is_active)
   VALUES ('Default Venue', 'TBD', TRUE);
   ```

3. **Super Admin User** (after first signup):
   ```sql
   UPDATE users
   SET role = 'super_admin'
   WHERE phone_number = '{super_admin_phone}';
   ```

### 8.3 Default Values

**Automatic Defaults**:
- All UUIDs generated via `uuid_generate_v4()`
- All timestamps default to `NOW()`
- Boolean flags default to `FALSE` unless specified
- Integer counters default to `0`

---

## 9. Entity Relationship Diagrams

### 9.1 Core Authentication & User Management

```mermaid
erDiagram
    users ||--o| players : "claims profile"
    
    users {
        uuid id PK
        varchar phone_number UK
        boolean phone_verified
        varchar role
        uuid player_id FK
        boolean onboarding_completed
        timestamptz last_login_at
        timestamptz created_at
        timestamptz updated_at
    }
    
    players {
        uuid id PK
        varchar name
        varchar nickname
        integer jersey_number UK
        varchar preferred_footing
        text profile_picture
        boolean is_archived
        timestamptz archived_at
        timestamptz created_at
        timestamptz updated_at
    }
```

### 9.2 Season & Venue Management

```mermaid
erDiagram
    seasons ||--o{ matches : "contains"
    venues ||--o{ matches : "hosts"
    seasons ||--o| season_summaries : "summarizes"
    
    seasons {
        uuid id PK
        varchar name
        date start_date
        date end_date
        boolean is_active
        timestamptz ended_at
        uuid ended_by_admin_id FK
        uuid confirmed_by_admin_id FK
        timestamptz created_at
        timestamptz updated_at
    }
    
    venues {
        uuid id PK
        varchar name
        text location
        boolean is_active
        timestamptz deactivated_at
        timestamptz created_at
        timestamptz updated_at
    }
    
    matches {
        uuid id PK
        uuid season_id FK
        uuid venue_id FK
        date match_date
        time match_time
        varchar format
        integer intensity_level
        integer opposition_level
        integer home_score
        integer away_score
        varchar shareable_link UK
        uuid recorded_by_admin_id FK
        timestamptz deleted_at
        timestamptz created_at
        timestamptz updated_at
    }
    
    season_summaries {
        uuid id PK
        uuid season_id FK
        uuid top_scorer_id FK
        integer top_scorer_goals
        uuid top_playmaker_id FK
        integer top_playmaker_assists
        uuid player_of_season_id FK
        decimal player_of_season_score
        integer total_matches
        integer total_goals
        timestamptz created_at
        timestamptz updated_at
    }
```

### 9.3 Match Attendance & Stats

```mermaid
erDiagram
    matches ||--o{ match_attendance : "tracks"
    matches ||--o{ match_stats : "records"
    players ||--o{ match_attendance : "attends"
    players ||--o{ match_stats : "performs"
    match_stats ||--o{ goal_details : "details"
    
    match_attendance {
        uuid id PK
        uuid match_id FK
        uuid player_id FK
        boolean attended
        timestamptz created_at
        timestamptz updated_at
    }
    
    match_stats {
        uuid id PK
        uuid match_id FK
        uuid player_id FK
        integer goals
        integer assists
        text[] positions
        boolean is_verified
        timestamptz created_at
        timestamptz updated_at
    }
    
    goal_details {
        uuid id PK
        uuid match_stat_id FK
        uuid player_id FK
        uuid match_id FK
        integer goal_number
        varchar foot_used
        text description
        boolean is_best_goal
        timestamptz created_at
        timestamptz updated_at
    }
```

### 9.4 Ratings & Voting

```mermaid
erDiagram
    matches ||--o{ player_ratings : "generates"
    matches ||--o{ votes : "receives"
    players ||--o{ player_ratings : "rates (rater)"
    players ||--o{ player_ratings : "is rated (ratee)"
    players ||--o{ votes : "casts"
    
    player_ratings {
        uuid id PK
        uuid match_id FK
        uuid rater_id FK
        uuid ratee_id FK
        integer passing
        integer dribbling
        integer impact
        integer shooting
        integer overall
        timestamptz created_at
        timestamptz updated_at
    }
    
    votes {
        uuid id PK
        uuid match_id FK
        uuid voter_id FK
        varchar vote_type
        uuid votee_id FK
        timestamptz created_at
        timestamptz updated_at
    }
```

### 9.5 Notifications

```mermaid
erDiagram
    users ||--o{ notifications : "receives"
    matches ||--o{ notifications : "references"
    
    notifications {
        uuid id PK
        uuid user_id FK
        varchar type
        varchar title
        text message
        uuid match_id FK
        boolean is_read
        timestamptz read_at
        timestamptz created_at
    }
```

---

## 10. Appendices

### 10.1 Open Questions

1. **Player of Season Formula**: Exact calculation method pending
   - Suggested: Weighted average of MOTM count and average overall rating
   - Example: `(MOTM_count * 0.6) + (avg_overall_rating * 0.4)`

2. **Voting Deadline**: Should there be a time limit for voting?
   - Suggested: 7 days after match recording

3. **Rating Requirement**: Are player ratings mandatory or optional?
   - Suggested: Optional but encouraged via notifications

4. **Tie-Breaking Logic**: For voting ties, should there be secondary criteria?
   - Current: Allow shared winners
   - Alternative: Use average rating as tiebreaker

### 10.2 Future Considerations

**Potential Schema Extensions**:

1. **Player Statistics Cache Table**:
   - Pre-calculated aggregates for performance
   - Career totals, averages, streaks
   - Refresh on match recording

2. **Match Events Timeline**:
   - Minute-by-minute match events
   - Goal timestamps, substitutions
   - Enhanced match replay

3. **Team/Formation Tracking**:
   - Store team compositions
   - Track formation effectiveness
   - Analyze player partnerships

4. **Media Attachments**:
   - Match photos/videos
   - Goal clips
   - Highlight reels

5. **Chat/Comments**:
   - Match discussion threads
   - Player-to-player messaging
   - Group announcements

### 10.3 Related Documents

- Software Requirements Specification (SRS) v0.1
- Product Requirements Document (PRD) v0.1
- Technical Architecture Document (TBD)
- API Specification (TBD)
- Frontend Design System (TBD)

---

*Document Version: 0.1 (Draft)*  
*Last Updated: January 2026*  
*Database: Supabase (PostgreSQL 15+)*