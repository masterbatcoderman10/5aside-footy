# 5Aside Footy - Design System Remediation Project Plan

## 1. Executive Summary

This document outlines the task distribution and dependency analysis for rebuilding the 5Aside Footy component design system. The plan is optimized for **parallel execution by multiple agents**, using abstract time units to represent task duration.

### Key Metrics

| Metric | Value |
|--------|-------|
| Total Work Packages | 6 |
| Total Tasks | 72 |
| Parallel Streams | 23 |
| Critical Path Length | 11 units |
| Maximum Parallelism | 6 agents |
| Showcase Tasks | 4 |

### Document References

| Document | Purpose |
|----------|---------|
| `atomic-design-violations-audit.md` | Source of violations to fix |
| `atomic-design-system.md` | Target architecture specification |
| `pitch-view-spec.md` | Complex organism requirements |
| `project-plan-gantt.md` | Visual Gantt chart (companion document) |

---

## 2. Work Package Overview

| WP | Name | Tasks | Dependencies | Streams | Duration |
|----|------|-------|--------------|---------|----------|
| **WP0** | Foundation Setup | 2 | None | 1 | 1 unit |
| **WP1** | Atom Layer | 18 | WP0 | 5 | 2 units |
| **WP2** | Molecule Layer | 22 | WP1 (partial) | 6 | 2 units |
| **WP3** | Organism Layer | 18 | WP2 (partial) | 7 | 3 units |
| **WP4** | Template Layer | 4 | WP3 (partial) | 1 | 1 unit |
| **WP5** | Cleanup & Testing | 8 | WP4 | 2 | 2 units |

**Total Duration (Critical Path)**: 11 units

---

## 3. Dependency Legend

| Symbol | Meaning |
|--------|---------|
| `→` | Sequential dependency (must complete before) |
| `∥` | Can run in parallel |
| `⊕` | Partial dependency (only specific tasks) |
| `★` | Critical path task |
| `◆` | Blocking task (many dependents) |

---

## 4. Work Package Details

### WP0: Foundation Setup

**Duration**: 1 unit  
**Parallelism**: None (blocking)  
**Description**: Install shadcn/ui and verify configuration. This MUST complete before any other work begins.

| Task ID | Task Name | Duration | Dependencies | Critical |
|---------|-----------|----------|--------------|----------|
| T0.1 | Install shadcn/ui components | 1 | None | ★◆ |
| T0.2 | Verify CSS variables & Tailwind config | 0.5 | T0.1 | ★ |

**shadcn Components to Install**:
```bash
npx shadcn@latest add button input textarea label badge card avatar dialog select switch slider progress skeleton calendar sonner scroll-area separator
```

**Acceptance Criteria**:
- [ ] `src/components/ui/` folder exists with all shadcn primitives
- [ ] `components.json` configured correctly
- [ ] CSS variables in `globals.css` match design tokens
- [ ] Tailwind config includes shadcn presets

---

### WP1: Atom Layer

**Duration**: 2 units  
**Parallelism**: 5 streams (can use 5 agents)  
**Description**: Create and refactor atomic components to wrap shadcn primitives.

#### Stream 1A: Core Atoms (Agent 1)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T1A.1 | Wrap Button atom | 0.5 | T0.2 | Wrap `ui/button`, keep `asChild` |
| T1A.2 | Wrap Input atom | 0.5 | T0.2 | Add error state styling |
| T1A.3 | Create Card atom | 0.5 | T0.2 | ★ Extract from 12+ patterns |
| T1A.4 | Wrap Textarea atom | 0.5 | T0.2 | NEW - For goal descriptions |

#### Stream 1B: Visual Atoms (Agent 2)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T1B.1 | Wrap AvatarImage atom | 0.5 | T0.2 | ★ Keep initials fallback logic |
| T1B.2 | Wrap Badge atom | 0.5 | T0.2 | Add size prop (sm/md/lg) |
| T1B.3 | Verify Icon atom | 0.25 | T0.2 | Already correct, just verify |
| T1B.4 | Wrap Skeleton atom | 0.5 | T0.2 | Ensure shimmer animation |

