# 5Aside Footy - Design Specification

## 1. Design Philosophy

### 1.1 Core Aesthetic: "Monotone Teal"
The design language is defined by a strict, immersive Monotone Teal palette. Grey tones are explicitly excluded to maintain a unique, premium, and unified brand identity. The interface relies on varying saturations and opacities of a single hue to create depth and hierarchy.

### 1.2 Interaction Principles
- **Intelligent over Manual:** Reduce form filling. Use smart defaults, visual selectors, and "tinder-style" or "pitch-view" interactions.
- **Multi-Page > Scrolling:** Avoid long vertical scrolls. Break complex inputs into distinct, full-screen steps with horizontal transitions (wizard style).
- **Dynamic Feedback:** UI elements react to context (e.g., the "Notch" navigation).
- **Mobile First:** Primary navigation and interaction zones are at the bottom of the screen.

---

## 2. Color System

### 2.1 The Teal Palette
All UI elements must be derived from this scale.

| Token | Hex | Usage |
|-------|-----|-------|
| `teal-25` | `#F0FDFA` | **Background**. The canvas color. Almost white. |
| `teal-50` | `#CCFBF1` | **Surface/Cards**. Used for list items, widgets, containers. |
| `teal-100` | `#99F6E4` | **Subtle Borders/Dividers**. |
| `teal-400` | `#2DD4BF` | **Accents**. Secondary indicators, inactive icons. |
| `teal-500` | `#14B8A6` | **Primary Brand**. Main buttons, active states, "Add" actions. |
| `teal-700` | `#0F766E` | **Secondary Text**. Subtitles, metadata. |
| `teal-900` | `#134E4A` | **Primary Text**. Headings, body text. Used instead of black. |

### 2.2 Functional Colors
- **Success:** `teal-500` (The brand color doubles as success).
- **Error:** `#BE123C` (Rose-700) - Used sparingly for critical errors, kept deep to match the heavy teal contrast.
- **Warning:** `#D97706` (Amber-600) - Used for pending states, alerts.

---

## 3. Navigation Architecture

### 3.1 Mobile: The "Dynamic Notch" & Bottom Bar
A custom navigation component that combines a standard tab bar with a dynamic status indicator.

**Structure:**
- **Bottom Layer:** A glassmorphic (blurred teal-25) bar containing 3 icons:
  1.  **Matches** (Left): List of past/upcoming games.
  2.  **Progress** (Center): Personal stats and leaderboards.
  3.  **Profile** (Right): Settings and user identity.

- **The "Notch" (FAB Replacement):**
  - **Position:** Floating centered just above the tab bar.
  - **State A (Collapsed):** A pill-shaped indicator displaying context.
    - *Example:* "Next Match: Sun 8pm" or "Rate Players (3)" or "Stats Pending".
  - **State B (Expanded):** When tapped, it expands smoothly into a card or transitions to the relevant action screen (e.g., Match Recording, Voting).
  - **Admin View:** For admins, this is the primary entry point for "Record Match".
  - **Admin Badge:** Shows pending approvals count (e.g., "2 Matches Pending Review").

### 3.2 Desktop: Sidebar
- A fixed left sidebar containing the same primary navigation items + "Admin Tools" (if applicable).
- The "Dynamic Notch" content moves to a persistent "Action Widget" at the top of the main dashboard area.

---

## 4. Key UX Flows

### 4.1 Match Recording (Admin)
**Goal:** Create the "Match Shell" efficiently. The flow moves from defining the *Event* to the *People* to the *Outcome*.
**Structure:** 4 Full-Screen Wizard Steps (Horizontal Slide Transitions).

**Screen 1: The Event (Context)**
- **Visuals:**
  - Top: "When did you play?" header.
  - Center: A clean, teal-themed Calendar widget (current week expanded).
  - Bottom: Time Wheel scroller (15min increments) and Venue Pills (e.g., [Wembley] [Powerleague]).
- **Interaction:** Auto-selects "Today" and nearest hour. Tapping a venue highlights it in `teal-500`.
- **Nav:** "Next" button (Bottom Right).

**Screen 2: The Setup (Format)**
- **Visuals:**
  - Header: "Match Format".
  - Center: Large Segmented Control for Format: [5-a-side] [6-a-side] [7-a-side].
  - Lower Center: Sliders for "Intensity" (1-5) and "Opposition Level" (1-5) with emoji labels (e.g., 🥵 for High Intensity).
