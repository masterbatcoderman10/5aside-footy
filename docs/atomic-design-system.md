# 5Aside Footy - Atomic Design System

## 1. Philosophy & Architecture

### 1.1 Core Principles

This design system follows **Atomic Design** methodology with a **shadcn/ui foundation**:

1. **shadcn/ui as Foundation**: All primitive components come from shadcn/ui (`src/components/ui/`)
2. **Atoms Wrap Primitives**: Atomic components wrap shadcn primitives, adding app-specific defaults
3. **Strict Composition**: Each layer only imports from layers below it
4. **Design Tokens Only**: No hardcoded colors—all styling uses semantic tokens
5. **Single Source of Truth**: One component, one responsibility, one location

### 1.2 Directory Structure

```
src/components/
├── ui/                    # shadcn/ui primitives (READ-ONLY, managed by CLI)
│   ├── button.tsx
│   ├── input.tsx
│   ├── card.tsx
│   └── ...
├── atoms/                 # Basic building blocks (wrap ui/)
│   ├── button.tsx        # Wraps ui/button
│   ├── typography.tsx    # Custom (no shadcn equivalent)
│   └── ...
├── molecules/             # Compositions of atoms
│   ├── form-field.tsx
│   ├── selector-cell.tsx
│   └── ...
├── organisms/             # Complex UI sections
│   ├── pitch-view.tsx
│   ├── dynamic-notch.tsx
│   └── ...
└── templates/             # Page-level layouts
    ├── dashboard-layout.tsx
    ├── wizard-layout.tsx
    └── ...
```

### 1.3 Import Rules