#### Stream 1C: Form Atoms (Agent 3)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T1C.1 | Create Select atom | 0.75 | T0.2 | NEW - Native wrapper |
| T1C.2 | Create Switch atom | 0.5 | T0.2 | NEW - Settings toggles |
| T1C.3 | Refactor Slider atom | 0.5 | T0.2 | Use Typography for labels |
| T1C.4 | Create ProgressBar atom | 0.5 | T0.2 | NEW - Wizard steps |

#### Stream 1D: Typography & Primitives (Agent 4)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T1D.1 | Add Typography variants | 0.75 | T0.2 | ★ Add h3, h4, label |
| T1D.2 | Verify Pill atom | 0.25 | T0.2 | Should be unchanged |
| T1D.3 | Verify Spinner atom | 0.25 | T0.2 | Should be unchanged |
| T1D.4 | Wrap Separator atom | 0.25 | T0.2 | Simple wrapper |

#### Stream 1E: Utilities (Agent 5) - Independent

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T1E.1 | Extract `getInitials()` to utils | 0.25 | None | Currently in 3 files |
| T1E.2 | Extract file validation utils | 0.25 | None | MAX_FILE_SIZE, ALLOWED_TYPES |
| T1E.3 | Extract navigation constants | 0.25 | None | navItems array |
| T1E.4 | Create `pitch-utils.ts` | 0.5 | None | Position parsing, zone coords |

#### Showcase Task (End of WP1)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T1.SC | Create Atoms Showcase | 1 | T1A.1-4, T1B.1-4, T1C.1-4, T1D.1-4 | Dev-only /showcase/atoms page |

**Showcase Includes:**
- Showcase layout with dev-only redirect
- Showcase index page (simple links)
- `/showcase/atoms` with all 17 atoms (alphabetical)
- Dummy data utilities (`src/lib/showcase-data/`)

**WP1 Output Checklist**:
- [ ] All atoms in `src/components/atoms/`
- [ ] All atoms wrap shadcn primitives where applicable
- [ ] Consistent size props (sm/md/lg)
- [ ] No hardcoded colors
- [ ] Utility functions in `src/lib/`
- [ ] Atoms showcase page functional

---

### WP2: Molecule Layer

**Duration**: 2 units  
**Parallelism**: 6 streams (can use 6 agents)  
**Description**: Create molecules that compose atoms. Some can start before all atoms complete.

#### Stream 2A: Navigation Molecules (Agent 1)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T2A.1 | Create NavItem molecule | 0.75 | T1B.3, T1D.1 | Icon + Typography |

#### Stream 2B: Form Molecules (Agent 2)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T2B.1 | Promote Counter to molecule | 0.5 | T1A.1, T1B.3 | Button + Icon + Typography |
| T2B.2 | Refactor TimeSelector | 0.5 | T1C.1, T1D.1 | Use Select atom |
| T2B.3 | Verify FormField | 0.25 | T1A.2, T1D.1 | Should be correct |

#### Stream 2C: Display Molecules (Agent 3)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T2C.1 | Create SelectorCell | 1.0 | T1B.1, T1B.2, T1D.1 | ★ PitchView dependency |
| T2C.2 | Refactor PlayerStatRow | 0.75 | T1B.1, T1B.2, T1B.3 | Extended for approvals |
| T2C.3 | Refactor PositionPill | 0.5 | T1B.2 | Compose from Badge |
| T2C.4 | Delete VenuePill | 0.25 | T1D.2 | Replace with Pill atom |

#### Stream 2D: Feedback Molecules (Agent 4)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T2D.1 | Migrate Toast to molecules/ | 0.5 | T1B.3, T1D.1 | From feedback/ |
| T2D.2 | Migrate ErrorMessage | 0.5 | T1B.3, T1D.1 | From feedback/ |
| T2D.3 | Migrate InlineConfirmation | 0.5 | T1B.3, T1D.1 | From feedback/ |