- **Interaction:** Haptic feedback on slider changes.
- **Nav:** "Next".

**Screen 3: The Roster (Attendance)**
- **Visuals:**
  - Header: "Who played?"
  - Content: A dense grid of Player Cards (Name + Avatar).
  - State: Unselected = `teal-25` (faded). Selected = `teal-500` border + 100% opacity.
- **Interaction:** Tap cards to toggle attendance. Long-press a card to quickly "Guest" a player if needed (future proofing).
- **Shortcuts:** "Select All" / "Clear" textual buttons at top right.
- **Nav:** "Next".

**Screen 4: The Outcome (Score)**
- **Visuals:**
  - Header: "Final Score".
  - Content: Two massive numbers separated by a colon.
  - Controls: Large `+` / `-` buttons below each score.
  - Team Labels: "Us" vs "Them" (or Home/Away).
- **Interaction:** Tapping `+` plays a subtle success sound.
- **Action:** "Create Match" button (Full width, `teal-500`, pulsating).

---

### 4.2 Stats Logging (Self-Reporting)
**Goal:** Fun, context-aware entry for players to report their own stats.
**Structure:** 4 Full-Screen Slides.

**Screen 1: Context (Positions)**
- **Visuals:**
  - Header: "Where did you play?"
  - Content: A graphical **Pitch View Grid**.
    - Zones: Forward (Top), Midfield (Center), Defense (Bottom), Goal (Box).
    - Left/Right/Center subdivisions visible as faint grid lines.
- **Interaction:**
  - Tap a zone to activate it (fills with `teal-400`).
  - Can select multiple zones (e.g., Left Mid + Left Fwd).
- **Nav:** "Next" (Auto-enables after 1 selection).

**Screen 2: Performance (G/A)**
- **Visuals:**
  - Header: "Your Impact".
  - Content: Split screen vertically.
    - Top Half: **Goals**. Large counter with prominent number.
    - Bottom Half: **Assists**. Large counter.
- **Interaction:**
  - Tap top half to focus Goals → reveals `+` / `-` buttons.
  - Tap bottom half to focus Assists.
  - Counter animates with slot-machine style flip on change.
- **Nav:** "Next".

**Screen 3: Your Best Goal (Conditional)**
- **Condition:** Only shown if Goals ≥ 1. Skipped entirely if Goals = 0.
- **Visuals (Goals = 1):**
  - Header: "Describe your goal"
  - Subheader: "This will be your entry for Goal of the Match"
  - Content:
    - Large text area with placeholder: "How did you score?"
    - Preset Pills above text area: [Rocket 🚀] [Curler 🌀] [Tap-in 👆] [Header 🗣️] [Solo run 💨] [Messy 😅]
    - Foot Selector below: [Left] [Right] [Header] — optional but encouraged
- **Visuals (Goals > 1):**
  - Header: "Pick your best goal"
  - Subheader: "Choose the one to enter for Goal of the Match"
  - Content:
    - Horizontal Carousel of Goal Cards: "Goal 1" / "Goal 2" / "Goal 3"
    - Each card shows a number badge and is tappable
    - Selected card: `teal-500` border, ⭐ badge appears, card scales up slightly
    - Below carousel: Same description input + foot selector for the selected goal
- **Interaction:**
  - Tapping a preset pill fills the text area (still editable)
  - Custom text overrides preset
  - For multiple goals: must select one as "Best"
- **Validation:**
  - Cannot proceed without a description (minimum 3 characters)
  - Error state: text area border turns rose-700, helper text appears
- **Nav:** "Next" (disabled until valid description entered).

**Screen 4: Summary**
- **Visuals:**
  - Card displaying: Avatar + Position Map (mini pitch with highlighted zones) + G/A count + "Best Goal" snippet (if applicable).
- **Action:** "Submit Stats" (Swipe-to-confirm button to prevent accidental clicks).
- **Feedback:** On success, button morphs to checkmark, then transitions to confirmation screen.

---

### 4.3 Voting (MOTM & GOTM)
**Goal:** Visual, engaging voting experience.
**Structure:** 2 Distinct Views.

**View 1: Man of the Match (MOTM)**
- **Visuals:** **Pitch View**.
  - Players are scattered on the pitch based on their reported positions.
  - If multiple players played "Center Mid", they are spaced out dynamically to avoid overlap.
  - Player avatars have small badges (e.g., "2G" for 2 goals).
