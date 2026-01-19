# 5Aside Footy - Illustration Specification

## 1. Overview

This document defines the visual style and detailed descriptions for all illustrations used in the 5Aside Footy application. Illustrations are primarily used for empty states, onboarding, and celebratory moments.

---

## 2. Style Guide

### 2.1 Visual Characteristics

| Attribute | Specification |
|-----------|---------------|
| **Fidelity** | Low-fidelity, geometric, simplified |
| **Contrast** | High contrast with bold outlines (2-3px stroke) |
| **Color Palette** | Teal-based with warm accents (amber, coral) |
| **Characters** | Blob-people or simple stick figures |
| **Props** | Football-themed (balls, pitches, boots, goalposts) |
| **Mood** | Friendly, playful, encouraging |
| **Size** | 200x200px base, scalable SVG |

### 2.2 Color Usage

| Element | Color | Hex |
|---------|-------|-----|
| Primary shapes | Teal-400 | `#2DD4BF` |
| Secondary shapes | Teal-200 | `#99F6E4` |
| Outlines | Teal-900 | `#134E4A` |
| Warm accents | Amber-400 | `#FBBF24` |
| Highlight accents | Coral-400 | `#FB7185` |
| Background elements | Teal-50 | `#CCFBF1` |

### 2.3 Character Design

**Blob-People Style:**
- Rounded, pill-shaped bodies
- No facial features except simple dot eyes
- Limbs as simple rounded rectangles
- Proportions: Head is 1/3 of body height
- Express emotion through posture and gestures

**Props & Objects:**
- Football: Classic hexagon pattern, simplified to 3-4 panels
- Pitch: Rectangle with center circle and goal boxes
- Boots: Side profile, simplified cleats
- Goalpost: H-shape with net indicated by diagonal lines

---

## 3. Empty State Illustrations

### 3.1 Matches List - No Matches Yet

**Scenario:** User opens the app for the first time, no matches have been recorded.

