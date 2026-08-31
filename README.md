# Talos UI

Light industrial React design system inspired by Nominal Core — dense workbooks, hairline panels, status-driven color. Sibling library to [Minotaur UI](../minotaur-ui) (Harvey editorial).

**Typography:** [Switzer](https://www.fontshare.com/fonts/switzer) (Fontshare) + JetBrains Mono. Fontshare fonts are free for personal and commercial use; Closed Source families remain under the [ITF Free Font License](https://www.fontshare.com/licenses/itf-ffl) (use/embed freely; don’t redistribute the font binaries).

## Monorepo

| Path | Package | Role |
| --- | --- | --- |
| `packages/ui` | `@talos-ui/ui` | Publishable component library |
| `packages/typescript-config` | `@talos-ui/typescript-config` | Shared TS configs |
| `packages/eslint-config` | `@talos-ui/eslint-config` | Shared ESLint flat config |
| `web` | docs site | Component docs + marketing lattice (:3000) |
| `demo` | workbook demo | Live Nominal-style shell (:3001) |

## Getting started

```bash
pnpm install
pnpm dev
```

```bash
pnpm build
pnpm test
```

## Components

**Shared with Minotaur:** Button, Input, Textarea, Label, Checkbox, Select, Dialog, DropdownMenu, Tooltip, Tabs, Badge, Separator, Avatar, ScrollArea, AppShell, Sidebar, TopBar, PageHeader, Panel, SplitView

**Talos workbook:** IconRail, PaneGrid, ValueCell, StatusChip, DataTable, FormField

Browse `/components` for live examples of every primitive.

## Using in your app

```css
@import "tailwindcss";
@import "@talos-ui/ui/styles.css";

@source "../node_modules/@talos-ui/ui/dist";
```

```tsx
import { AppShell, IconRail, Panel, PaneGrid, ValueCell, StatusChip } from "@talos-ui/ui";
```

## License

MIT for this repository’s code. Third-party fonts keep their own licenses.
# talos-ui
