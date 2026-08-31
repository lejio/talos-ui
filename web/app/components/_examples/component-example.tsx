"use client";

import {
  AppShell,
  Badge,
  Button,
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
  FormField,
  FormFieldInput,
  HeatmapChart,
  IconRail,
  IconRailItem,
  Input,
  PageHeader,
  PaneGrid,
  Panel,
  Sidebar,
  SidebarHeader,
  SidebarItem,
  SidebarNav,
  SplitView,
  StatusChip,
  Textarea,
  TimeSeriesChart,
  TopBar,
  ValueCell,
} from "@talos-ui/ui";
import {
  mockHeatmapPoints,
  mockTimeSeriesData,
  mockTimeSeriesLabels,
} from "../../../lib/mock-chart-data";
import {
  AvatarExample,
  CheckboxExample,
  DialogExample,
  DropdownMenuExample,
  LabelExample,
  ScrollAreaExample,
  SelectExample,
  SeparatorExample,
  TabsExample,
  TooltipExample,
} from "./interactive-examples";

const COMPACT_SHELL = "h-28";
const COMPACT_PANEL_HEADER =
  "[&>div:first-child]:h-6 [&>div:first-child]:px-2 [&>div:first-child]:text-[10px]";
const COMPACT_PANEL_BODY = "p-1.5 text-[10px] leading-tight";

function compactPanelClassName(extra?: string) {
  return [COMPACT_PANEL_HEADER, extra].filter(Boolean).join(" ");
}

