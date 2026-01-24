# 5Aside Footy - PitchView Organism Specification

## 1. Overview

### 1.1 Purpose

The **PitchView** organism provides an interactive football pitch visualization for **Man of the Match (MOTM) voting**. Players are positioned on a pitch graphic based on their reported positions, and users tap to select their vote.

### 1.2 Key Features

- SVG-based pitch with React component overlays
- Dynamic player positioning based on zone occupancy
- **Focus Mode** with heatmap showing secondary positions
- Handles overflow (5+ players in a zone) with 2-row layout
- Multi-position players displayed at primary position

---

## 2. Interaction Pattern

### 2.1 State 1: Default View

All players visible with avatars and stats in their primary positions.

```
┌──────────────────────────────────────────┐
│                                          │
│          ○ Ali        ○ Ahmed            │
│          2G 0A        1G 1A              │
│                                          │
│                  ○ Yusuf                 │
│                  0G 2A                   │
│                                          │
│     ○ Hassan      ○ Omar      ○ Khalid   │
│      0G 0A        0G 0A        0G 1A     │
│                                          │
│                  ○ Saeed                 │
│                  GK                      │
│                                          │
└──────────────────────────────────────────┘

All players visible with avatars + stats
```

### 2.2 State 2: Focus Mode (Player Selected)

When a player is tapped:
- **Selected player**: Highlighted with glow effect, full opacity
- **Other players**: Hidden (reduced opacity, no details)
- **Heatmap zones**: Pulsing teal overlay shows selected player's secondary positions

```
┌──────────────────────────────────────────┐
│                                          │
│            ·              ·              │  ← Other players 
│                                          │    become hidden
│                                          │
│    ░░░░░        ◉ Yusuf       ░░░░░      │  ← Selected cell glows
│   [pulse]        0G 2A       [pulse]     │  ← Heatmap shows his
│   Left Mid      CENTER       Right Mid   │    other positions
│                                          │
│       ·            ·            ·        │
│                                          │
│                                          │
│                    ·                     │
│                                          │
└──────────────────────────────────────────┘

Legend:
◉ = Selected player (highlighted, full opacity)
░ = Heatmap zones (teal-500/20, pulsing blob overlay)
· = Hidden players (20% opacity, no stats)
```

### 2.3 State Transitions

| Action | Result |
|--------|--------|
| Tap player | Enter Focus Mode for that player |
| Tap selected player again | Exit Focus Mode → Default View |
| Tap empty pitch area | Exit Focus Mode → Default View |
| Tap different player | Switch Focus Mode to new player |

### 2.4 Animation Timing

| Transition | Duration | Easing |
|------------|----------|--------|
| Enter Focus Mode | 200ms | ease-out |
| Exit Focus Mode | 200ms | ease-out |
| Heatmap pulse cycle | 1500ms | linear (loop) |
| Player selection glow | 200ms | ease-out |

---

## 3. Positioning System

### 3.1 Pitch Grid

The pitch is divided into a 3×4 grid:

| | Left (22%) | Center (50%) | Right (78%) |
|---|---|---|---|
| **Forward (18%)** | Left Forward | Center Forward | Right Forward |
| **Mid (45%)** | Left Mid | Center Mid | Right Mid |
| **Defense (72%)** | Left Defense | Center Defense | Right Defense |
| **Goalie (92%)** | — | Goalie | — |

### 3.2 Zone Coordinates

```typescript
type VerticalZone = 'forward' | 'mid' | 'defense' | 'goalie'
type HorizontalZone = 'left' | 'center' | 'right'

const ZONE_Y: Record<VerticalZone, number> = {
  forward: 18,   // % from top
  mid: 45,
  defense: 72,
  goalie: 92,
}

const ZONE_X: Record<HorizontalZone, number> = {
  left: 22,      // % from left
  center: 50,
  right: 78,
}
```

### 3.3 Single Player in Zone

Player placed exactly at zone center coordinates.

```
        Zone Center (50%, 45%)
              ↓
              ○
            Yusuf
```

### 3.4 Multiple Players in Zone (2-4)

