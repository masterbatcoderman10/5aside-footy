# 5Aside Footy - Design System Remediation Gantt Chart

## Overview

This document contains the visual Gantt chart representation of the project plan. For detailed task descriptions, dependencies, and acceptance criteria, see `project-plan.md`.

### Legend

| Symbol | Meaning |
|--------|---------|
| `crit` | Critical path task |
| `active` | Currently actionable |
| `done` | Completed |
| `milestone` | Key checkpoint |
| `showcase` | Showcase/visualization task |

---

## Master Gantt Chart

```mermaid
gantt
    title Design System Remediation - Full Timeline
    dateFormat X
    axisFormat %s
    
    section WP0: Foundation
    Install shadcn/ui components       :crit, t01, 0, 1
    Verify CSS & Tailwind config       :crit, t02, after t01, 1
    
    section WP1: Atoms (Stream A)
    Wrap Button atom                   :t1a1, after t02, 1
    Wrap Input atom                    :t1a2, after t02, 1
    Create Card atom                   :crit, t1a3, after t02, 1
    Wrap Textarea atom                 :t1a4, after t02, 1
    
    section WP1: Atoms (Stream B)
    Wrap AvatarImage atom              :crit, t1b1, after t02, 1
    Wrap Badge atom                    :t1b2, after t02, 1
    Verify Icon atom                   :t1b3, after t02, 1
    Wrap Skeleton atom                 :t1b4, after t02, 1
    
    section WP1: Atoms (Stream C)
    Create Select atom                 :t1c1, after t02, 1
    Create Switch atom                 :t1c2, after t02, 1
    Refactor Slider atom               :t1c3, after t02, 1
    Create ProgressBar atom            :t1c4, after t02, 1
    
    section WP1: Atoms (Stream D)
    Add Typography variants            :crit, t1d1, after t02, 1
    Verify Pill atom                   :t1d2, after t02, 1
    Verify Spinner atom                :t1d3, after t02, 1
    Wrap Separator atom                :t1d4, after t02, 1
    
    section WP1: Utilities (Independent)
    Extract getInitials()              :t1e1, 0, 1
    Extract file validation            :t1e2, 0, 1
    Extract nav constants              :t1e3, 0, 1
    Create pitch-utils                 :t1e4, 0, 1
    
    section WP1: Showcase
    Create Atoms Showcase              :showcase, t1sc, after t1a4 t1b4 t1c4 t1d4, 2
    
    section WP2: Molecules (Stream A)
    Create NavItem molecule            :t2a1, after t1b3 t1d1, 1
    
    section WP2: Molecules (Stream B)
    Promote Counter to molecule        :t2b1, after t1a1 t1b3, 1
    Refactor TimeSelector              :t2b2, after t1c1 t1d1, 1
    Verify FormField                   :t2b3, after t1a2 t1d1, 1
    
    section WP2: Molecules (Stream C)
    Create SelectorCell                :crit, t2c1, after t1b1 t1b2 t1d1, 2
    Refactor PlayerStatRow             :t2c2, after t1b1 t1b2 t1b3, 1
    Refactor PositionPill              :t2c3, after t1b2, 1
    Delete VenuePill                   :t2c4, after t1d2, 1
    
    section WP2: Molecules (Stream D)
    Migrate Toast                      :t2d1, after t1b3 t1d1, 1
    Migrate ErrorMessage               :t2d2, after t1b3 t1d1, 1
    Migrate InlineConfirmation         :t2d3, after t1b3 t1d1, 1
    
    section WP2: Molecules (Stream E)
    Create AvatarPicker                :t2e1, after t1b1 t1a1 t1b3, 1
    Create SettingsRow                 :t2e2, after t1d1, 1
    Create SectionHeader               :t2e3, after t1d1 t1a1, 1
    Verify UserBadge                   :t2e4, after t1b1 t1d1, 1
    
    section WP2: Molecules (Stream F)
    Create IconRating molecule         :t2f1, after t1b3, 1
    Verify RatingGauge                 :t2f2, after t1c4 t1d1, 1
    Verify ScoreInput                  :t2f3, after t2b1, 1
    Verify StatDisplay                 :t2f4, after t1d1 t1b3, 1
    
    section WP2: Showcase
    Create Molecules Showcase          :showcase, t2sc, after t2a1 t2b3 t2c4 t2d3 t2e4 t2f4, 2
    
    section WP3: Organisms (Stream A)
    Refactor Sidebar                   :t3a1, after t2a1, 2
    Refactor BottomTabBar              :t3a2, after t2a1, 2
    
    section WP3: Organisms (Stream B)
    Refactor DynamicNotch              :t3b1, after t1a1 t1b3 t1d1, 1
    Fix NotchContent                   :t3b2, after t1d1, 1
    
    section WP3: Organisms (Stream C)
    Migrate ToastProvider              :t3c1, after t2d1, 1
    
    section WP3: Organisms (Stream D)
    Migrate ClaimProfileScreen         :t3d1, after t1a3 t1b1 t1d1 t1a1, 1
    Migrate PlayerAttributesScreen     :t3d2, after t1a2 t1d2 t1d1, 1
    Migrate ProfilePictureScreen       :t3d3, after t2e1 t1a1 t1d1, 1
    Migrate OnboardingComplete         :t3d4, after t1b3 t1d1 t1a1, 1
    
    section WP3: Organisms (Stream E)
    Migrate EditProfileModal           :t3e1, after t2e1 t1a2 t1c1 t1a1, 2
    
    section WP3: Organisms (Stream F)
    Build CalendarWidget               :t3f1, after t02, 2
    Build MatchCard                    :t3f2, after t1a3 t1d1 t1b2 t1b3, 1
    Build MatchStatsSummary            :t3f3, after t2c2 t1a3 t1a1, 2
    
    section WP3: Voting Organisms (Critical)
    Build PitchView                    :crit, t3g1, after t2c1 t1e4, 3
    Build GoalCardStack                :t3g2, after t1a3 t1b1 t1d1, 2
    Build RatingCardStack              :t3g3, after t1a3 t1b1 t2f1, 2
    
    section WP3: Showcase
    Create Organisms Showcase          :showcase, t3sc, after t3a2 t3b2 t3c1 t3d4 t3e1 t3f3 t3g3, 3
    
    section WP4: Templates
    Promote ActionWidget               :t41, after t3b1 t3b2, 1
    Update ModalLayout                 :t42, after t02, 1
    Verify other templates             :t43, after t1c4, 1
    
    section WP4: Showcase
    Create Templates Showcase          :showcase, t4sc, after t41 t42 t43, 1
    
    section WP5: Cleanup
    Delete feedback/ folder            :t5a1, after t3c1, 1
    Delete onboarding/ folder          :t5a2, after t3d1 t3d2 t3d3 t3d4, 1
    Delete profile/ folder             :t5a3, after t3e1, 1
    Replace hardcoded teal colors      :t5a4, after t41, 2
    Setup ESLint rules                 :t5a5, after t41, 1
    
    section WP5: Testing
    UI test PitchView                  :crit, t5b1, after t3g1, 2
    UI test GoalCardStack              :t5b2, after t3g2, 1
    UI test RatingCardStack            :t5b3, after t3g3, 1
```