#### Stream 2E: User Molecules (Agent 5)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T2E.1 | Create AvatarPicker | 0.75 | T1B.1, T1A.1, T1B.3 | ★ Dedupe from 2 files |
| T2E.2 | Create SettingsRow | 0.5 | T1D.1 | NEW |
| T2E.3 | Create SectionHeader | 0.5 | T1D.1, T1A.1 | NEW |
| T2E.4 | Verify UserBadge | 0.25 | T1B.1, T1D.1 | Should be correct |

#### Stream 2F: Rating Molecules (Agent 6)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T2F.1 | Create IconRating molecule | 0.75 | T1B.3 | 5-icon tap selector |
| T2F.2 | Verify RatingGauge | 0.25 | T1C.4, T1D.1 | May need ProgressBar |
| T2F.3 | Verify ScoreInput | 0.25 | T2B.1 | Depends on Counter |
| T2F.4 | Verify StatDisplay | 0.25 | T1D.1, T1B.3 | Should be correct |

#### Showcase Task (End of WP2)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T2.SC | Create Molecules Showcase | 1 | All T2*.* tasks | Dev-only /showcase/molecules page |

**Showcase Includes:**
- `/showcase/molecules` with all 21 molecules (alphabetical)
- Extended dummy data for molecule requirements
- Interactive states shown (e.g., Counter with working +/- buttons)
- Validation states (FormField with error)

**WP2 Output Checklist**:
- [ ] All molecules in `src/components/molecules/`
- [ ] No molecule imports another molecule (only atoms)
- [ ] No raw Lucide imports (use Icon atom)
- [ ] No raw HTML buttons (use Button atom)
- [ ] VenuePill deleted
- [ ] Molecules showcase page functional

---

### WP3: Organism Layer

**Duration**: 3 units  
**Parallelism**: 7 streams (can use 7 agents)  
**Description**: Build complex organisms. Some depend on specific molecules only.

#### Stream 3A: Navigation Organisms (Agent 1)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T3A.1 | Refactor Sidebar | 1.0 | T2A.1 | Use NavItem molecule |
| T3A.2 | Refactor BottomTabBar | 1.0 | T2A.1 | Use NavItem molecule |

#### Stream 3B: Notch Organisms (Agent 2)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T3B.1 | Refactor DynamicNotch | 0.75 | T1A.1, T1B.3, T1D.1 | Use design tokens |
| T3B.2 | Fix NotchContent | 0.5 | T1D.1 | Fix h3 variant usage |

#### Stream 3C: Feedback Organisms (Agent 3)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T3C.1 | Migrate ToastProvider | 0.5 | T2D.1 | From feedback/ |

#### Stream 3D: Onboarding Organisms (Agent 4)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T3D.1 | Migrate ClaimProfileScreen | 0.75 | T1A.3, T1B.1, T1D.1, T1A.1 | From onboarding/ |
| T3D.2 | Migrate PlayerAttributesScreen | 0.5 | T1A.2, T1D.2, T1D.1 | From onboarding/ |
| T3D.3 | Migrate ProfilePictureScreen | 0.75 | T2E.1, T1A.1, T1D.1 | ★ Depends on AvatarPicker |
| T3D.4 | Migrate OnboardingComplete | 0.5 | T1B.3, T1D.1, T1A.1 | From onboarding/ |

#### Stream 3E: Profile Organisms (Agent 5)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T3E.1 | Migrate EditProfileModal | 1.0 | T2E.1, T1A.2, T1C.1, T1A.1 | ★ From profile/ |

#### Stream 3F: Match Display Organisms (Agent 6)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T3F.1 | Build CalendarWidget | 1.0 | T0.2 | Themed shadcn calendar |
| T3F.2 | Build MatchCard | 0.75 | T1A.3, T1D.1, T1B.2, T1B.3 | NEW |
| T3F.3 | Build MatchStatsSummary | 1.0 | T2C.2, T1A.3, T1A.1 | NEW - Admin approval |