Players spread horizontally within the zone.

```typescript
const MAX_SPREAD = 20  // percentage points

function spreadHorizontally(
  players: Player[],
  centerX: number,
  centerY: number
): PlayerPosition[] {
  const count = players.length
  const spreadWidth = Math.min(MAX_SPREAD, 10 * count)
  const startX = centerX - spreadWidth / 2
  const spacing = count > 1 ? spreadWidth / (count - 1) : 0
  
  return players.map((player, index) => ({
    playerId: player.id,
    x: count === 1 ? centerX : startX + (spacing * index),
    y: centerY,
  }))
}
```

**Example: 2 players in Center Forward**

```
        ○ ST1        ○ ST2
        (40%)        (60%)
         ←  spread  →
```

### 3.5 Overflow: 5+ Players in Zone

When a zone has 5 or more players, create two rows:

```typescript
function calculatePositions(
  playersInZone: Player[],
  zone: { vertical: VerticalZone; horizontal: HorizontalZone }
): PlayerPosition[] {
  const count = playersInZone.length
  const centerX = ZONE_X[zone.horizontal]
  const centerY = ZONE_Y[zone.vertical]
  
  if (count === 0) return []
  if (count === 1) {
    return [{ playerId: playersInZone[0].id, x: centerX, y: centerY }]
  }
  
  // Single row (up to 4 players)
  if (count <= 4) {
    return spreadHorizontally(playersInZone, centerX, centerY)
  }
  
  // Two rows (5+ players)
  const row1Players = playersInZone.slice(0, 4)
  const row2Players = playersInZone.slice(4)
  
  const ROW_OFFSET = 8 // percentage points between rows
  
  return [
    ...spreadHorizontally(row1Players, centerX, centerY - ROW_OFFSET / 2),
    ...spreadHorizontally(row2Players, centerX, centerY + ROW_OFFSET / 2),
  ]
}
```

**Visual: 6 players in Center Mid**

```
Zone: CENTER MID (6 players)
┌─────────────────────────────────────────┐
│  Row 1:  ○    ○    ○    ○              │  ← First 4 (y = 41%)
│         P1   P2   P3   P4              │
│                                         │
│  Row 2:       ○    ○                   │  ← Remaining 2 (y = 49%)
│              P5   P6                    │     centered
└─────────────────────────────────────────┘
```

### 3.6 Multi-Position Players

Players who reported multiple positions are displayed at their **primary position** only (first in array).

**Secondary positions** are revealed as heatmap zones in Focus Mode.

```typescript
interface PlayerWithPosition {
  id: string
  name: string
  avatarUrl?: string
  positions: string[]  // ["Center Mid", "Left Mid", "Right Mid"]
}

// Display logic:
const primaryPosition = player.positions[0]  // "Center Mid"
const secondaryPositions = player.positions.slice(1)  // ["Left Mid", "Right Mid"]

// In Focus Mode, secondaryPositions become HeatmapZones
```

---

## 4. Component Architecture

### 4.1 PitchView (Organism)

**Location**: `src/components/organisms/pitch-view.tsx`

**Props**:

```typescript
interface PitchViewProps {
  /** All players with their positions */
  players: PlayerWithPosition[]
  
  /** Match stats per player (goals, assists) */
  matchStats: Record<string, { goals: number; assists: number }>
  
  /** Currently selected player ID (null = no selection) */
  selectedPlayerId: string | null
  
  /** Callback when player is selected/deselected */
  onSelectPlayer: (playerId: string | null) => void
  
  /** Players that cannot be selected (e.g., self for MOTM) */
  disabledPlayerIds: string[]
}
```

**Internal State**:

```typescript
// Derived from props
const focusMode = selectedPlayerId !== null
const selectedPlayer = players.find(p => p.id === selectedPlayerId)
const heatmapZones = selectedPlayer?.positions.slice(1) ?? []
```

**Render Structure**:

