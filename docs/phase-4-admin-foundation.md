# Phase 4 - Admin Foundation Plan

This document details the Phase 4 work breakdown and parallelizable streams. It is scoped to the Admin Foundation requirements in docs/tasks.md.

## Goals
- Establish role-based access control primitives used by all admin features.
- Deliver admin tools for roster management, venue management, and admin promotion.
- Keep all admin and super admin actions consistently guarded and auditable.

## Dependencies and Gate
Phase 4 is blocked by the RBAC gate. No admin UI should be shipped without completing 4.1.

Gate 4.1 - Role-Based Access Control
- 4.1.1 Role checking utilities
  - Purpose: Centralize role logic for guard components and UI action gating.
  - Inputs: Current user object with role information.
  - Output: Helpers like isAdmin(), isSuperAdmin(), and role-based condition checks.
  - Acceptance: Single source of truth for role checks used everywhere in Phase 4.
- 4.1.2 AdminGuard component
  - Purpose: Protect admin-only routes and UI sections.
  - Inputs: Children content, current user role.
  - Output: Render children if admin or super admin; otherwise show access denied or redirect.
  - Acceptance: Guards admin routes in roster management and admin promotion areas.
- 4.1.3 SuperAdminGuard component
  - Purpose: Protect super admin-only routes and UI sections.
  - Inputs: Children content, current user role.
  - Output: Render children only if super admin.
  - Acceptance: Guards venue management and super admin actions.

## Parallel Streams After Gate 4.1
Once 4.1 is done, the rest of Phase 4 can be executed in parallel across three streams. Each stream has its own list view as the feature hub, and independent actions or modals that can be developed in parallel if needed.

Stream A - Roster Management (Admin)
- 4.2.1 Roster list view (claimed vs unclaimed)
  - Purpose: Core admin hub listing all players with status and action entry points.
  - Inputs: Player list, claimed status, archived status.
  - Output: Table/list with search, filter, and action entry points (edit, archive, jersey).
  - Acceptance: Admin can see all players and status at a glance.
- 4.2.2 Add new player form (name only)
  - Purpose: Allow admins to add new players quickly.
  - Inputs: Name.
  - Output: Create player action; success feedback.
  - Acceptance: New player appears in list with unclaimed status.
- 4.2.3 Edit player details modal
  - Purpose: Update player metadata.
  - Inputs: Player name, nickname, preferred foot, jersey number.
  - Output: Update action; form validation; success feedback.
  - Acceptance: Updated fields reflect immediately in list and details.
- 4.2.4 Archive player flow (confirmation required)
  - Purpose: Soft remove a player from active roster.
  - Inputs: Player selection, confirmation.
  - Output: Archive action; player is hidden from active list or marked archived.
  - Acceptance: Archived players are clearly distinguishable and excluded by default.
- 4.2.5 Assign jersey number with unique validation
  - Purpose: Enforce unique jersey numbers across players.
  - Inputs: Number entry or edit.
  - Output: Validation error on duplicates; successful assignment when unique.
  - Acceptance: Duplicate numbers blocked with clear error feedback.

Stream B - Venue Management (Super Admin)
- 4.3.1 Venue list view
  - Purpose: Core hub for venue administration.
  - Inputs: Venue list with active/inactive status and location.
  - Output: List with actions (edit, deactivate, add).
  - Acceptance: Super admin can view all venues and status.
- 4.3.2 Add venue form (name, location)
  - Purpose: Create venues for scheduling.
  - Inputs: Name, location.
  - Output: Create action with success feedback.
  - Acceptance: New venue appears in list as active.
- 4.3.3 Edit venue modal
  - Purpose: Update venue name and location.
  - Inputs: Name, location.
  - Output: Update action; validation and feedback.
  - Acceptance: List updates on save.
- 4.3.4 Deactivate venue toggle
  - Purpose: Disable a venue without deleting it.
  - Inputs: Venue selection, toggle confirmation if needed.
  - Output: Deactivate action; venue shown as inactive.
  - Acceptance: Inactive venues cannot be selected for new matches.

Stream C - Admin Promotion (Super Admin)
- 4.4.1 Current admins list
  - Purpose: Visibility of active admins and limit tracking.
  - Inputs: Admin list, role data.
  - Output: List with promote/demote actions.
  - Acceptance: Shows current count and any capacity constraints.
- 4.4.2 Promote player to admin (max 2 admins rule)
  - Purpose: Elevate players while enforcing admin limit.
  - Inputs: Player selection.
  - Output: Promote action; validation if max admins reached.
  - Acceptance: Promotion is blocked when limit reached and explained clearly.
- 4.4.3 Demote admin to player
  - Purpose: Revoke admin privileges.
  - Inputs: Admin selection, confirmation.
  - Output: Demote action; immediate role update.
  - Acceptance: User no longer has access to admin routes.

## Cross-Stream Shared Work
These are not separate tasks but should be aligned across streams to reduce churn.
- Confirmation modal pattern (archive, deactivate, demote).
- Form validation patterns for name, location, jersey uniqueness.
- Empty states and loading states aligned with the design system.
- Role gating at both page level (guards) and action level (button visibility).

## Parallelization Map

Gate: 4.1 must finish first.
After gate:
- Stream A, Stream B, Stream C can proceed in parallel.
- Within each stream, list view is the first deliverable, but actions can be built in parallel if the data layer is ready.

Suggested order per stream:
- List view -> Add form -> Edit modal -> Deactivate/Archive -> Validation edge cases.

## Definition of Done for Phase 4
- All admin and super admin routes are protected by the correct guard.
- Roster, venue, and admin promotion tools function end-to-end with validation.
- All actions provide clear success and error feedback.
- No lint errors in files touched by Phase 4 work.

## Open Questions and Assumptions
- Assumption: Max admins is enforced at 2 and applies globally (not per season).
- Assumption: Archived players remain visible in a filtered view for audit.
- Assumption: Deactivated venues are excluded from match creation.
