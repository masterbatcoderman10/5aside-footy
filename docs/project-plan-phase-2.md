# 5Aside Footy - Phase 2 Component Plan

## 1. Executive Summary

Phase 2 delivers the missing UI components needed for leaderboards, notifications, admin management, contestations, and shareable match views. This plan focuses on building **2 new atoms**, **9 new molecules**, **19 new organisms**, and **1 new template**, plus the supporting foundation and QA work to keep the atomic design system consistent.

---

## 2. Scope

### 2.1 Component Inventory

| Layer | New Components | Count |
|-------|----------------|-------|
| Atoms | Table, Tabs | 2 |
| Molecules | StreakBadge, RankBadge, NotificationItem, ContestationBadge, SeasonPicker, FilterTabs, MatchListItem, PlayerListItem, ExportButton | 9 |
| Organisms | LeaderboardTable, StreakRecordsCard, ActiveStreaksCard, MatchHistoryTable, MatchDetailView, VotingResultsDisplay, NotificationPanel, NotificationList, SeasonSummaryCard, SeasonManagementPanel, ContestationForm, ContestationReviewCard, ContestationList, RosterManagementList, VenueManagementList, SharedMatchView, PositionFrequencyChart, StatTrendChart, AdminPromotionDialog | 19 |
| Templates | MatchDetailTemplate | 1 |

### 2.2 References

- `docs/atomic-design-system.md` (Phase 2 Components)
- `docs/SRS.md` (FR-LEADER, FR-NOTIF, FR-SEASON, FR-CONTEST, FR-ADMIN, FR-LINK, FR-PROG)
- `docs/design-spec.md` (tables, admin views, desktop optimization)

---

## 3. Dependency Legend

| Symbol | Meaning |
|--------|---------|
| `->` | Sequential dependency (must complete before) |
| `||` | Parallel (can run concurrently) |
| `*` | Critical path task |

---

## 4. Work Package Overview

| WP | Name | Tasks | Dependencies | Parallel Streams | Duration (Units) |
|----|------|-------|--------------|------------------|------------------|
| **WP2.0** | Foundation Updates | 2 | None | 1 | 2 |
| **WP2.1** | Atom Layer | 2 | WP2.0 (partial) | 1 | 2 |
| **WP2.2** | Molecule Layer | 9 | WP2.1 (partial) | 4 | 3 |
| **WP2.3** | Organism Layer | 19 | WP2.2 (partial) | 5 | 6 |
| **WP2.4** | Template Layer | 1 | WP2.3 (partial) | 1 | 1 |
| **WP2.5** | QA & Showcase | 3 | WP2.1-4 | 1 | 2 |

**Total Estimated Duration (Critical Path)**: 16 units

---

## 5. Work Package Details

### WP2.0: Foundation Updates

**Duration**: 2 units  
**Parallelism**: None (blocking)  
**Goal**: Install missing primitives and define the charting approach used by progress components.

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| P2.0.1 | Add shadcn `table` + `tabs` primitives | 1 | None | Required for Table/Tabs atoms |
| P2.0.2 | Choose charting approach + base styles | 1 | None | SVG or canvas; enforce design tokens |

---

### WP2.1: Atom Layer

**Duration**: 2 units  
**Parallelism**: 1 stream  
**Goal**: Wrap new shadcn primitives into atoms with app defaults.

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| P2.1.1 | Table atom | 1 | P2.0.1 | Export full primitive set (Head, Body, Row, Cell) |
| P2.1.2 | Tabs atom | 1 | P2.0.1 | Provide app defaults + variants |

---

### WP2.2: Molecule Layer

**Duration**: 3 units  
**Parallelism**: 4 streams  
**Goal**: Compose atoms into reusable UI units.

#### Stream 2A: Badges

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| P2.2.1 | StreakBadge | 1 | None | Icon + count; supports active/inactive states |
| P2.2.2 | RankBadge | 1 | None | Rank + delta indicator (up/down/flat) |
| P2.2.3 | ContestationBadge | 1 | None | "Disputed" status styling |