- **Interaction:**
  - Tap a player: They scale up (1.2x) and glow `teal-500`.
  - Confirm Vote button appears at bottom.
- **Feedback:** On vote confirmation, selected player pulses with checkmark overlay.

**View 2: Goal of the Match (GOTM)**
- **Visuals:** **Swipeable Card Stack**.
  - Only goals marked as "Best Goal" are shown.
  - Card Content: Large Avatar, Player Name, and the **Description** in large, quote-style typography.
  - Card background: subtle gradient using `teal-50` to `teal-100`.
- **Interaction:**
  - Swipe Left: "Skip" (card flies off left with slight rotation).
  - Swipe Right: "Vote" (card flies off right with teal glow trail).
  - Or tap dedicated "Vote" button on the card.
- **Empty State:** If no goals were scored, show illustration (see Section 8).

---

### 4.4 Player Ratings
**Goal:** High-focus, distraction-free rating.
**Structure:** Stack of Cards (One per player).

**Screen: The Rating Stack**
- **Visuals:**
  - Single card in focus showing **Ratee's Name & Photo**.
  - Below: 5 Sliders/Gauges for: Passing, Dribbling, Impact, Shooting, Overall.
  - Value displayed as a number (1-5) next to the slider.
  - Slider track: `teal-100`, filled portion: `teal-500`.
- **Interaction:**
  - Adjust sliders with drag or tap on track.
  - "Done" button slides the card away (left exit) and reveals the next player.
  - Progress bar at top (e.g., "3 of 9 players rated").
- **Feedback:** Subtle haptic on slider value change. Card exit has spring animation.

---

### 4.5 Onboarding (First Run)
**Goal:** Quick setup for new users claiming profiles.
**Structure:** 3 Screens.

**Screen 1: Identity**
- **Visuals:** "Who are you?"
- **Content:** Searchable list of the Roster with avatars.
- **Interaction:** Select your name from the list. If already claimed, shows error with explanation.

**Screen 2: Attributes**
- **Visuals:** "Your Style".
- **Content:**
  - **Footing:** Two large footprint icons (Left / Right). Tap one or both.
  - **Jersey:** Number input with large digits.
- **Nav:** "Next".

**Screen 3: Persona**
- **Visuals:** "Look good on the pitch".
- **Content:** Large circular avatar placeholder with camera icon.
- **Interaction:** Tap to upload/take photo. Skip option available (but encouraged).
- **Action:** "Join Team" button.
- **Feedback:** Confetti animation on completion.

---

### 4.6 Admin Approval (Stats Verification)
**Goal:** Quick verification of player-submitted stats with 2-admin approval system. Admins can also input stats on behalf of players who haven't submitted.
**Entry Point:** Dynamic Notch badge ("2 Matches Pending Review") or Admin section.

**Screen 1: Pending Matches List**
- **Visuals:**
  - Header: "Stats Awaiting Approval"
  - List of match cards, each showing:
    - Match date + Venue name
    - Submission count: "6/8 players submitted" (shows how many have submitted vs total attendees)
    - Approval Status Pill:
      - `0/2` — Rose-700 background (needs attention)
      - `1/2` — Amber-600 background (in progress)
      - `2/2` — Hidden (finalized, not shown in pending list)
    - If current admin already approved: subtle checkmark + "You approved"
- **Interaction:** Tap a card to view details.
- **Empty State:** "All caught up!" illustration (see Section 8).

**Screen 2: Match Stats Summary**
- **Visuals:**
  - Header: Match date + Venue
  - Subheader: Approval status ("1/2 Approvals - Waiting for confirmation")
  - **Missing Stats Banner:** If any players haven't submitted, show teal-100 banner at top: "⏳ 2 players haven't submitted stats yet"
  - Scrollable list of all attending players:
    - **Players who submitted stats:**
      - Row: Avatar | Name | Goals | Assists | Position tags
      - Actions (right side):
        - ✓ Approve (teal-500) — confirms this player's stats
        - ✏️ Edit (teal-700) — opens edit modal
    - **Players who haven't submitted:**
      - Row: Avatar | Name | "No stats submitted" in `teal-400` italic
      - Row background: `teal-25` with dashed border (visually distinct)
      - Actions (right side):
        - ➕ Add Stats (teal-500) — opens add stats modal
  - **Validation Warning:** If total reported goals > match score, show amber banner: "⚠️ Reported goals (12) exceed match score (8)"