---

## Parallel Streams Visualization

This diagram shows which streams can run concurrently:

```mermaid
flowchart TB
    subgraph WP0["WP0: Foundation (1 unit)"]
        T01[Install shadcn] --> T02[Verify config]
    end
    
    subgraph WP1["WP1: Atoms (2 units)"]
        subgraph S1A["Stream 1A"]
            T1A1[Button]
            T1A2[Input]
            T1A3[Card]
            T1A4[Textarea]
        end
        subgraph S1B["Stream 1B"]
            T1B1[AvatarImage]
            T1B2[Badge]
            T1B3[Icon]
            T1B4[Skeleton]
        end
        subgraph S1C["Stream 1C"]
            T1C1[Select]
            T1C2[Switch]
            T1C3[Slider]
            T1C4[ProgressBar]
        end
        subgraph S1D["Stream 1D"]
            T1D1[Typography]
            T1D2[Pill]
            T1D3[Spinner]
            T1D4[Separator]
        end
        subgraph S1E["Stream 1E (Independent)"]
            T1E1[getInitials]
            T1E2[file-validation]
            T1E3[nav-constants]
            T1E4[pitch-utils]
        end
        subgraph S1SC["Showcase"]
            T1SC[Atoms Showcase]
        end
    end
    
    subgraph WP2["WP2: Molecules (2 units)"]
        subgraph S2A["Stream 2A"]
            T2A1[NavItem]
        end
        subgraph S2B["Stream 2B"]
            T2B1[Counter]
            T2B2[TimeSelector]
            T2B3[FormField]
        end
        subgraph S2C["Stream 2C - CRITICAL"]
            T2C1[SelectorCell]
            T2C2[PlayerStatRow]
            T2C3[PositionPill]
            T2C4[VenuePill DELETE]
        end
        subgraph S2D["Stream 2D"]
            T2D1[Toast]
            T2D2[ErrorMessage]
            T2D3[InlineConfirmation]
        end
        subgraph S2E["Stream 2E"]
            T2E1[AvatarPicker]
            T2E2[SettingsRow]
            T2E3[SectionHeader]
            T2E4[UserBadge]
        end
        subgraph S2F["Stream 2F"]
            T2F1[IconRating]
            T2F2[RatingGauge]
            T2F3[ScoreInput]
            T2F4[StatDisplay]
        end
        subgraph S2SC["Showcase"]
            T2SC[Molecules Showcase]
        end
    end
    
    subgraph WP3["WP3: Organisms (3 units)"]
        subgraph S3A["Stream 3A"]
            T3A1[Sidebar]
            T3A2[BottomTabBar]
        end
        subgraph S3B["Stream 3B"]
            T3B1[DynamicNotch]
            T3B2[NotchContent]
        end
        subgraph S3C["Stream 3C"]
            T3C1[ToastProvider]
        end
        subgraph S3D["Stream 3D"]
            T3D1[ClaimProfileScreen]
            T3D2[PlayerAttributesScreen]
            T3D3[ProfilePictureScreen]
            T3D4[OnboardingComplete]
        end
        subgraph S3E["Stream 3E"]
            T3E1[EditProfileModal]
        end
        subgraph S3F["Stream 3F"]
            T3F1[CalendarWidget]
            T3F2[MatchCard]
            T3F3[MatchStatsSummary]
        end
        subgraph S3G["Stream 3G - CRITICAL"]
            T3G1[PitchView]
            T3G2[GoalCardStack]
            T3G3[RatingCardStack]
        end
        subgraph S3SC["Showcase"]
            T3SC[Organisms Showcase]
        end
    end
    
    subgraph WP4["WP4: Templates (1 unit)"]
        T41[ActionWidgetTemplate]
        T42[ModalLayout]
        T43[Verify templates]
        subgraph S4SC["Showcase"]
            T4SC[Templates Showcase]
        end
    end
    
    subgraph WP5["WP5: Cleanup & Testing (2 units)"]
        subgraph S5A["Stream 5A"]
            T5A1[Delete folders]
            T5A4[Replace tokens]
            T5A5[ESLint rules]
        end
        subgraph S5B["Stream 5B - Testing"]
            T5B1[Test PitchView]
            T5B2[Test GoalCardStack]
            T5B3[Test RatingCardStack]
        end
    end
    
    T02 --> S1A & S1B & S1C & S1D
    S1A & S1B & S1C & S1D --> T1SC
    S1A & S1B & S1C & S1D --> WP2
    WP2 --> T2SC
    WP2 --> WP3
    WP3 --> T3SC
    WP3 --> WP4
    WP4 --> T4SC
    WP4 --> WP5
    
    %% Critical path highlight
    style T01 fill:#f66,stroke:#333,stroke-width:2px
    style T02 fill:#f66,stroke:#333,stroke-width:2px
    style T1B1 fill:#f66,stroke:#333,stroke-width:2px
    style T2C1 fill:#f66,stroke:#333,stroke-width:2px
    style T3G1 fill:#f66,stroke:#333,stroke-width:2px
    style T5B1 fill:#f66,stroke:#333,stroke-width:2px
    
    %% Showcase highlight
    style T1SC fill:#9f9,stroke:#333,stroke-width:2px
    style T2SC fill:#9f9,stroke:#333,stroke-width:2px
    style T3SC fill:#9f9,stroke:#333,stroke-width:2px
    style T4SC fill:#9f9,stroke:#333,stroke-width:2px
```