#### Stream 2B: Filters & Selectors

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| P2.2.4 | SeasonPicker | 1 | None | Select atom with season labels |
| P2.2.5 | FilterTabs | 1 | P2.1.2 | Tabs-based season toggle |

#### Stream 2C: Lists

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| P2.2.6 | MatchListItem | 1 | None | Compact match row for table/list reuse |
| P2.2.7 | PlayerListItem | 1 | None | Roster list row with role/status metadata |

#### Stream 2D: Actions

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| P2.2.8 | NotificationItem | 1 | None | Notification row with icon + badge |
| P2.2.9 | ExportButton | 1 | None | Loading state with Spinner |

---

### WP2.3: Organism Layer

**Duration**: 6 units  
**Parallelism**: 5 streams  
**Goal**: Build complex UI sections for admin, leaderboards, notifications, and match views.

#### Stream 3A: Leaderboards & Progress

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| P2.3.1 | LeaderboardTable | 1 | P2.1.1 -> P2.2.1 -> P2.2.2 | Table + rank + streak combos |
| P2.3.2 | StreakRecordsCard | 1 | P2.2.1 | All-time records |
| P2.3.3 | ActiveStreaksCard | 1 | P2.2.1 | Current active streaks |
| P2.3.4 | PositionFrequencyChart | 2 | P2.0.2 | Uses charting approach |
| P2.3.5 | StatTrendChart | 2 | P2.0.2 | Goals/assists/ratings lines |

#### Stream 3B: Match & Voting

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| P2.3.6 | MatchHistoryTable | 1 | P2.1.1 -> P2.2.6 | Desktop-optimized table |
| P2.3.7 | VotingResultsDisplay | 1 | P2.2.1 | MOTM/GOTM winners card |
| P2.3.8 | MatchDetailView | 2 | P2.3.7 | Detail summary + stats + results |
| P2.3.9 | SharedMatchView | 1 | P2.3.8 | Shareable link landing |

#### Stream 3C: Notifications

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| P2.3.10 | NotificationPanel | 1 | P2.2.8 | Dropdown/slide-out list |
| P2.3.11 | NotificationList | 1 | P2.2.8 | Full history list |

#### Stream 3D: Season & Admin Management

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| P2.3.12 | SeasonSummaryCard | 1 | None | Awards at season end |
| P2.3.13 | SeasonManagementPanel | 1 | None | Start/end season controls |
| P2.3.14 | RosterManagementList | 2 | P2.2.7 | CRUD list with actions |
| P2.3.15 | VenueManagementList | 1 | None | Venue CRUD + active toggle |
| P2.3.16 | AdminPromotionDialog | 1 | None | Promote/demote confirmation |

#### Stream 3E: Contestations

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| P2.3.17 | ContestationForm | 1 | None | Player submission form |
| P2.3.18 | ContestationReviewCard | 1 | None | Admin review card |
| P2.3.19 | ContestationList | 1 | P2.3.18 | Pending queue layout |

---

### WP2.4: Template Layer

**Duration**: 1 unit  
**Parallelism**: 1 stream  
**Goal**: Compose organism-level views into a match detail template.

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| P2.4.1 | MatchDetailTemplate | 1 | P2.3.8 -> P2.3.7 | Layout for full match detail page |

---

### WP2.5: QA & Showcase

**Duration**: 2 units  
**Parallelism**: 1 stream  
**Goal**: Visual verification and cleanup for all new components.

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| P2.5.1 | Update component showcases | 1 | WP2.1-4 | Add new components to dev-only showcases |
| P2.5.2 | Lint + token audit | 1 | WP2.1-4 | Ensure token usage and import rules |
| P2.5.3 | Responsive review (desktop + mobile) | 1 | WP2.1-4 | Table/notification/management views |

---

## 6. Master Gantt Chart