export function ComponentExample({
  slug,
  compact = false,
}: {
  slug: string;
  compact?: boolean;
}) {
  const shellHeight = compact ? COMPACT_SHELL : "h-72";
  const sidebarWidth = compact ? "w-24" : "w-44";
  const sidebarFullWidth = compact ? "w-32" : "w-56";

  switch (slug) {
    case "button":
      return compact ? (
        <div className="flex flex-wrap gap-2">
          <Button size="sm">Save</Button>
          <Button size="sm" variant="outline">
            Cancel
          </Button>
        </div>
      ) : (
        <div className="flex flex-wrap gap-3">
          <Button>Save changes</Button>
          <Button variant="secondary">Duplicate</Button>
          <Button variant="outline">Cancel</Button>
          <Button variant="ghost">More</Button>
          <Button variant="danger">Delete</Button>
        </div>
      );
    case "input":
      return (
        <Input
          className={compact ? "max-w-xs" : "max-w-sm"}
          type="email"
          placeholder="name@company.com"
        />
      );
    case "textarea":
      return (
        <Textarea
          className={compact ? "max-w-xs" : "max-w-md"}
          placeholder="Add a short run note…"
        />
      );
    case "label":
      return <LabelExample />;
    case "checkbox":
      return <CheckboxExample />;
    case "select":
      return <SelectExample />;
    case "dialog":
      return <DialogExample />;
    case "dropdown-menu":
      return <DropdownMenuExample />;
    case "tooltip":
      return <TooltipExample />;
    case "tabs":
      return <TabsExample />;
    case "badge":
      return compact ? (
        <div className="flex flex-wrap gap-2">
          <Badge>Active</Badge>
          <Badge variant="outline">Draft</Badge>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          <Badge>Active</Badge>
          <Badge variant="secondary">In review</Badge>
          <Badge variant="outline">Draft</Badge>
        </div>
      );
    case "separator":
      return <SeparatorExample />;
    case "avatar":
      return <AvatarExample />;
    case "scroll-area":
      return <ScrollAreaExample />;
    case "app-shell":
      return (
        <AppShell
          className={`${shellHeight} min-h-0 w-full overflow-hidden border border-[var(--border)]`}
          sidebar={
            <Sidebar className={sidebarWidth}>
              <SidebarHeader className={compact ? "px-2 py-1.5 text-[10px]" : undefined}>
                Talos
              </SidebarHeader>
              <SidebarNav>
                <SidebarItem active className={compact ? "px-2 py-1 text-[10px]" : undefined}>
                  Runs
                </SidebarItem>
                {!compact && <SidebarItem>Events</SidebarItem>}
              </SidebarNav>
            </Sidebar>
          }
        >
          <TopBar className={compact ? "h-7 px-2" : undefined}>
            <span className={compact ? "text-[10px]" : "text-sm"}>Workspace / Core</span>
            <Button size="sm" className={compact ? "h-5 px-1.5 text-[10px]" : undefined}>
              Share
            </Button>
          </TopBar>
          <div
            className={
              compact
                ? "p-1.5 text-[10px] leading-tight text-[var(--muted-foreground)]"
                : "p-3 text-xs text-[var(--muted-foreground)] sm:p-5 sm:text-sm"
            }
          >
            App shell with sidebar navigation and a dense top bar.
          </div>
        </AppShell>
      );
    case "sidebar":
      return (
        <Sidebar className={`${shellHeight} ${sidebarFullWidth} border border-[var(--border)]`}>
          <SidebarHeader className={compact ? "h-8 px-2 text-[10px]" : undefined}>
            Talos
          </SidebarHeader>
          <SidebarNav>
            <SidebarItem active className={compact ? "px-2 py-1 text-[10px]" : undefined}>
              Runs
            </SidebarItem>
            <SidebarItem className={compact ? "px-2 py-1 text-[10px]" : undefined}>
              Events
            </SidebarItem>
            {!compact && <SidebarItem>Files</SidebarItem>}
          </SidebarNav>
        </Sidebar>
      );
    case "top-bar":
      return (
        <TopBar className={`w-full border border-[var(--border)] ${compact ? "h-7 px-2" : ""}`}>
          <span className={compact ? "text-[10px]" : "text-sm"}>Hot laps / Corvette</span>
          <Button size="sm" className={compact ? "h-5 px-1.5 text-[10px]" : undefined}>
            Share
          </Button>
        </TopBar>
      );
    case "page-header":
      return (
        <div className="w-full border border-[var(--border)] bg-[var(--surface)]">
          <PageHeader
            title="Runs"
            description={
              compact ? undefined : "Track campaigns and recent decisions."
            }
            actions={<Button size={compact ? "sm" : "md"}>New run</Button>}
            className={compact ? "gap-2 px-3 py-2 [&_h1]:text-sm" : undefined}
          />
        </div>
      );
    case "panel":
      return (
        <Panel
          title="Channel notes"
          className={compact ? `w-full ${compactPanelClassName()}` : "w-full max-w-lg"}
          bodyClassName={compact ? COMPACT_PANEL_BODY : undefined}
        >
          <p
            className={
              compact
                ? "text-[var(--muted-foreground)]"
                : "text-sm leading-6 text-[var(--muted-foreground)]"
            }
          >
            {compact
              ? "Capture decisions and next steps."
              : "Capture decisions, constraints, and next steps in one composed surface."}
          </p>
        </Panel>
      );
    case "split-view":
      return (
        <SplitView
          className={`${shellHeight} w-full gap-1 border border-[var(--border)] ${compact ? "p-1" : "p-4"}`}
          primaryClassName="w-[38%]"
          primary={
            <Panel
              title="Runs"
              className={compact ? compactPanelClassName() : undefined}
              bodyClassName={compact ? COMPACT_PANEL_BODY : undefined}
            >
              Rolex 24
              {!compact && (
                <>
                  <br />
                  Qualifying
                  <br />
                  Endurance
                </>
              )}
            </Panel>
          }
          secondary={
            <Panel
              title="Rolex 24"
              className={compact ? compactPanelClassName() : undefined}
              bodyClassName={compact ? COMPACT_PANEL_BODY : undefined}
            >
              {compact ? (
                <span className="text-[var(--muted-foreground)]">Working pane.</span>
              ) : (
                <p className="text-xs text-[var(--muted-foreground)] sm:text-sm">
                  The selected run opens in the larger working pane.
                </p>
              )}
            </Panel>
          }
        />
      );
    case "icon-rail":
      return (
        <IconRail className={`${shellHeight} border border-[var(--border)]`}>
          <IconRailItem
            active
            aria-label="Workbook"
            className={compact ? "text-xs" : undefined}
          >
            ▦
          </IconRailItem>
          <IconRailItem aria-label="Devices" className={compact ? "text-xs" : undefined}>
            ▣
          </IconRailItem>
          {!compact && <IconRailItem aria-label="Settings">⚙</IconRailItem>}
        </IconRail>
      );
    case "pane-grid":
      return (
        <PaneGrid
          columns={2}
          rows={2}
          className={`${shellHeight} w-full border border-[var(--border)]`}
        >
          <Panel
            title="Geo"
            className={
              compact
                ? compactPanelClassName("border-0 border-r border-b border-[var(--border)]")
                : "border-0 border-r border-b border-[var(--border)]"
            }
            bodyClassName={compact ? COMPACT_PANEL_BODY : undefined}
          >
            Map
          </Panel>
          <Panel
            title="Values"
            className={
              compact
                ? compactPanelClassName("border-0 border-b border-[var(--border)]")
                : "border-0 border-b border-[var(--border)]"
            }
            bodyClassName={compact ? COMPACT_PANEL_BODY : undefined}
          >
            Metrics
          </Panel>
          <Panel
            title="Video"
            className={
              compact
                ? compactPanelClassName("border-0 border-r border-[var(--border)]")
                : "border-0 border-r border-[var(--border)]"
            }
            bodyClassName={compact ? COMPACT_PANEL_BODY : undefined}
          >
            Feed
          </Panel>
          <Panel
            title="Plot"
            className={compact ? compactPanelClassName("border-0") : "border-0"}
            bodyClassName={compact ? COMPACT_PANEL_BODY : undefined}
          >
            Series
          </Panel>
        </PaneGrid>
      );
    case "value-cell":
      return (
        <div className="grid w-full max-w-md grid-cols-2 border border-[var(--border)]">
          <ValueCell label="engine_rpm" value="9421" tint="success" />
          <ValueCell label="speed_kph" value="186.4" tint="info" />
        </div>
      );
    case "status-chip":
      return compact ? (
        <div className="flex flex-wrap gap-2">
          <StatusChip tone="live" pulse>
            Live
          </StatusChip>
          <StatusChip tone="success">Done</StatusChip>
          <StatusChip tone="neutral">30s</StatusChip>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          <StatusChip tone="live" pulse>
            Live
          </StatusChip>
          <StatusChip tone="success">Done</StatusChip>
          <StatusChip tone="neutral">30s</StatusChip>
          <StatusChip tone="warning">Backfill</StatusChip>
          <StatusChip tone="beta">Beta</StatusChip>
        </div>
      );
    case "data-table":
      return (
        <div
          className={`w-full border border-[var(--border)] bg-[var(--surface)] ${compact ? "max-w-full text-[10px]" : "max-w-lg"}`}
        >
          <DataTable>
            <DataTableHeader>
              <DataTableRow>
                <DataTableHead className={compact ? "h-7 px-2" : undefined}>
                  Channel
                </DataTableHead>
                <DataTableHead className={compact ? "h-7 px-2" : undefined}>
                  Value
                </DataTableHead>
              </DataTableRow>
            </DataTableHeader>
            <DataTableBody>
              <DataTableRow>
                <DataTableCell mono className={compact ? "px-2 py-1" : undefined}>
                  engine_rpm
                </DataTableCell>
                <DataTableCell mono className={compact ? "px-2 py-1" : undefined}>
                  9421.0
                </DataTableCell>
              </DataTableRow>
              {!compact && (
                <DataTableRow>
                  <DataTableCell mono>throttle_pct</DataTableCell>
                  <DataTableCell mono>72.1</DataTableCell>
                </DataTableRow>
              )}
            </DataTableBody>
          </DataTable>
        </div>
      );
    case "form-field":
      return compact ? (
        <div className="w-full max-w-xs">
          <FormField label="Sample rate">
            <FormFieldInput defaultValue="1000 Hz" />
          </FormField>
        </div>
      ) : (
        <div className="w-full max-w-xs space-y-2">
          <FormField label="Device name">
            <FormFieldInput defaultValue="LabJack T7" />
          </FormField>
          <FormField label="Sample rate">
            <FormFieldInput defaultValue="1000 Hz" />
          </FormField>
        </div>
      );
    case "time-series-chart":
      return (
        <div className={compact ? "w-full" : "w-full max-w-2xl"}>
          <TimeSeriesChart
            data={mockTimeSeriesData()}
            series={mockTimeSeriesLabels}
            height={compact ? 88 : 200}
            showControls={!compact}
            showHoverCard={!compact}
          />
        </div>
      );
    case "heatmap-chart":
      return (
        <div className={compact ? "w-full" : "w-full max-w-2xl"}>
          <HeatmapChart
            points={mockHeatmapPoints()}
            xBinSize={5000}
            yBinSize={5}
            height={compact ? 88 : 200}
            showControls={!compact}
            showHoverCard={!compact}
          />
        </div>
      );
    default:
      return null;
  }
}