---

## Critical Path Detail

The critical path flows through PitchView (the most complex component):

```mermaid
flowchart LR
    subgraph CP["Critical Path (5.5 units minimum)"]
        CP1["T0.1: Install shadcn<br/>1 unit"] --> CP2["T0.2: Verify config<br/>0.5 unit"]
        CP2 --> CP3["T1B.1: AvatarImage<br/>0.5 unit"]
        CP3 --> CP4["T2C.1: SelectorCell<br/>1 unit"]
        CP4 --> CP5["T3G.1: PitchView<br/>1.5 units"]
        CP5 --> CP6["T5B.1: Test PitchView<br/>1 unit"]
    end
    
    style CP1 fill:#ff6b6b,stroke:#333,stroke-width:2px
    style CP2 fill:#ff6b6b,stroke:#333,stroke-width:2px
    style CP3 fill:#ff6b6b,stroke:#333,stroke-width:2px
    style CP4 fill:#ff6b6b,stroke:#333,stroke-width:2px
    style CP5 fill:#ff6b6b,stroke:#333,stroke-width:2px
    style CP6 fill:#ff6b6b,stroke:#333,stroke-width:2px
```

---

## Showcase Tasks Timeline

Showcase tasks run parallel to next phase startup:

```mermaid
gantt
    title Showcase Tasks - Parallel Execution
    dateFormat X
    axisFormat %s
    
    section WP1 Completion
    All Atoms Complete                 :milestone, m1, 3, 0
    
    section Atoms Showcase
    Create Atoms Showcase              :showcase, t1sc, 3, 4
    
    section WP2 Completion
    All Molecules Complete             :milestone, m2, 5, 0
    
    section Molecules Showcase
    Create Molecules Showcase          :showcase, t2sc, 5, 6
    
    section WP3 Completion
    All Organisms Complete             :milestone, m3, 8, 0
    
    section Organisms Showcase
    Create Organisms Showcase          :showcase, t3sc, 8, 9.5
    
    section WP4 Completion
    All Templates Complete             :milestone, m4, 9, 0
    
    section Templates Showcase
    Create Templates Showcase          :showcase, t4sc, 9, 9.5
```