#### Stream 3G: Voting Organisms (Agent 7) - Critical Path

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T3G.1 | Build PitchView | 1.5 | T2C.1, T1E.4 | ★★ Complex, see pitch-view-spec.md |
| T3G.2 | Build GoalCardStack | 1.0 | T1A.3, T1B.1, T1D.1 | Needs react-tinder-card |
| T3G.3 | Build RatingCardStack | 1.0 | T1A.3, T1B.1, T2F.1 | Player rating cards |

#### Showcase Task (End of WP3)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T3.SC | Create Organisms Showcase | 1.5 | All T3*.* tasks | Dev-only /showcase/organisms page |

**Showcase Includes:**
- `/showcase/organisms` with all 17 organisms (alphabetical)
- PitchView: Default, Focus Mode, Overflow states
- GoalCardStack: 3-4 pre-populated goal cards
- RatingCardStack: Working sliders
- DynamicNotch: Collapsed + Expanded
- BottomTabBar: Each tab active state
- Sidebar: With active item highlighted

**WP3 Output Checklist**:
- [ ] All organisms in `src/components/organisms/`
- [ ] No organism imports another organism
- [ ] All onboarding screens migrated from `onboarding/`
- [ ] EditProfileModal migrated from `profile/`
- [ ] ToastProvider migrated from `feedback/`
- [ ] PitchView includes HeatmapZone and PitchBackground
- [ ] GoalCardStack has swipe functionality
- [ ] Organisms showcase page functional

---

### WP4: Template Layer

**Duration**: 1 unit  
**Parallelism**: 1 stream (sequential due to dependencies)  
**Description**: Update page-level templates.

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T4.1 | Promote ActionWidget to template | 0.5 | T3B.1, T3B.2 | Uses DynamicNotch + NotchContent |
| T4.2 | Update ModalLayout | 0.5 | T0.2 | Integrate shadcn Dialog |
| T4.3 | Verify other templates | 0.25 | T1C.4 | WizardLayout may need ProgressBar |

#### Showcase Task (End of WP4)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T4.SC | Create Templates Showcase | 0.5 | T4.1-3 | Dev-only /showcase/templates page |

**Showcase Includes:**
- `/showcase/templates` with all 6 templates (alphabetical)
- Placeholder mock content in each template
- DashboardLayout, WizardLayout, AuthLayout, ModalLayout, ActionWidgetTemplate, ResponsiveOnly

**WP4 Output Checklist**:
- [ ] ActionWidgetTemplate in `src/components/templates/`
- [ ] ModalLayout uses shadcn Dialog primitives
- [ ] WizardLayout uses ProgressBar atom
- [ ] Templates showcase page functional

---

### WP5: Cleanup & Testing

**Duration**: 2 units  
**Parallelism**: 2 streams  
**Description**: Final cleanup, token replacement, and UI testing.

#### Stream 5A: Cleanup (Agent 1)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T5A.1 | Delete `feedback/` folder | 0.25 | T3C.1 | After all migrations |
| T5A.2 | Delete `onboarding/` folder | 0.25 | T3D.1-4 | After all migrations |
| T5A.3 | Delete `profile/` folder | 0.25 | T3E.1 | After all migrations |
| T5A.4 | Replace hardcoded teal colors | 1.0 | WP1-4 | ★ All components |
| T5A.5 | Setup ESLint rules | 0.5 | WP1-4 | Enforce import hierarchy |

#### Stream 5B: Testing (Agent 2)

| Task ID | Task Name | Duration | Dependencies | Notes |
|---------|-----------|----------|--------------|-------|
| T5B.1 | UI test PitchView states | 1.0 | T3G.1 | Default, Focus, Overflow |
| T5B.2 | UI test GoalCardStack swipe | 0.75 | T3G.2 | Left/right swipe actions |
| T5B.3 | UI test RatingCardStack | 0.5 | T3G.3 | Slider interactions |