```tsx
function PitchView({ 
  players, 
  matchStats, 
  selectedPlayerId, 
  onSelectPlayer,
  disabledPlayerIds 
}: PitchViewProps) {
  const focusMode = selectedPlayerId !== null
  const selectedPlayer = players.find(p => p.id === selectedPlayerId)
  const heatmapZones = selectedPlayer?.positions.slice(1) ?? []
  
  // Calculate all player positions
  const positionedPlayers = calculateAllPositions(players)
  
  const handlePitchClick = (e: React.MouseEvent) => {
    // Only deselect if clicking empty area
    if (e.target === e.currentTarget && focusMode) {
      onSelectPlayer(null)
    }
  }
  
  return (
    <div 
      className="relative aspect-[2/3] w-full"
      onClick={handlePitchClick}
    >
      {/* SVG Pitch Background */}
      <PitchBackground />
      
      {/* Heatmap zones (only in focus mode) */}
      {focusMode && heatmapZones.map(zone => (
        <HeatmapZone key={zone} position={zone} />
      ))}
      
      {/* Player cells */}
      {positionedPlayers.map(({ player, x, y }) => (
        <SelectorCell
          key={player.id}
          player={player}
          stats={matchStats[player.id]}
          position={{ x, y }}
          selected={player.id === selectedPlayerId}
          hidden={focusMode && player.id !== selectedPlayerId}
          disabled={disabledPlayerIds.includes(player.id)}
          onSelect={() => onSelectPlayer(
            player.id === selectedPlayerId ? null : player.id
          )}
        />
      ))}
    </div>
  )
}
```

### 4.2 PitchBackground (Internal Component)

**Purpose**: SVG rendering of pitch markings (lines, center circle, goal boxes).

**Location**: Internal to `pitch-view.tsx` or separate file `pitch-background.tsx`

```tsx
function PitchBackground() {
  return (
    <svg 
      viewBox="0 0 100 150" 
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Pitch outline */}
      <rect 
        x="2" y="2" 
        width="96" height="146" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="0.5"
        className="text-border"
        rx="2"
      />
      
      {/* Center line */}
      <line 
        x1="2" y1="75" 
        x2="98" y2="75" 
        stroke="currentColor" 
        strokeWidth="0.3"
        className="text-border"
      />
      
      {/* Center circle */}
      <circle 
        cx="50" cy="75" 
        r="12" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="0.3"
        className="text-border"
      />
      
      {/* Top goal box (large) */}
      <rect 
        x="20" y="2" 
        width="60" height="18" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="0.3"
        className="text-border"
      />
      
      {/* Top goal box (small) */}
      <rect 
        x="35" y="2" 
        width="30" height="8" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="0.3"
        className="text-border"
      />
      
      {/* Bottom goal box (large) */}
      <rect 
        x="20" y="130" 
        width="60" height="18" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="0.3"
        className="text-border"
      />
      
      {/* Bottom goal box (small) */}
      <rect 
        x="35" y="140" 
        width="30" height="8" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="0.3"
        className="text-border"
      />
    </svg>
  )
}
```

### 4.3 HeatmapZone (Internal Component)

**Purpose**: Transparent overlay for secondary positions in Focus Mode.

```tsx
interface HeatmapZoneProps {
  /** Position string (e.g., "Left Mid") */
  position: string
}

function HeatmapZone({ position }: HeatmapZoneProps) {
  const bounds = getZoneBounds(position)
  
  return (
    <div
      className="absolute rounded-xl bg-primary/20 animate-pulse"
      style={{
        left: `${bounds.x}%`,
        top: `${bounds.y}%`,
        width: `${bounds.width}%`,
        height: `${bounds.height}%`,
        transform: 'translate(-50%, -50%)',
      }}
    />
  )
}

function getZoneBounds(position: string): { x: number; y: number; width: number; height: number } {
  const [horizontal, vertical] = parsePosition(position)
  
  return {
    x: ZONE_X[horizontal],
    y: ZONE_Y[vertical],
    width: 25,   // Zone width in %
    height: 20,  // Zone height in %
  }
}
```

**Animation CSS**:

```css
@keyframes pulse {
  0%, 100% {
    opacity: 0.2;
  }
  50% {
    opacity: 0.4;
  }
}

.animate-pulse {
  animation: pulse 1500ms ease-in-out infinite;
}
```