---

## Dependency Graph (Key Dependencies)

```mermaid
flowchart TD
    subgraph Foundation
        shadcn["shadcn/ui install"]
    end
    
    subgraph Atoms
        Avatar["AvatarImage"]
        Badge["Badge"]
        Button["Button"]
        Card["Card"]
        Icon["Icon"]
        Typography["Typography"]
        Select["Select"]
    end
    
    subgraph Molecules
        AvatarPicker["AvatarPicker"]
        NavItem["NavItem"]
        SelectorCell["SelectorCell"]
        PlayerStatRow["PlayerStatRow"]
        IconRating["IconRating"]
        Toast["Toast"]
    end
    
    subgraph Organisms
        PitchView["PitchView"]
        Sidebar["Sidebar"]
        BottomTabBar["BottomTabBar"]
        DynamicNotch["DynamicNotch"]
        GoalCardStack["GoalCardStack"]
        RatingCardStack["RatingCardStack"]
        EditProfileModal["EditProfileModal"]
        ProfilePictureScreen["ProfilePictureScreen"]
        ToastProvider["ToastProvider"]
    end
    
    subgraph Templates
        ActionWidget["ActionWidgetTemplate"]
    end
    
    subgraph Showcases
        AtomsShowcase["Atoms Showcase"]
        MoleculesShowcase["Molecules Showcase"]
        OrganismsShowcase["Organisms Showcase"]
        TemplatesShowcase["Templates Showcase"]
    end
    
    %% Foundation to Atoms
    shadcn --> Avatar & Badge & Button & Card & Icon & Typography & Select
    
    %% Atoms to Molecules
    Avatar --> AvatarPicker & SelectorCell & PlayerStatRow
    Badge --> SelectorCell & PlayerStatRow
    Button --> AvatarPicker & NavItem
    Icon --> NavItem & SelectorCell & IconRating & Toast
    Typography --> NavItem & SelectorCell & Toast
    
    %% Molecules to Organisms
    SelectorCell --> PitchView
    NavItem --> Sidebar & BottomTabBar
    AvatarPicker --> EditProfileModal & ProfilePictureScreen
    Toast --> ToastProvider
    IconRating --> RatingCardStack
    
    %% Organisms to Templates
    DynamicNotch --> ActionWidget
    
    %% Showcase dependencies
    Avatar & Badge & Button & Card & Icon & Typography & Select --> AtomsShowcase
    AvatarPicker & NavItem & SelectorCell --> MoleculesShowcase
    PitchView & Sidebar & GoalCardStack --> OrganismsShowcase
    ActionWidget --> TemplatesShowcase
    
    %% Highlight critical
    style shadcn fill:#ffeb3b
    style Avatar fill:#ff9800
    style SelectorCell fill:#f44336
    style PitchView fill:#e91e63
    
    %% Highlight showcases
    style AtomsShowcase fill:#4caf50
    style MoleculesShowcase fill:#4caf50
    style OrganismsShowcase fill:#4caf50
    style TemplatesShowcase fill:#4caf50
```

---

## Agent Assignment Timeline

Visual representation of 6 agents working in parallel (including showcase tasks):