**WP5 Output Checklist**:
- [ ] No feature folders remain
- [ ] Zero hardcoded teal colors (use tokens)
- [ ] ESLint rules configured
- [ ] PitchView UI tests passing
- [ ] Voting UI tests passing

---

## 5. Critical Path Analysis

The **critical path** determines the minimum total duration. It flows through the most complex component: **PitchView**.

```
T0.1 → T0.2 → T1B.1 → T2C.1 → T3G.1 → T5B.1
  ↓      ↓      ↓        ↓        ↓       ↓
  1    0.5    0.5       1       1.5      1
```

**Critical Path Duration**: 1 + 0.5 + 0.5 + 1 + 1.5 + 1 = **5.5 units** (minimum with infinite parallelism)

**Realistic Duration with 6 agents**: ~11 units (accounting for dependencies and context switching)

---

## 6. Agent Assignment Matrix

Optimal assignment assuming 6 available agents:

| Time Unit | Agent 1 | Agent 2 | Agent 3 | Agent 4 | Agent 5 | Agent 6 |
|-----------|---------|---------|---------|---------|---------|---------|
| **0-1** | T0.1, T0.2 | — | — | — | — | — |
| **1-2** | T1A.1-4 | T1B.1-4 | T1C.1-4 | T1D.1-4 | T1E.1-4 | — |
| **2-3** | T1A (cont) | T1B (cont) | T1C (cont) | T1D (cont) | T1.SC | — |
| **3-4** | T2A.1 | T2B.1-3 | T2C.1-4 | T2D.1-3 | T2E.1-4 | T2F.1-4 |
| **4-5** | T2A (cont) | T2B (cont) | T2C (cont) | T2D (cont) | T2E (cont) | T2F (cont) |
| **5-6** | T3A.1-2 | T3B.1-2 | T3C.1, T2.SC | T3D.1-4 | T3E.1 | T3F.1-3 |
| **6-7** | T3A (cont) | — | — | T3D (cont) | — | T3F (cont) |
| **7-8** | — | — | — | — | — | T3G.1-3 |
| **8-9** | T4.1-3 | T3.SC | — | — | — | T3G (cont) |
| **9-10** | T5A.1-5, T4.SC | T5B.1-3 | — | — | — | — |
| **10-11** | T5A (cont) | T5B (cont) | — | — | — | — |

---

## 7. Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| shadcn version mismatch | Low | High | Pin version in package.json |
| PitchView complexity underestimated | Medium | High | Allocate buffer time, detailed spec exists |
| react-tinder-card integration issues | Medium | Medium | Have fallback simple swipe implementation |
| Design token inconsistencies | Medium | Medium | Lint rules + visual review |
| Agent merge conflicts | High | Low | Small, focused tasks with clear boundaries |

---

## 8. Definition of Done

A task is considered complete when:

1. **Code**: Implementation matches specification
2. **Imports**: Follows atomic design import rules
3. **Tokens**: Uses design tokens (no hardcoded colors)
4. **Props**: Follows size/variant conventions
5. **Location**: File is in correct folder
6. **Exports**: Properly exported from barrel file (if applicable)

---

## 9. Post-Project Verification

After all tasks complete, verify:

```bash
# No feature folders
ls src/components/  # Should only show: ui/, atoms/, molecules/, organisms/, templates/

# No hardcoded teal
grep -r "teal-" src/components/ --include="*.tsx"  # Should return 0 results

# No raw Lucide in non-atoms
grep -r "from \"lucide-react\"" src/components/molecules/ src/components/organisms/  # Should return 0 results

# shadcn installed
ls src/components/ui/  # Should have 15+ files

# Showcase accessible in dev
curl http://localhost:3000/showcase  # Should return 200 in dev, redirect in prod
```