**Illustration Description:**
- **Composition:** Center-focused, square aspect ratio
- **Main Element:** A football pitch viewed from above (bird's eye), slightly tilted (isometric feel)
- **Character:** Single blob-person standing at center circle, looking around (head turned slightly)
- **Props:** 
  - Pitch lines in `teal-200` with `teal-400` fill
  - A football at the character's feet
  - Dotted arc lines suggesting "where to go?" motion
- **Accents:** Small amber sparkles near the character (3-4 small stars) suggesting anticipation
- **Mood:** Eager, ready to start, slightly curious

**Accompanying Text:**
- Title: "No matches yet"
- Subtitle: "Your football journey starts here"
- CTA (Admin only): "Record your first match"

---

### 3.2 Match Stats - Waiting for Players

**Scenario:** Match is recorded but no players have submitted their stats yet.

**Illustration Description:**
- **Composition:** Horizontal layout, wide aspect ratio
- **Main Element:** Three blob-people standing in a row, all looking at their phones (rectangles in hands)
- **Character Details:**
  - Left character: Typing gesture (one arm raised)
  - Center character: Scrolling gesture
  - Right character: Phone lowered, looking up expectantly
- **Props:**
  - Small thought bubbles above each with "..." or "⚽" or "🎯"
  - Subtle connection lines between characters (dotted, `teal-100`)
- **Background:** Faint pitch pattern at bottom
- **Mood:** Anticipation, collaborative waiting

**Accompanying Text:**
- Title: "Waiting for players..."
- Subtitle: "Stats will appear as teammates submit"

---

### 3.3 GOTM Voting - No Goals Scored

**Scenario:** User goes to vote for Goal of the Match, but no goals were scored in the match.

**Illustration Description:**
- **Composition:** Square, centered
- **Main Element:** Empty goalpost viewed from front, slightly stylized
- **Character:** Goalkeeper blob-person standing proudly with hands on hips (superhero pose)
- **Props:**
  - Goal net with exaggerated "pristine" appearance (sparkle effects)
  - A football bouncing away sadly (motion lines showing it missed)
  - "0-0" scoreboard floating above
- **Accents:** Small amber trophy icon near goalkeeper (suggesting defensive victory)
- **Mood:** Humorous, light-hearted about the nil-nil result

**Accompanying Text:**
- Title: "Nil-nil thriller!"
- Subtitle: "No goals to vote on this time"

---

### 3.4 Player Ratings - No Ratings Received

**Scenario:** Player views their ratings but hasn't received any yet for a match.

**Illustration Description:**
- **Composition:** Square
- **Main Element:** Empty podium/pedestal (3 tiers)
- **Character:** Single blob-person climbing the steps toward the top
- **Props:**
  - Star outlines (unfilled) floating above the podium
  - Upward arrow trail behind the character
- **Accents:** Amber glow at the top tier (goal to reach)
- **Mood:** Aspirational, encouraging

**Accompanying Text:**
- Title: "No ratings yet"
- Subtitle: "Play a match to get rated by teammates"

---

### 3.5 Notifications - All Clear

**Scenario:** User checks notifications, but there are none.

**Illustration Description:**
- **Composition:** Square, minimal
- **Main Element:** A notification bell icon, large and centered
- **Character:** Small blob-person relaxing next to the bell (sitting, leaning back)
- **Props:**
  - "Zzz" sleep symbols near the bell
  - Small football being used as a pillow
- **Accents:** Soft teal-100 glow around the scene
- **Mood:** Peaceful, calm, content

**Accompanying Text:**
- Title: "All quiet here"
- Subtitle: "We'll let you know when something happens"

---

### 3.6 Leaderboard - Fresh Season

**Scenario:** New season started, leaderboard has no data yet.

**Illustration Description:**
- **Composition:** Vertical, portrait orientation
- **Main Element:** Trophy outline (unfilled, dotted lines)
- **Character:** Two blob-people at the base, high-fiving
- **Props:**
  - "Season X" banner ribbon wrapped around trophy base
  - Small footballs scattered at bottom
  - Upward arrows suggesting growth potential
- **Accents:** Amber and coral confetti pieces floating
- **Mood:** Exciting, fresh start energy

**Accompanying Text:**
- Title: "Fresh start!"
- Subtitle: "Be the first to top the board"

---

### 3.7 Pending Approvals - All Caught Up (Admin)

**Scenario:** Admin views pending approvals, but all stats have been verified.

**Illustration Description:**
- **Composition:** Square
- **Main Element:** Large checkmark made of interconnected blob-people (forming the shape together)
- **Character Details:**
  - 3-4 blob-people arranged to create ✓ shape
  - Each character in slightly different pose (standing, waving, thumbs up)
- **Props:**
  - Small clipboard with checkmarks floating nearby
  - Confetti pieces (teal, amber)
- **Background:** Subtle celebration rays emanating from center
- **Mood:** Accomplished, celebratory, team effort

**Accompanying Text:**
- Title: "All caught up!"
- Subtitle: "No stats waiting for approval"

---

### 3.8 Player Progress - New Player

**Scenario:** New player views their progress page with no match history.

**Illustration Description:**
- **Composition:** Wide, horizontal
- **Main Element:** An empty chart/graph frame with dotted placeholder line
- **Character:** Blob-person in running pose, about to "run onto" the chart
- **Props:**
  - Starting line/flag at left edge
  - Small footballs as "data points" to be collected
  - Upward trajectory arrow (dotted, suggesting future growth)
- **Accents:** Amber starting star, coral finish flag in distance
- **Mood:** Beginning of journey, potential, excitement

**Accompanying Text:**
- Title: "Your story begins"
- Subtitle: "Play matches to track your progress"

---

### 3.9 Search Results - No Matches Found

**Scenario:** User searches for something with no results.

**Illustration Description:**
- **Composition:** Square
- **Main Element:** Magnifying glass, large
- **Character:** Blob-person peering through the magnifying glass, looking confused
- **Props:**
  - Inside magnifying glass: empty pitch with "?" in center
  - Small footballs scattered outside the glass (suggesting they're elsewhere)
- **Accents:** Question marks floating (teal-400)
- **Mood:** Curious, helpful (not frustrated)

**Accompanying Text:**
- Title: "No results found"
- Subtitle: "Try different search terms"

---

### 3.10 Error State - Something Went Wrong

**Scenario:** Page-level error, something broke.

**Illustration Description:**
- **Composition:** Square
- **Main Element:** Football that's deflated or slightly misshapen
- **Character:** Blob-person scratching head, looking at the ball puzzled
- **Props:**
  - Small wrench and screwdriver nearby (suggesting fix is coming)
  - Exclamation mark in thought bubble
  - Bandage/plaster on the football
- **Accents:** Coral warning triangle (small, subtle)
- **Mood:** Apologetic, fixable, not catastrophic

**Accompanying Text:**
- Title: "Something went wrong"
- Subtitle: "Don't worry, we're on it"
- CTA: "Try again"

---

## 4. Celebratory Illustrations

### 4.1 Onboarding Complete

**Scenario:** Player finishes onboarding and joins the team.

**Illustration Description:**
- **Composition:** Wide, landscape
- **Main Element:** Group of blob-people in huddle formation (arms around each other)
- **Character Details:**
  - 5-6 blob-people, one in center being welcomed (slightly elevated)
  - All wearing tiny jersey details
- **Props:**
  - Confetti explosion from center
  - "Welcome!" banner above
  - Footballs bouncing around
- **Accents:** Full color palette - teal, amber, coral all present
- **Mood:** Welcoming, inclusive, team spirit

**Animation Note:** Confetti should animate in on page load.

---

### 4.2 Season End - Awards Reveal

**Scenario:** Season summary screen showing awards.

**Illustration Description:**
- **Composition:** Vertical, trophy focus
- **Main Element:** Golden trophy (amber fill) on pedestal
- **Character:** Blob-person on top tier, arms raised in victory
- **Props:**
  - Smaller silver and bronze elements to sides
  - Laurel wreath around trophy
  - Streaming ribbons
- **Background:** Spotlight effect from above
- **Mood:** Achievement, celebration, prestige

---

### 4.3 MOTM Winner Announcement

**Scenario:** Revealing who won Man of the Match.

**Illustration Description:**
- **Composition:** Square, portrait style
- **Main Element:** Spotlight cone from above
- **Character:** Single blob-person in center spotlight, waving
- **Props:**
  - "⭐ MOTM" badge floating above
  - Smaller blob-people clapping around the edges
  - Star particles in spotlight beam
- **Mood:** Proud moment, recognition

---

## 5. Implementation Notes

### 5.1 File Format
- Primary: SVG (scalable, small file size)
- Fallback: PNG @2x for older browsers
- Animation: CSS animations or Lottie for complex sequences

### 5.2 Accessibility
- All illustrations must have descriptive `aria-label`
- Decorative illustrations use `aria-hidden="true"`
- Ensure sufficient contrast for key elements

### 5.3 Responsive Behavior
- Scale proportionally within container
- Max width: 280px on mobile, 320px on desktop
- Maintain aspect ratio, never stretch

### 5.4 Loading Behavior
- Illustrations should lazy-load
- Show teal-50 placeholder while loading
- Fade in on load (200ms)

---

## 6. Asset Naming Convention

```
illustration-{context}-{state}.svg

Examples:
- illustration-matches-empty.svg
- illustration-notifications-clear.svg
- illustration-error-general.svg
- illustration-onboarding-complete.svg
```

---

*Document Version: 0.1*
*Last Updated: January 2026*
