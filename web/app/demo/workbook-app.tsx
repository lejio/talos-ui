"use client";

import { useState } from "react";
import {
  AppShell,
  Button,
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
  FormField,
  FormFieldInput,
  IconRail,
  IconRailItem,
  IconWell,
  PaneGrid,
  Panel,
  Sidebar,
  SidebarHeader,
  SidebarItem,
  SidebarNav,
  StatusChip,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TopBar,
  ValueCell,
} from "@talos-ui/ui";

const channels = [
  { id: "ch_01", name: "engine_rpm", value: "9421.0" },
  { id: "ch_02", name: "vehicle_speed_kph", value: "186.4" },
  { id: "ch_03", name: "throttle_pct", value: "72.1" },
  { id: "ch_04", name: "gear", value: "5" },
  { id: "ch_05", name: "tire_temp_fl_c", value: "94.2" },
  { id: "ch_06", name: "brake_pressure", value: "12.8" },
];

const metrics = [
  { label: "gear", value: "5", tint: "muted" as const },
  { label: "engine_rpm", value: "9421", tint: "success" as const },
  { label: "vehicle_speed_kph", value: "186.4", tint: "none" as const },
  { label: "throttle_pct", value: "72", unit: "%", tint: "info" as const },
  { label: "tire_temp_fl_c", value: "94.2", tint: "none" as const },
  { label: "brake_pressure", value: "12.8", tint: "muted" as const },
];