- **Bulk Actions:**
  - "Approve All" button at bottom (full width, teal-500)
  - Only enabled if: no validation errors AND all players have stats (submitted or admin-added)
  - If players missing stats: button disabled with helper text "Add missing stats to approve"
- **Nav:** Back arrow to return to list.

**Screen 3: Edit Stats Modal**
- **Visuals:**
  - Modal overlay with player name + avatar at top
  - Goals: `+` / `-` counter
  - Assists: `+` / `-` counter
  - Positions: Multi-select pills
- **Actions:** "Save Changes" (teal-500) / "Cancel" (text button)
- **Feedback:** On save, modal closes, row updates with inline success flash.

**Screen 4: Add Stats Modal (Admin Input on Behalf)**
- **Visuals:**
  - Modal overlay with player name + avatar at top
  - Subheader: "Adding stats for [Player Name]" in `teal-700`
  - Same layout as Edit Stats Modal:
    - Goals: `+` / `-` counter (starts at 0)
    - Assists: `+` / `-` counter (starts at 0)
    - Positions: Multi-select pills (required, at least 1)
  - Optional: "Best Goal" section appears if Goals > 0
    - Description text field with preset pills
    - Foot selector: [Left] [Right] [Header]
    - Helper text: "Add goal description for GOTM voting"
- **Validation:**
  - At least one position must be selected
  - If Goals > 0, Best Goal description is encouraged but not mandatory for admin-added stats
- **Actions:** "Add Stats" (teal-500) / "Cancel" (text button)
- **Feedback:** On save, modal closes, row transforms from "missing" state to normal stat row with flash animation.

**Approval Flow:**
1. Admin taps ✓ on a player row → row shows "Approved ✓" state
2. Admin taps "Approve All" → all rows flash success, approval count increments
3. When 2nd admin approves → stats finalized, match removed from pending list
4. All players receive notification: "Match stats confirmed!"

**Admin Add Stats Flow:**
1. Admin taps ➕ on a missing player row → Add Stats Modal opens
2. Admin fills in stats → taps "Add Stats"
3. Row updates to show stats, now has ✓ Approve / ✏️ Edit actions
4. Player receives notification: "Your stats have been added by an admin"

**Retraction Flow:**
- If admin already approved but stats not finalized (1/2):
  - Their ✓ button becomes "Undo" (teal-700, outlined)
  - Tapping "Undo" retracts approval, returns to 0/2 state
- Retraction not available after 2/2 (finalized)

---

## 5. UI Components (shadcn/ui Customization)

### 5.1 Typography
- **Font:** `Inter` or `Geist Sans` (Modern, clean sans-serif).
- **Weights:** Heavy use of **Bold (700)** for numbers and **Medium (500)** for labels.
- **Scale:**
  - Display: 36px / Bold
  - H1: 28px / Bold
  - H2: 22px / Semibold
  - Body: 16px / Regular
  - Caption: 14px / Medium
  - Micro: 12px / Medium

### 5.2 Iconography
- **Library:** Lucide React.
- **Style:** Stroke width `2px` (slightly bolder).
- **Animation:** Interactive icons (e.g., Thumbs up bounces when clicked).

### 5.3 Borders & Radius
- **Radius:** `rounded-xl` (12px) or `rounded-2xl` (16px) for cards to feel friendly/app-like.
- **Borders:** minimal use of borders; rely on color separation (`teal-25` vs `teal-50`).

---

## 6. Component Architecture

### 6.1 Methodology: Atomic Design
The project strictly follows the Atomic Design philosophy to ensure scalability and reusability.

### 6.2 Directory Structure
All UI components reside in `src/components/`, categorized by complexity:

- **`src/components/atoms/`**: The basic building blocks. Cannot be broken down further.
  - *Examples:* `Button`, `Icon`, `Typography`, `AvatarImage`, `Input`, `Badge`, `Slider`.
- **`src/components/molecules/`**: Groups of atoms functioning together as a unit.
  - *Examples:* `FormField` (Label + Input + Error), `UserBadge` (Avatar + Name), `ScoreInput` (Label + Counter), `ApprovalStatusPill`.