```mermaid
gantt
    title Agent Assignment Over Time
    dateFormat X
    axisFormat %s
    
    section Agent 1
    WP0: Install & Config          :a1_0, 0, 2
    WP1: Stream 1A (Core Atoms)    :a1_1, 2, 4
    WP2: Stream 2A (NavItem)       :a1_2, 4, 5
    WP3: Stream 3A (Navigation)    :a1_3, 5, 7
    WP4: Templates                 :a1_4, 8, 9
    WP5: Cleanup                   :a1_5, 9, 11
    
    section Agent 2
    Idle (waiting for WP0)         :a2_0, 0, 2
    WP1: Stream 1B (Visual Atoms)  :a2_1, 2, 4
    WP2: Stream 2B (Form Molecules):a2_2, 4, 6
    WP3: Stream 3B (Notch)         :a2_3, 6, 7
    WP3: Organisms Showcase        :showcase, a2_4, 8, 9.5
    Idle                           :a2_5, 9.5, 11
    
    section Agent 3
    Idle (waiting for WP0)         :a3_0, 0, 2
    WP1: Stream 1C (Form Atoms)    :a3_1, 2, 4
    WP2: Stream 2C (Display) CRIT  :crit, a3_2, 4, 6
    WP3: Stream 3C (Feedback)      :a3_3, 6, 7
    Idle                           :a3_4, 7, 11
    
    section Agent 4
    Idle (waiting for WP0)         :a4_0, 0, 2
    WP1: Stream 1D (Typography)    :a4_1, 2, 4
    WP2: Stream 2D (Feedback Mol)  :a4_2, 4, 6
    WP3: Stream 3D (Onboarding)    :a4_3, 6, 8
    WP4: Templates Showcase        :showcase, a4_4, 9, 9.5
    Idle                           :a4_5, 9.5, 11
    
    section Agent 5
    WP1: Stream 1E (Utils)         :a5_0, 0, 2
    WP1: Atoms Showcase            :showcase, a5_1, 3, 4
    WP2: Stream 2E (User Mol)      :a5_2, 4, 6
    WP3: Stream 3E (Profile)       :a5_3, 6, 8
    Idle                           :a5_4, 8, 11
    
    section Agent 6
    Idle                           :a6_0, 0, 4
    WP2: Stream 2F (Rating Mol)    :a6_1, 4, 6
    WP2: Molecules Showcase        :showcase, a6_1b, 5, 6
    WP3: Stream 3F (Match Display) :a6_2, 6, 8
    WP3: Stream 3G (Voting) CRIT   :crit, a6_3, 6, 9
    WP5: Testing                   :a6_4, 9, 11
```

---

## Milestones

| Unit | Milestone | Verification |
|------|-----------|--------------|
| **1** | shadcn/ui installed | `ls src/components/ui/` has 15+ files |
| **4** | All atoms complete | All 17 atoms in `atoms/` folder |
| **4** | Atoms showcase live | `/showcase/atoms` renders all atoms |
| **6** | All molecules complete | All 21 molecules in `molecules/` folder |
| **6** | Molecules showcase live | `/showcase/molecules` renders all molecules |
| **9** | All organisms complete | All 17 organisms in `organisms/` folder |
| **9.5** | Organisms showcase live | `/showcase/organisms` renders all organisms |
| **10** | Templates updated | ActionWidget promoted, Modal updated |
| **10** | Templates showcase live | `/showcase/templates` renders all templates |
| **11** | Project complete | All tests passing, no violations |

---

## Quick Reference: Task Counts by Phase

| Work Package | Tasks | Showcase | Total | Parallel Streams | Duration (units) |
|--------------|-------|----------|-------|------------------|------------------|
| WP0: Foundation | 2 | 0 | 2 | 1 | 1 |
| WP1: Atoms | 17 | 1 | 18 | 5 | 2 |
| WP2: Molecules | 21 | 1 | 22 | 6 | 2 |
| WP3: Organisms | 17 | 1 | 18 | 7 | 3 |
| WP4: Templates | 3 | 1 | 4 | 1 | 1 |
| WP5: Cleanup | 8 | 0 | 8 | 2 | 2 |
| **Total** | **68** | **4** | **72** | **23** | **11** |

---

## Showcase Route Summary

| Route | Components | Created After |
|-------|------------|---------------|
| `/showcase` | Index (links only) | T1.SC |
| `/showcase/atoms` | 17 atoms (alphabetical) | WP1 |
| `/showcase/molecules` | 21 molecules (alphabetical) | WP2 |
| `/showcase/organisms` | 17 organisms (alphabetical) | WP3 |
| `/showcase/templates` | 6 templates (alphabetical) | WP4 |

**Note**: All showcase routes redirect to `/` in production builds.

---

*Document Version: 1.1*  
*Last Updated: January 2026*  
*Companion Document: `project-plan.md`*