function RailIcon({ d }: { d: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d={d} stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export function WorkbookApp() {
  const [rail, setRail] = useState("workbook");
  const [nav, setNav] = useState("Runs");

  return (
    <AppShell
      className="h-screen min-h-0 overflow-hidden"
      rail={
        <IconRail aria-label="Primary navigation">
          <IconRailItem
            active={rail === "workbook"}
            aria-label="Workbook"
            onClick={() => setRail("workbook")}
          >
            <RailIcon d="M2 3h5v5H2V3zm7 0h5v5H9V3zM2 10h5v5H2v-5zm7 0h5v5H9v-5z" />
          </IconRailItem>
          <IconRailItem
            active={rail === "devices"}
            aria-label="Devices"
            onClick={() => setRail("devices")}
          >
            <RailIcon d="M3 4h10v8H3V4zm2 10h6" />
          </IconRailItem>
          <IconRailItem
            active={rail === "settings"}
            aria-label="Settings"
            onClick={() => setRail("settings")}
          >
            <RailIcon d="M8 3v2M8 11v2M3 8h2M11 8h2M4.5 4.5l1.4 1.4M10.1 10.1l1.4 1.4M4.5 11.5l1.4-1.4M10.1 5.9l1.4-1.4" />
          </IconRailItem>
        </IconRail>
      }
      sidebar={
        <Sidebar>
          <SidebarHeader>
            <IconWell>
              <span className="text-[0.65rem] font-bold">T</span>
            </IconWell>
            Talos
            <StatusChip tone="beta" className="ml-auto">
              Beta
            </StatusChip>
          </SidebarHeader>
          <SidebarNav aria-label="Workspace">
            {(["Runs", "Events", "Files"] as const).map((item) => (
              <SidebarItem
                key={item}
                active={nav === item}
                onClick={() => setNav(item)}
              >
                <IconWell className="size-6">
                  <span className="text-[0.55rem]">{item[0]}</span>
                </IconWell>
                {item}
              </SidebarItem>
            ))}
          </SidebarNav>
          <div className="space-y-2 border-t border-[var(--border)] p-3">
            <FormField label="Device name">
              <FormFieldInput defaultValue="LabJack T7" />
            </FormField>
            <FormField label="Sample rate">
              <FormFieldInput defaultValue="1000 Hz" />
            </FormField>
            <Button variant="outline" className="w-full uppercase tracking-wide" size="sm">
              Stop streaming
            </Button>
          </div>
        </Sidebar>
      }
    >
      <TopBar>
        <div className="flex min-w-0 items-center gap-2">
          <p className="truncate text-sm font-semibold">
            Hot laps / [NO.3] Corvette Z06 GT3.R
          </p>
          <StatusChip tone="live" pulse>
            Live
          </StatusChip>
          <StatusChip tone="neutral">30s</StatusChip>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm">
            Share
          </Button>
          <Button size="sm">Add panel</Button>
        </div>
      </TopBar>

      <PaneGrid columns={2} rows={2} className="min-h-0 flex-1 border-b border-[var(--border)]">
        <Panel
          title="Geo"
          bodyClassName="p-0"
          className="border-0 border-r border-b border-[var(--border)]"
        >
          <div className="flex h-full min-h-[12rem] items-center justify-center bg-[var(--muted)]/40 p-4">
            <div className="text-center">
              <p className="label-caps mb-2">Map stub</p>
              <p className="font-[family-name:var(--font-mono)] text-xs text-[var(--muted-foreground)]">
                29.185° N · 81.070° W
              </p>
              <p className="mt-3 text-sm font-semibold tabular-nums">186.4 kph</p>
            </div>
          </div>
        </Panel>

        <Panel
          title="Value table"
          bodyClassName="p-0"
          className="border-0 border-b border-[var(--border)]"
        >
          <div className="grid grid-cols-3 gap-0 p-0">
            {metrics.map((m) => (
              <ValueCell
                key={m.label}
                label={m.label}
                value={m.value}
                unit={m.unit}
                tint={m.tint}
                className="border-0 border-r border-b border-[var(--border)] last:border-r-0"
              />
            ))}
          </div>
        </Panel>

        <Panel
          title="Video"
          bodyClassName="p-0"
          className="border-0 border-r border-[var(--border)]"
        >
          <div className="flex h-full min-h-[10rem] items-center justify-center bg-[#1a1a1a] text-[var(--muted-foreground)]">
            <p className="label-caps text-white/50">Cockpit feed stub</p>
          </div>
        </Panel>

        <Panel title="Time series · last 30s" bodyClassName="p-0" className="border-0">
          <div className="flex h-full min-h-[10rem] flex-col p-3">
            <div className="mb-2 flex gap-3 font-[family-name:var(--font-mono)] text-[0.65rem]">
              <span className="text-[var(--warning)]">throttle_pct</span>
              <span className="text-[var(--info)]">vehicle_speed_kph</span>
              <span className="text-purple-600">gear</span>
            </div>
            <svg viewBox="0 0 400 120" className="h-full w-full flex-1" aria-hidden>
              <polyline
                fill="none"
                stroke="var(--warning)"
                strokeWidth="1.5"
                points="0,80 40,40 80,50 120,30 160,55 200,25 240,45 280,20 320,50 360,35 400,60"
              />
              <polyline
                fill="none"
                stroke="var(--info)"
                strokeWidth="1.5"
                points="0,90 40,70 80,75 120,60 160,65 200,50 240,55 280,40 320,48 360,42 400,55"
              />
              <polyline
                fill="none"
                stroke="#7c3aed"
                strokeWidth="1.5"
                points="0,100 80,100 80,70 160,70 160,50 240,50 240,40 320,40 320,30 400,30"
              />
            </svg>
          </div>
        </Panel>
      </PaneGrid>

      <Tabs defaultValue="channels" className="shrink-0 border-t-0">
        <div className="border-t border-[var(--border)] bg-[var(--surface)] px-3">
          <TabsList className="h-9 bg-transparent p-0">
            <TabsTrigger value="channels" className="rounded-none text-xs">
              Channel table
            </TabsTrigger>
            <TabsTrigger value="events" className="rounded-none text-xs">
              Events
            </TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="channels" className="m-0 max-h-40 overflow-auto bg-[var(--surface)]">
          <DataTable>
            <DataTableHeader>
              <DataTableRow>
                <DataTableHead>Stream ID</DataTableHead>
                <DataTableHead>Channel</DataTableHead>
                <DataTableHead>Value</DataTableHead>
              </DataTableRow>
            </DataTableHeader>
            <DataTableBody>
              {channels.map((row) => (
                <DataTableRow key={row.id}>
                  <DataTableCell mono>{row.id}</DataTableCell>
                  <DataTableCell mono>{row.name}</DataTableCell>
                  <DataTableCell mono>{row.value}</DataTableCell>
                </DataTableRow>
              ))}
            </DataTableBody>
          </DataTable>
        </TabsContent>
        <TabsContent value="events" className="m-0 px-3 py-4 text-sm text-[var(--muted-foreground)]">
          No events in the selected window.
        </TabsContent>
      </Tabs>
    </AppShell>
  );
}