- **`src/components/organisms/`**: Complex UI sections composed of groups of molecules and/or atoms.
  - *Examples:* `DynamicNotch` (Status Pill + Expanded Card), `MatchCard` (Header + Teams + Score), `PitchView` (Pitch Grid + Player Avatars), `PlayerStatRow`.
- **`src/components/templates/`**: Page-level layouts that place organisms into a structure.
  - *Examples:* `WizardLayout` (Progress Bar + Content Area + Nav Buttons), `DashboardLayout` (Sidebar + Content + Notch).

### 6.3 Integration with Next.js
- **Pages:** `src/app/**/page.tsx` files serve as the "Pages" in Atomic Design, populating Templates with real data.
- **Layouts:** `src/app/**/layout.tsx` files define the persistent shell (e.g., providing the `DashboardLayout`).

---

## 7. Responsiveness Strategy
- **Breakpoints:**
    - **Mobile (< 768px):** Dynamic Notch + Bottom Bar.
    - **Tablet/Desktop (≥ 768px):** Sidebar + Dashboard Grid.
- **Touch Targets:** All interactive elements must be min `44px` height.
- **Safe Areas:** Respect iOS notch and Android navigation bar spacing.

---

## 8. State Patterns

### 8.1 Loading States
**Skeleton Loaders:** Used when fetching data. Maintain layout structure while content loads.

- **Style:** Rounded rectangles matching content dimensions
- **Color:** `teal-50` base with `teal-100` shimmer gradient
- **Animation:** Gradient sweep left-to-right, 1500ms loop, linear easing
- **Usage:**
  - Match cards: Show card outline with placeholder rows
  - Player lists: Show avatar circles + text bars
  - Stats: Show number placeholders

### 8.2 Empty States
**Purpose:** Guide users when no content exists. Use illustrations + text + optional CTA.

**Style Direction:**
- **Low-fidelity:** Simple geometric shapes, not photorealistic
- **High-contrast:** Bold outlines, clear silhouettes
- **Colorful:** Teal palette base with accent colors (amber, coral) for warmth
- **Football-themed:** Incorporate balls, pitches, boots, goalposts
- **Characters:** Simple blob-people or stick figures (friendly, inclusive)

**See:** `illustration-spec.md` for detailed illustration descriptions per scenario.

| Screen | Trigger | Message | CTA |
|--------|---------|---------|-----|
| Matches List | No matches recorded | "No matches yet" | "Record your first match" (Admin) |
| Match Stats | No stats submitted | "Waiting for players..." | — |
| GOTM Voting | No goals scored | "Nil-nil thriller!" | — |
| Notifications | No notifications | "All quiet here" | — |
| Leaderboard | No season data | "Fresh start!" | — |
| Pending Approvals | All approved | "All caught up!" | — |

### 8.3 Error States
**Inline Errors (Forms):**
- Border: `rose-700` (2px)
- Helper text: `rose-700`, appears below input
- Icon: Alert triangle inline with text

**Network Errors (Actions):**
- Toast notification (see Section 11)
- Message: "Couldn't save. Tap to retry."
- Include retry action in toast

**Page-Level Errors:**
- Full-screen illustration (confused character)
- Message: "Something went wrong"
- CTA: "Try again" button

---

## 9. Motion & Animation

### 9.1 Core Principles
- **Purposeful:** Every animation communicates state change or provides feedback
- **Quick:** Nothing over 400ms, most interactions 200-300ms
- **Natural:** Use spring/ease-out curves, avoid linear
- **Subtle:** Micro-interactions shouldn't distract from content
- **Performant:** Use CSS transforms and opacity for GPU acceleration

### 9.2 Animation Specifications

| Element | Animation | Duration | Easing |
|---------|-----------|----------|--------|
| Dynamic Notch expand | Scale + height grow | 300ms | `ease-out` (cubic-bezier(0, 0, 0.2, 1)) |
| Wizard page transition | Slide left/right | 250ms | `ease-in-out` |
| Card tap feedback | Scale down to 0.97 | 100ms | `ease-out` |
| Button press | Scale down to 0.95 + darken | 100ms | `ease-out` |
| Toast appear | Slide up + fade in | 200ms | `ease-out` |
| Toast dismiss | Fade out + slide down | 150ms | `ease-in` |
| Counter increment | Number "flip" style | 150ms | `spring` |
| Player card selection | Border glow + scale 1.02 | 200ms | `ease-out` |
| Success checkmark | SVG draw-on | 400ms | `ease-out` |
| Skeleton shimmer | Gradient sweep L→R | 1500ms | `linear` (loop) |
| Card swipe (voting) | Position + rotation | 300ms | `spring` |
| Modal appear | Fade + scale from 0.95 | 200ms | `ease-out` |
| Modal dismiss | Fade + scale to 0.95 | 150ms | `ease-in` |