### 4.4 SelectorCell (Molecule)

**Location**: `src/components/molecules/selector-cell.tsx`

**Props**:

```typescript
interface SelectorCellProps {
  /** Player data */
  player: {
    id: string
    name: string
    avatarUrl?: string
  }
  
  /** Match stats */
  stats: {
    goals: number
    assists: number
  }
  
  /** Position on pitch (percentages) */
  position: {
    x: number
    y: number
  }
  
  /** Is this player currently selected? */
  selected: boolean
  
  /** Should this player be hidden (focus mode, not selected)? */
  hidden: boolean
  
  /** Can this player be selected? */
  disabled: boolean
  
  /** Callback when tapped */
  onSelect: () => void
}
```

**Visual States**:

| State | Avatar | Stats | Opacity | Border | Additional |
|-------|--------|-------|---------|--------|------------|
| Default | ✓ | ✓ | 100% | `border-border` | — |
| Selected | ✓ | ✓ | 100% | `border-primary` | Ring glow effect |
| Hidden | ✓ (tiny) | ✗ | 20% | None | Reduced scale |
| Disabled | ✓ | ✓ | 50% | `border-border` | cursor-not-allowed |

**Implementation**:

```tsx
import { AvatarImage } from "@/components/atoms/avatar-image"
import { Typography } from "@/components/atoms/typography"
import { Badge } from "@/components/atoms/badge"
import { cn } from "@/lib/utils"

export function SelectorCell({
  player,
  stats,
  position,
  selected,
  hidden,
  disabled,
  onSelect,
}: SelectorCellProps) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation()
        if (!disabled) onSelect()
      }}
      disabled={disabled}
      className={cn(
        "absolute flex flex-col items-center gap-1 transition-all duration-200",
        "transform -translate-x-1/2 -translate-y-1/2",
        // Base state
        !hidden && !selected && "opacity-100",
        // Selected state
        selected && "opacity-100 scale-105",
        // Hidden state (focus mode, not selected)
        hidden && "opacity-20 scale-75",
        // Disabled state
        disabled && "opacity-50 cursor-not-allowed",
      )}
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
      }}
    >
      {/* Avatar with selection ring */}
      <div
        className={cn(
          "rounded-full p-0.5 transition-all duration-200",
          selected && "ring-2 ring-primary ring-offset-2 ring-offset-background",
        )}
      >
        <AvatarImage
          src={player.avatarUrl}
          name={player.name}
          size={hidden ? "sm" : "md"}
        />
      </div>
      
      {/* Name and stats (hidden in focus mode for non-selected) */}
      {!hidden && (
        <>
          <Typography variant="micro" className="font-medium text-foreground">
            {player.name}
          </Typography>
          <div className="flex items-center gap-1">
            {stats.goals > 0 && (
              <Badge variant="default" size="sm">
                {stats.goals}G
              </Badge>
            )}
            {stats.assists > 0 && (
              <Badge variant="outline" size="sm">
                {stats.assists}A
              </Badge>
            )}
          </div>
        </>
      )}
    </button>
  )
}
```

---

## 5. Position Parsing Utilities

