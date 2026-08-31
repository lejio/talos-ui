# Talos UI — Design Spec

**Date:** 2026-08-30  
**Status:** Approved for implementation  
**Repo:** `~/Developer/Workspace/Projects/talos-ui`

## Goal

Build **Talos UI**: a React design system and component library inspired by Nominal Core’s light industrial / workbook aesthetic, delivered as:

1. A publishable React component library (`@talos-ui/ui`)
2. A Next.js docs app (`web`) and product-shell demo (`demo`)

Sibling to Minotaur UI (Harvey editorial). Talos is the instrument: dense panels, hairline chrome, status-driven color.

## Non-goals (v1)

- Dark mode polish
- Storybook
- Real telemetry / backends (demo uses static mock data)
- Full chart/map libraries (stubs only in demo)
- Automated npm publish pipeline
- Editorial serif marketing system (Minotaur owns that)

## Architecture

```
talos-ui/
├── demo/                 # Next workbook shell (:3001)
├── web/                  # Next docs (:3000)
├── packages/
│   ├── ui/               # @talos-ui/ui
│   ├── typescript-config/
│   └── eslint-config/
├── docs/superpowers/specs/
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

**Stack:** TypeScript, Radix UI, Tailwind CSS v4, CVA, tsup ESM, pnpm + Turborepo.

## Visual language

### Personality

Industrial precision — mission-control workbook. Cool gray canvas, white panels, hairline borders, near-zero radius. Color only for status and data visualization.

### Color (light)

| Token | Role |
| --- | --- |
| `--background` | Cool gray canvas `#f4f4f5` |
| `--surface` | White panels |
| `--border` | Hairline `#e2e2e5` |
| `--border-strong` | Black rules (marketing / strong outline) |
| `--accent` | Ink black chrome actions |
| `--success` / `--danger` / `--warning` / `--plot` / `--beta` | Status + viz only |

### Typography

- **UI / metrics:** [Switzer](https://www.fontshare.com/fonts/switzer) (Fontshare — free personal & commercial; ITF FFL closed source — do not redistribute font files)
- **Technical / data:** JetBrains Mono (OFL) — channel IDs, timestamps, section caps

### Shape & density

- Radius ~0–2px
- Panel grid tiling; icon rail + optional side nav
- Dense padding; big numeric `ValueCell`s

## v1 components

**Shared (Minotaur parity):** `Button`, `Input`, `Textarea`, `Label`, `Checkbox`, `Select*`, `Dialog*`, `DropdownMenu*`, `Tooltip*`, `Tabs*`, `Badge`, `Separator`, `Avatar*`, `ScrollArea*`, `AppShell`, `Sidebar*`, `TopBar`, `PageHeader`, `Panel`, `SplitView`

**Workbook (Talos):** `IconRail`, `IconRailItem`, `IconWell`, `PaneGrid`, `ValueCell`, `StatusChip`, `DataTable*`, `FormField`, `FormFieldInput`

## Consumer DX

```tsx
import "@talos-ui/ui/styles.css";
import { AppShell, Panel, ValueCell, StatusChip } from "@talos-ui/ui";
```
