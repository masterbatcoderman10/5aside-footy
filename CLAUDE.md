# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
npm run dev          # Start development server
npm run build        # Production build
npm run lint         # Run ESLint
npm run format       # Format with Prettier
npm run format:check # Check formatting
```

## Project Overview

5Aside Footy is a football stat tracking app for a weekly 5-a-side group. It tracks player stats, enables MOTM/GOTM voting, and provides performance analytics.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript (strict), Supabase (PostgreSQL + Auth), Tailwind CSS, shadcn/ui, Effect-TS, Framer Motion, TanStack Query.

## Architecture

### Component Structure (Atomic Design)

```
src/components/
├── atoms/           # Basic building blocks (Button, Input, Badge, Typography, Icon, etc.)
├── molecules/       # Composed atoms (UserBadge, ScoreInput, PlayerStatRow, FormField)
├── organisms/       # Complex sections (DynamicNotch, MatchCard, PitchView) [future]
├── templates/       # Page layouts (WizardLayout, DashboardLayout) [future]
└── feedback/        # Feedback components (Toast, ToastProvider, ErrorMessage)
```

Components use `class-variance-authority` (cva) for variants and `cn()` from `@/lib/utils` for className merging.

### Supabase Integration

- **Client:** `src/lib/supabase/client.ts` - Browser client
- **Server:** `src/lib/supabase/server.ts` - Server Components client
- **Types:** `src/types/supabase.ts` - Generated database types
- **Migrations:** Applied via Supabase MCP tool (`mcp__supabase__apply_migration`)

### Design System

Monotone teal palette - no greys. Key tokens in `src/app/globals.css`:
- Primary: `#14b8a6` (teal-500)
- Background: `#f0fdfa` (teal-25)
- Error: `#be123c` (rose-700)
- Warning: `#d97706` (amber-600)

## Task Management (Collaborative Workflow)

This project uses **vibe-kanban MCP** for task management with multiple agents working in parallel.

### Workflow Rules

1. **Check kanban first** - Use `mcp__vibe_kanban__list_tasks` to see current tasks
2. **If no tasks exist** - Read `docs/tasks.md` and create atomic tasks in kanban
3. **Before starting work** - Move task to "In Progress" and add yourself as Author in the description
4. **Dependencies matter** - Don't work on dependent tasks until dependencies are complete
5. **On completion** - Move code tasks to "In Review" column
6. **Lint after every code change** - Run `npm run lint` and fix any errors
7. **Commit after subphase** - Git commit with comprehensive message including author

### Task Description Format

Tasks must include:
- Whether INDEPENDENT or DEPENDENT
- If dependent, list the dependency tasks
- Author name when in progress

### Review Process

When reviewing another agent's work:
1. Read the code files
2. Run lint check
3. Verify against design spec (`docs/design-spec.md`)
4. Add review notes to task description
5. Move to Done if approved

## Key Documentation

- `docs/tasks.md` - Development roadmap with all phases
- `docs/design-spec.md` - UI/UX specifications, component patterns, animations
- `docs/data-model-spec.md` - Database schema, entities, relationships
- `docs/tech-stack.md` - Technology choices and architecture
- `docs/SRS.md` - Software requirements specification

## Database Operations

Use Supabase MCP tools:
- `mcp__supabase__apply_migration` - DDL changes (create tables, RLS policies)
- `mcp__supabase__execute_sql` - Data queries
- `mcp__supabase__get_advisors` - Check security/performance issues after migrations
- `mcp__supabase__generate_typescript_types` - Regenerate types after schema changes

## Code Patterns

### Component Pattern

```tsx
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const componentVariants = cva("base-classes", {
  variants: { variant: { default: "...", primary: "..." } },
  defaultVariants: { variant: "default" }
})

interface Props extends VariantProps<typeof componentVariants> { ... }

export function Component({ variant, className, ...props }: Props) {
  return <div className={cn(componentVariants({ variant }), className)} {...props} />
}
```

### Barrel Exports

Atoms have a central barrel export at `src/components/atoms/index.ts`. Keep exports alphabetically ordered.