| Layer | Can Import From | Cannot Import From |
|-------|-----------------|-------------------|
| **ui/** | External packages only | atoms, molecules, organisms, templates |
| **atoms/** | ui/, lib/utils | molecules, organisms, templates |
| **molecules/** | atoms/, ui/, lib/utils | organisms, templates |
| **organisms/** | molecules/, atoms/, ui/ | other organisms, templates |
| **templates/** | organisms/, molecules/, atoms/ | other templates |

**Critical Rule**: Organisms CANNOT import other organisms. If needed, promote to template.

---

## 2. Design Token System

### 2.1 Color Token Mapping

The Monotone Teal palette maps to semantic CSS variables:

| Teal Value | CSS Variable | Tailwind Class | Usage |
|------------|--------------|----------------|-------|
| `teal-25` (#F0FDFA) | `--background` | `bg-background` | Page canvas |
| `teal-50` (#CCFBF1) | `--card`, `--secondary` | `bg-card`, `bg-secondary` | Cards, surfaces |
| `teal-100` (#99F6E4) | `--border`, `--muted` | `border-border`, `bg-muted` | Borders, dividers |
| `teal-400` (#2DD4BF) | `--accent` | `bg-accent` | Secondary highlights |
| `teal-500` (#14B8A6) | `--primary` | `bg-primary`, `text-primary` | Brand color, CTAs |
| `teal-700` (#0F766E) | `--muted-foreground` | `text-muted-foreground` | Secondary text |
| `teal-900` (#134E4A) | `--foreground` | `text-foreground` | Primary text |

### 2.2 Functional Colors

| Purpose | CSS Variable | Value |
|---------|--------------|-------|
| Success | `--primary` | teal-500 (brand doubles as success) |
| Error | `--destructive` | #BE123C (rose-700) |
| Warning | `--warning` | #D97706 (amber-600) |

### 2.3 Usage Rules

```tsx
// ✅ CORRECT - Use design tokens
<div className="bg-background text-foreground border-border">
<Button className="bg-primary text-primary-foreground">

// ❌ WRONG - Hardcoded colors
<div className="bg-teal-25 text-teal-900 border-teal-100">
<Button className="bg-teal-500 text-white">
```

---

## 3. Size System

### 3.1 Standard Sizes

All atoms use a consistent size system:

| Size | Token | Typical Height | Usage |
|------|-------|----------------|-------|
| `sm` | Small | 32px | Compact contexts, mobile |
| `md` | Medium | 40px | Default, most uses |
| `lg` | Large | 48px | Emphasis, touch targets |

### 3.2 Extended Sizes (Icon/Spinner Only)

| Size | Dimensions | Usage |
|------|------------|-------|
| `xs` | 12px | Inline indicators |
| `xl` | 32px | Hero icons |

---

## 4. Component Catalog

### 4.1 Atoms (17 Components)

Basic building blocks. Cannot be decomposed further.

#### shadcn-Wrapped Atoms

| Atom | Wraps | Props | Notes |
|------|-------|-------|-------|
| **AvatarImage** | `ui/avatar` | `src`, `name`, `size` | Fallback shows initials |
| **Badge** | `ui/badge` | `variant`, `size`, `children` | Add size prop |
| **Button** | `ui/button` | `variant`, `size`, `children` | Keep icon size, add app defaults |
| **Card** | `ui/card` | `children`, `className` | **NEW** - Extract from repeated patterns |
| **Input** | `ui/input` | Standard input props | Add error state styling |
| **Skeleton** | `ui/skeleton` | `width`, `height`, `className` | Shimmer animation |
| **Slider** | `ui/slider` | `value`, `onChange`, `min`, `max` | Use Typography for labels |
| **ProgressBar** | `ui/progress` | `value`, `max` | **NEW** - For wizard steps |
| **Select** | `ui/select` | `options`, `value`, `onChange` | **NEW** - Native wrapper |
| **Separator** | `ui/separator` | `orientation` | Horizontal/vertical lines |
| **Switch** | `ui/switch` | `checked`, `onCheckedChange` | **NEW** - Settings toggles |
| **Textarea** | `ui/textarea` | Standard textarea props | **NEW** - Goal descriptions |

#### Custom Atoms (No shadcn Equivalent)

| Atom | Props | Description |
|------|-------|-------------|
| **Icon** | `icon`, `size`, `className` | Wraps Lucide icons. **Only** Icon atom imports from lucide-react |
| **Pill** | `label`, `selected`, `onSelect` | Toggleable chip/tag |
| **Spinner** | `size`, `className` | Loading indicator |
| **Typography** | `variant`, `as`, `children` | All text rendering |

#### Typography Variants

| Variant | Element | Size | Weight | Usage |
|---------|---------|------|--------|-------|
| `display` | h1 | 36px | Bold | Hero headings |
| `h1` | h1 | 28px | Bold | Page titles |
| `h2` | h2 | 22px | Semibold | Section titles |
| `h3` | h3 | 18px | Semibold | **NEW** - Subsections |
| `h4` | h4 | 16px | Semibold | **NEW** - Card titles |
| `body` | p | 16px | Regular | Body text |
| `caption` | span | 14px | Medium | Metadata |
| `micro` | span | 12px | Medium | Fine print |
| `label` | label | 14px | Medium | **NEW** - Form labels |

---

### 4.2 Molecules (17 Components)

Groups of atoms functioning as a unit.

| Molecule | Composes | Props | Status |
|----------|----------|-------|--------|
| **AvatarPicker** | AvatarImage, Button, Icon | `src`, `name`, `onSelect`, `size` | **NEW** - Dedupe from onboarding/profile |
| **Counter** | Button, Icon, Typography | `value`, `onChange`, `min`, `max` | **PROMOTED** from atoms |
| **ErrorMessage** | Icon, Typography | `message`, `className` | Migrate from feedback/ |
| **FormField** | Input, Typography | `label`, `error`, `children` | Keep as-is |
| **IconRating** | Icon | `value`, `onChange`, `icon`, `label` | **NEW** - 5-icon tap selector |
| **InlineConfirmation** | Icon, Typography | `message`, `variant` | Migrate from feedback/ |
| **NavItem** | Icon, Typography | `icon`, `label`, `href`, `isActive` | **NEW** - For nav components |
| **NotificationBadge** | Badge | `count`, `variant` | Keep as-is |
| **PlayerStatRow** | AvatarImage, Typography, Badge, Icon | See PitchView spec | Extended for approval states |
| **PositionPill** | Badge | `position`, `zone` | Refactor to use Badge with zone colors |
| **RatingGauge** | ProgressBar, Typography | `value`, `label` | Keep as-is |
| **ScoreInput** | Counter | `value`, `onChange`, `label` | Keep as-is |
| **SectionHeader** | Typography, Button | `title`, `subtitle`, `action` | **NEW** |
| **SelectorCell** | AvatarImage, Typography, Badge | See PitchView spec | **NEW** - Player selector for pitch |
| **SettingsRow** | Typography | `label`, `value`, `action` | **NEW** |
| **StatDisplay** | Typography, Icon | `value`, `label`, `icon` | Keep as-is |
| **TimeSelector** | Select, Typography | `value`, `onChange` | Refactor to use Select atom |
| **Toast** | Icon, Typography | `variant`, `message` | Migrate from feedback/ |
| **UserBadge** | AvatarImage, Typography | `user`, `size` | Keep as-is |

**Deleted**: `VenuePill` - Use `Pill` atom directly

---

### 4.3 Organisms (16 Components)

Complex UI sections composed of molecules and atoms.

| Organism | Composes | Purpose | Status |
|----------|----------|---------|--------|
| **BottomTabBar** | NavItem, Icon | Mobile navigation | Refactor to use NavItem |
| **CalendarWidget** | shadcn/calendar | Match date picker | **NEW** - Themed shadcn calendar |
| **ClaimProfileScreen** | Card, AvatarImage, Typography, Button | Onboarding step 1 | Migrate from onboarding/ |
| **DynamicNotch** | Button, Icon, Typography | Expandable status indicator | Keep, use tokens |
| **EditProfileModal** | AvatarPicker, Input, Select, Button | Profile editing | Migrate from profile/ |
| **GoalCardStack** | Card, AvatarImage, Typography | GOTM voting (swipe) | **NEW** - react-tinder-card |
| **MatchCard** | Card, Typography, Badge, Icon | Match summary display | **NEW** |
| **MatchStatsSummary** | PlayerStatRow, Card, Button | Admin approval view | **NEW** |
| **NotchContent** | Typography, Icon | Content for notch states | Keep, fix h3 variant |
| **OnboardingAttributes** | Input, Pill, Typography | Onboarding step 2 | Migrate from onboarding/ |
| **OnboardingComplete** | Icon, Typography, Button | Onboarding finish | Migrate from onboarding/ |
| **OnboardingPicture** | AvatarPicker, Button, Typography | Onboarding step 3 | Migrate from onboarding/ |
| **PitchView** | SelectorCell, HeatmapZone | MOTM voting interface | **NEW** - See dedicated spec |
| **RatingCardStack** | Card, AvatarImage, IconRating | Player ratings | **NEW** |
| **Sidebar** | NavItem, Typography, Icon | Desktop navigation | Refactor to use NavItem |
| **ToastProvider** | Toast | Toast container/queue | Migrate from feedback/ |

---

### 4.4 Templates (6 Components)

Page-level layouts that position organisms.

| Template | Contains | Purpose | Status |
|----------|----------|---------|--------|
| **ActionWidgetTemplate** | DynamicNotch, NotchContent | Desktop action panel | **PROMOTED** from organisms |
| **AuthLayout** | Card, Typography | Login/signup pages | Keep as-is |
| **DashboardLayout** | Sidebar/BottomTabBar, ActionWidget | Main app shell | Keep as-is |
| **ModalLayout** | Card, Button | Modal wrapper | Keep, integrate shadcn Dialog |
| **ResponsiveOnly** | — | Viewport conditional rendering | Keep as-is |
| **WizardLayout** | ProgressBar, Button | Multi-step flows | Keep as-is |

---

## 5. shadcn/ui Integration

### 5.1 Installation Command

```bash
npx shadcn@latest add button input textarea label badge card avatar dialog select switch slider progress skeleton calendar sonner scroll-area separator
```

### 5.2 Wrapper Pattern

Atoms wrap shadcn primitives to provide:
- App-specific default props
- Consistent API across components
- Single import path for consumers

```tsx
// atoms/button.tsx
import { Button as ShadcnButton, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ButtonProps extends React.ComponentProps<typeof ShadcnButton> {
  // Add any app-specific props here
}

export function Button({ className, ...props }: ButtonProps) {
  return <ShadcnButton className={cn(className)} {...props} />
}

// Re-export for external variant usage
export { buttonVariants }
```

### 5.3 ui/ Folder Rules

The `src/components/ui/` folder is **READ-ONLY**:
- Managed by shadcn CLI
- Never edit files directly
- Customization happens in atoms/ layer
- Theme changes in `globals.css` and `tailwind.config.js`

---

## 6. Composition Rules

### 6.1 Anti-Patterns

```tsx
// ❌ WRONG: Raw Lucide import in organism
import { Check } from "lucide-react"
<Check className="h-4 w-4" />

// ✅ CORRECT: Use Icon atom
import { Icon } from "@/components/atoms/icon"
<Icon icon={Check} size="sm" />
```

```tsx
// ❌ WRONG: Organism importing organism
// organisms/action-widget.tsx
import { NotchContent } from "./notch-content"

// ✅ CORRECT: Promote to template
// templates/action-widget-template.tsx
import { DynamicNotch } from "@/components/organisms/dynamic-notch"
import { NotchContent } from "@/components/organisms/notch-content"
```

```tsx
// ❌ WRONG: Hardcoded colors
<div className="bg-teal-50 text-teal-900">

// ✅ CORRECT: Design tokens
<div className="bg-card text-foreground">
```

### 6.2 Composition Checklist

When creating a new component:

- [ ] Placed in correct folder (atoms/molecules/organisms/templates)
- [ ] Only imports from allowed layers
- [ ] No raw Lucide imports (use Icon atom)
- [ ] No hardcoded colors (use design tokens)
- [ ] No raw HTML where atoms exist (Button, Typography, etc.)
- [ ] Props follow size system (sm/md/lg)
- [ ] Variants follow naming conventions

---

## 7. Migration Guide

### Phase 1: Foundation (Week 1)

1. **Install shadcn components**
   ```bash
   npx shadcn@latest add button input textarea label badge card avatar dialog select switch slider progress skeleton calendar sonner scroll-area separator
   ```

2. **Create Card atom** - Extract from 12+ repeated patterns

3. **Create AvatarPicker molecule** - Dedupe from 2 components

4. **Migrate feature folders**:
   - `feedback/toast.tsx` → `molecules/toast.tsx`
   - `feedback/toast-provider.tsx` → `organisms/toast-provider.tsx`
   - `feedback/error-message.tsx` → `molecules/error-message.tsx`
   - `feedback/inline-confirmation.tsx` → `molecules/inline-confirmation.tsx`
   - `onboarding/*` → `organisms/claim-profile-screen.tsx`, etc.
   - `profile/edit-profile-modal.tsx` → `organisms/edit-profile-modal.tsx`

5. **Delete empty feature folders**

### Phase 2: Refactoring (Week 2)

1. Refactor atoms to wrap shadcn primitives
2. Update Typography to add h3, h4, label variants
3. Promote Counter to molecule
4. Delete VenuePill (use Pill atom)
5. Refactor PositionPill to compose from Badge
6. Refactor Sidebar/BottomTabBar to use NavItem
7. Promote ActionWidget to ActionWidgetTemplate

### Phase 3: New Molecules (Week 3)

1. Create Select, Switch, Textarea, ProgressBar atoms
2. Create SectionHeader molecule
3. Create SettingsRow molecule
4. Create IconRating molecule
5. Create NavItem molecule
6. Refactor TimeSelector to use Select atom

### Phase 4: Complex Organisms (Week 4+)

1. Build PitchView organism (see dedicated spec)
2. Build GoalCardStack organism (react-tinder-card)
3. Build RatingCardStack organism
4. Build CalendarWidget organism
5. Build MatchCard organism
6. Build MatchStatsSummary organism

---

## 8. ESLint Enforcement

### 8.1 Recommended Rules

```js
// .eslintrc.js
module.exports = {
  rules: {
    // Prevent raw Lucide imports outside atoms/icon.tsx
    'no-restricted-imports': ['error', {
      patterns: [{
        group: ['lucide-react'],
        message: 'Import Icon atom from @/components/atoms/icon instead'
      }]
    }],
    
    // Enforce import hierarchy
    'import/no-restricted-paths': ['error', {
      zones: [
        { target: './src/components/atoms', from: './src/components/molecules' },
        { target: './src/components/atoms', from: './src/components/organisms' },
        { target: './src/components/molecules', from: './src/components/organisms' },
        { target: './src/components/organisms', from: './src/components/organisms' },
      ]
    }]
  }
}
```

### 8.2 PR Review Checklist

- [ ] No new feature folders under `src/components/`
- [ ] No raw Lucide icons (must use Icon atom)
- [ ] No raw `<button>` (must use Button atom)
- [ ] No raw text styling (must use Typography atom)
- [ ] No hardcoded teal colors (must use design tokens)
- [ ] No duplicate utility functions
- [ ] Components in correct atomic layer

---

## 9. Related Documents

| Document | Purpose |
|----------|---------|
| `SRS.md` | Functional & non-functional requirements |
| `data-model-spec.md` | Database schema & relationships |
| `design-spec.md` | UI/UX flows and visual specifications |
| `pitch-view-spec.md` | Detailed PitchView organism specification |
| `illustration-spec.md` | Empty state illustration descriptions |

---

*Document Version: 1.0*
*Last Updated: January 2026*