### 9.3 Performance Guidelines
- Use CSS `transform` and `opacity` properties only (GPU accelerated)
- Avoid animating `width`, `height`, `top`, `left`, `box-shadow`
- Use `will-change` sparingly and remove after animation
- Prefer CSS transitions over JS-based animations
- Test on low-end devices to ensure 60fps

### 9.4 Reduced Motion
- Respect `prefers-reduced-motion` media query
- Fall back to instant state changes (opacity only, no movement)
- Maintain functionality without animation

---

## 10. Accessibility (Minimum Requirements)

### 10.1 Keyboard Navigation
- All interactive elements must be reachable via Tab key
- Logical tab order following visual layout
- Focus visible at all times

### 10.2 Focus States
- **Style:** `ring-2 ring-teal-500 ring-offset-2`
- Applied to: buttons, inputs, cards, links
- High contrast against all backgrounds

### 10.3 Semantic HTML
- Use proper heading hierarchy (h1 → h2 → h3)
- Form inputs have associated `<label>` elements
- Buttons use `<button>`, links use `<a>`
- Lists use `<ul>` / `<ol>` with `<li>`

### 10.4 ARIA Basics
- Images/avatars have `alt` text (e.g., "Ali's profile picture")
- Icon-only buttons have `aria-label`
- Error messages linked via `aria-describedby`
- Loading states announced with `aria-live="polite"`

### 10.5 Deferred (Low Priority)
- Full WCAG AA color contrast audit
- Screen reader optimization
- Skip-to-content links
- Complex widget ARIA patterns

---

## 11. Feedback Patterns

### 11.1 Feedback Types

| Action Category | Feedback Type | Example |
|-----------------|---------------|---------|
| Form submission | Page transition | Stats submit → Summary screen |
| Voting | Inline animation | Card pulses teal + checkmark |
| Approval action | Inline confirmation | Row shows "✓ Approved" flash |
| Quick edit | Toast | "Stats updated" |
| Validation error | Inline error | Red border + helper text |
| Network error | Toast | "Couldn't save. Tap to retry." |
| Match created | Transition + Toast | → Match detail + "Match created!" |
| Profile saved | Inline animation | Button → checkmark morph |

### 11.2 Toast Notifications
**Appearance:**
- Position: Bottom center, 16px above tab bar
- Shape: Rounded pill (`rounded-full`)
- Background: `teal-900`
- Text: White, 14px medium
- Icon: Left side (success = checkmark, error = alert)

**Behavior:**
- Enter: Slide up + fade in (200ms)
- Duration: 3 seconds (auto-dismiss)
- Exit: Fade out + slide down (150ms)
- Tap to dismiss early
- Max 1 toast visible (queue subsequent)

**Variants:**
- **Success:** `teal-900` background, checkmark icon
- **Error:** `rose-700` background, alert icon
- **Info:** `teal-700` background, info icon

### 11.3 Inline Confirmations
**Button Morph:**
- On success, button text fades, checkmark icon draws in
- Button background flashes `teal-400` briefly
- Duration: 400ms total
- Reverts after 1.5 seconds or on next interaction

**Row/Card Flash:**
- Background briefly flashes `teal-100`
- Duration: 300ms
- Used for: approval actions, inline edits

### 11.4 Page Transitions
**Wizard Flow:**
- Direction: Left/Right slide based on navigation
- Duration: 250ms
- Shared elements (e.g., progress bar) remain static

**Detail Navigation:**
- Push transition: New page slides in from right
- Pop transition: Page slides out to right
- Duration: 200ms

---

## 12. Document References

| Document | Purpose |
|----------|---------|
| `SRS.md` | Functional & non-functional requirements |
| `data-model-spec.md` | Database schema & relationships |
| `tech-stack.md` | Technology choices & architecture |
| `illustration-spec.md` | Empty state illustration descriptions |
| `PRD.md` | Product vision & scope |

---

*Document Version: 0.2*
*Last Updated: January 2026*