```mermaid
gantt
    title Phase 2 Components - Timeline
    dateFormat X
    axisFormat %s

    section WP2.0: Foundation
    Add table/tabs primitives          :p201, 0, 1
    Charting approach + base styles    :p202, 0, 1

    section WP2.1: Atoms
    Table atom                         :p211, after p201, 1
    Tabs atom                          :p212, after p201, 1

    section WP2.2: Molecules (Badges)
    StreakBadge                        :p221, after p211, 1
    RankBadge                          :p222, after p211, 1
    ContestationBadge                  :p223, after p211, 1

    section WP2.2: Molecules (Filters)
    SeasonPicker                       :p224, after p211, 1
    FilterTabs                         :p225, after p212, 1

    section WP2.2: Molecules (Lists)
    MatchListItem                      :p226, after p211, 1
    PlayerListItem                     :p227, after p211, 1

    section WP2.2: Molecules (Actions)
    NotificationItem                   :p228, after p211, 1
    ExportButton                       :p229, after p211, 1

    section WP2.3: Organisms (Leaderboards)
    LeaderboardTable                   :p231, after p221 p222, 1
    StreakRecordsCard                  :p232, after p221, 1
    ActiveStreaksCard                  :p233, after p221, 1
    PositionFrequencyChart             :p234, after p202, 2
    StatTrendChart                     :p235, after p202, 2

    section WP2.3: Organisms (Match/Voting)
    MatchHistoryTable                  :p236, after p226, 1
    VotingResultsDisplay               :p237, after p221, 1
    MatchDetailView                    :p238, after p237, 2
    SharedMatchView                    :p239, after p238, 1

    section WP2.3: Organisms (Notifications)
    NotificationPanel                  :p2310, after p228, 1
    NotificationList                   :p2311, after p228, 1

    section WP2.3: Organisms (Season/Admin)
    SeasonSummaryCard                  :p2312, after p211, 1
    SeasonManagementPanel              :p2313, after p211, 1
    RosterManagementList               :p2314, after p227, 2
    VenueManagementList                :p2315, after p211, 1
    AdminPromotionDialog               :p2316, after p211, 1

    section WP2.3: Organisms (Contestations)
    ContestationForm                   :p2317, after p211, 1
    ContestationReviewCard             :p2318, after p211, 1
    ContestationList                   :p2319, after p2318, 1

    section WP2.4: Templates
    MatchDetailTemplate                :p241, after p238, 1

    section WP2.5: QA & Showcase
    Showcase updates                   :p251, after p241 p2319 p2316 p239, 1
    Lint + token audit                 :p252, after p251, 1
    Responsive review                  :p253, after p251, 1
```

---

## 7. Milestones

| Unit | Milestone | Verification |
|------|-----------|--------------|
| 2 | Foundation ready | `table` + `tabs` primitives installed, charting decision documented |
| 4 | Atoms complete | Table + Tabs atoms in `atoms/` |
| 7 | Molecules complete | All 9 molecules in `molecules/` |
| 13 | Organisms complete | All 19 organisms in `organisms/` |
| 14 | Template complete | MatchDetailTemplate in `templates/` |
| 16 | Phase 2 complete | Showcases updated, lint clean, responsive review done |

---

## 8. Risks & Mitigations

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Charting approach conflicts with token system | Medium | Medium | Lock SVG/canvas approach early (P2.0.2) |
| Table layouts overflow on mobile | Medium | Medium | Use responsive review + compact list fallback |
| Notification density impacts performance | Low | Medium | Use virtualization if list grows (later phase) |
| Admin CRUD views grow in scope | Medium | Medium | Keep scope to list + basic actions |

---

## 9. Definition of Done

- All Phase 2 components exist in correct atomic layers.
- No import hierarchy violations (atoms -> molecules -> organisms -> templates).
- No raw colors; design tokens only.
- Lint is clean for all touched files.
- Desktop + mobile views verified for tables, notifications, and admin lists.

---

*Document Version: 1.0*  
*Last Updated: January 2026*