```typescript
// lib/pitch-utils.ts

type VerticalZone = 'forward' | 'mid' | 'defense' | 'goalie'
type HorizontalZone = 'left' | 'center' | 'right'

interface ParsedPosition {
  horizontal: HorizontalZone
  vertical: VerticalZone
}

/**
 * Parse position string into horizontal and vertical components.
 * 
 * @example
 * parsePosition("Left Forward")    → { horizontal: 'left', vertical: 'forward' }
 * parsePosition("Center Mid")      → { horizontal: 'center', vertical: 'mid' }
 * parsePosition("Goalie")          → { horizontal: 'center', vertical: 'goalie' }
 */
export function parsePosition(position: string): ParsedPosition {
  const normalized = position.toLowerCase()
  
  // Handle "Goalie" special case
  if (normalized === 'goalie') {
    return { horizontal: 'center', vertical: 'goalie' }
  }
  
  // Extract horizontal
  let horizontal: HorizontalZone = 'center'
  if (normalized.includes('left')) horizontal = 'left'
  if (normalized.includes('right')) horizontal = 'right'
  
  // Extract vertical
  let vertical: VerticalZone = 'mid'
  if (normalized.includes('forward') || normalized.includes('fwd')) vertical = 'forward'
  if (normalized.includes('defense') || normalized.includes('def')) vertical = 'defense'
  if (normalized.includes('goalie') || normalized.includes('gk')) vertical = 'goalie'
  
  return { horizontal, vertical }
}

/**
 * Group players by their primary zone.
 */
export function groupPlayersByZone(
  players: PlayerWithPosition[]
): Map<string, PlayerWithPosition[]> {
  const groups = new Map<string, PlayerWithPosition[]>()
  
  for (const player of players) {
    const primary = player.positions[0]
    if (!primary) continue
    
    const { horizontal, vertical } = parsePosition(primary)
    const key = `${horizontal}-${vertical}`
    
    if (!groups.has(key)) {
      groups.set(key, [])
    }
    groups.get(key)!.push(player)
  }
  
  return groups
}
```

---

## 6. Formation Examples

### 6.1 3-1-2 Formation (7-a-side)

```
              CENTER FORWARD ZONE
         ┌─────────────────────────────┐
         │                             │
         │    ○ ST1      ○ ST2         │  ← 2 players, split horizontally
         │    Ali        Ahmed         │
         │   2G 0A      1G 1A          │
         │                             │
         └─────────────────────────────┘
        
                   ○ CM
                  Yusuf
                  0G 2A
                (Center Mid)

    ○ LD              ○ CD              ○ RD
   Hassan            Omar             Khalid
   0G 0A            0G 0A             0G 1A
 (Left Def)      (Center Def)      (Right Def)
    
                   ○ GK
                  Saeed
               (Goalie)
```

### 6.2 Utility Player (Multi-Position)

Player "Tariq" reported: `["Left Mid", "Center Mid", "Right Mid"]`

**Default View**: Tariq appears at Left Mid only

**Focus Mode on Tariq**: Heatmap zones pulse at Center Mid and Right Mid

---

## 7. Edge Cases

### 7.1 Empty Positions

If no players in a zone, zone is simply empty. No placeholder needed.

### 7.2 Lazy Reporting (All Same Zone)

If multiple players all report "Center Mid", they spread horizontally within the zone. The UI handles this gracefully, though it may look crowded.

### 7.3 No Positions Reported

Players without positions should not appear on the pitch. Display a fallback message or exclude them from the view.

### 7.4 Self-Selection (MOTM)

Current user's player ID should be in `disabledPlayerIds` to prevent voting for self.

---

## 8. Accessibility

### 8.1 Keyboard Navigation

- Tab through SelectorCells in DOM order
- Enter/Space to select
- Escape to deselect (exit focus mode)

### 8.2 Screen Reader

- Each SelectorCell has `aria-label`: "{name}, {goals} goals, {assists} assists"
- Selected state announced: `aria-pressed="true"`
- Disabled state: `aria-disabled="true"`

### 8.3 Focus States

- Visible focus ring on keyboard navigation
- Focus ring style matches selection ring: `ring-2 ring-primary`

---

## 9. Performance Considerations

### 9.1 Animation Performance

- Use CSS transforms only (GPU accelerated)
- Avoid animating opacity on large elements (use will-change sparingly)
- Heatmap pulse uses CSS animation, not JS

### 9.2 Reduced Motion

```tsx
// Respect prefers-reduced-motion
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches

// In Focus Mode transition:
className={cn(
  prefersReducedMotion ? '' : 'transition-all duration-200'
)}
```

---

## 10. Related Documents

| Document | Purpose |
|----------|---------|
| `atomic-design-system.md` | Component hierarchy and composition rules |
| `design-spec.md` | Section 4.3 for MOTM voting flow |
| `SRS.md` | FR-VOTE-01 through FR-VOTE-08 |

---

*Document Version: 1.0*
*Last Updated: January 2026*