---

## 10. Component Showcase System

### 10.1 Purpose

A development-only visual showcase for all components, enabling:
- Visual verification of component rendering
- State/variant demonstration
- Manual testing with dummy data
- Design review without navigating the full app

### 10.2 Route Structure

| Route | Content |
|-------|---------|
| `/showcase` | Simple index with links to sections |
| `/showcase/atoms` | All 17 atoms (alphabetical) |
| `/showcase/molecules` | All 21 molecules (alphabetical) |
| `/showcase/organisms` | All 17 organisms (alphabetical) |
| `/showcase/templates` | All 6 templates with placeholder content |

### 10.3 Technical Implementation

**Dev-Only Access**: Showcase routes redirect to `/` in production builds.

```tsx
// src/app/showcase/layout.tsx
import { redirect } from 'next/navigation'

export default function ShowcaseLayout({ children }) {
  if (process.env.NODE_ENV === 'production') {
    redirect('/')
  }
  
  return (
    <div className="min-h-screen bg-background p-8">
      <nav className="mb-8">
        <a href="/showcase">Index</a> |
        <a href="/showcase/atoms">Atoms</a> |
        <a href="/showcase/molecules">Molecules</a> |
        <a href="/showcase/organisms">Organisms</a> |
        <a href="/showcase/templates">Templates</a>
      </nav>
      <main>{children}</main>
    </div>
  )
}
```

**Dummy Data Location**: `src/lib/showcase-data/`

```
src/lib/showcase-data/
├── players.ts      → Mock player objects
├── matches.ts      → Mock match data
├── stats.ts        → Mock stats/ratings
└── index.ts        → Barrel export
```

### 10.4 Showcase Page Specifications

**Atoms Showcase (`/showcase/atoms`) - Alphabetical:**
| Component | States to Display |
|-----------|-------------------|
| AvatarImage | sm, md, lg + with/without image |
| Badge | all variants × sizes |
| Button | all variants × sizes × disabled |
| Card | basic + with content |
| Icon | xs, sm, md, lg, xl × sample icons |
| Input | default, error, disabled |
| Pill | selected, unselected |
| ProgressBar | 0%, 50%, 100% |
| Select | with options, disabled |
| Separator | horizontal, vertical |
| Skeleton | various dimensions |
| Slider | with label, without |
| Spinner | all sizes |
| Switch | on, off, disabled |
| Textarea | default, error |
| Typography | all variants |

**Molecules Showcase (`/showcase/molecules`) - Alphabetical:**
- Each molecule with realistic dummy data
- Interactive states shown (e.g., Counter with working +/- buttons)
- Validation states (FormField with error)

**Organisms Showcase (`/showcase/organisms`) - Key States:**
| Organism | States to Display |
|----------|-------------------|
| PitchView | Default (7 players), Focus Mode (1 selected), Overflow (6 in Center Mid) |
| GoalCardStack | Stack of 4 cards with swipe hint |
| RatingCardStack | Current player card with working sliders |
| DynamicNotch | Collapsed pill, Expanded card |
| BottomTabBar | Each tab active state |
| Sidebar | With active item highlighted |

**Templates Showcase (`/showcase/templates`):**
- Each template with placeholder mock content
- Shows layout structure clearly

### 10.5 Showcase Task Summary

| Task ID | Task Name | Duration | Dependencies | WP |
|---------|-----------|----------|--------------|-----|
| T1.SC | Create Atoms Showcase | 1 | All WP1 atoms | WP1 |
| T2.SC | Create Molecules Showcase | 1 | All WP2 molecules | WP2 |
| T3.SC | Create Organisms Showcase | 1.5 | All WP3 organisms | WP3 |
| T4.SC | Create Templates Showcase | 0.5 | All WP4 templates | WP4 |

**Note**: Showcase tasks run parallel to next phase startup, not extending critical path.

---

*Document Version: 1.1*  
*Last Updated: January 2026*
