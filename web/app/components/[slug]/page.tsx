import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { componentDocs } from "../../../lib/component-docs";
import { ComponentExample } from "../_examples/component-example";
import { GraphInteractionDocs } from "../_docs/graph-interaction-docs";

const snippets: Record<string, string> = {
  button: `<Button>Save changes</Button>
<Button variant="outline">Cancel</Button>`,
  input: `<Input type="email" placeholder="name@company.com" />`,
  textarea: `<Textarea placeholder="Add a short run note…" />`,
  label: `<Label htmlFor="device-name">Device name</Label>
<Input id="device-name" />`,
  checkbox: `<Checkbox id="enable" defaultChecked />
<Label htmlFor="enable">Enable channel</Label>`,
  select: `<Select defaultValue="10v">
  <SelectTrigger><SelectValue /></SelectTrigger>
  <SelectContent>
    <SelectItem value="10v">±10 V</SelectItem>
  </SelectContent>
</Select>`,
  dialog: `<Dialog>
  <DialogTrigger asChild><Button>Open dialog</Button></DialogTrigger>
  <DialogContent>
    <DialogTitle>Stop streaming?</DialogTitle>
  </DialogContent>
</Dialog>`,
  "dropdown-menu": `<DropdownMenu>
  <DropdownMenuTrigger asChild><Button>Actions</Button></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Duplicate</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
  tooltip: `<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild><Button>Hover me</Button></TooltipTrigger>
    <TooltipContent>Live within 30s</TooltipContent>
  </Tooltip>
</TooltipProvider>`,
  tabs: `<Tabs defaultValue="channels">
  <TabsList>
    <TabsTrigger value="channels">Channels</TabsTrigger>
  </TabsList>
  <TabsContent value="channels">Stream list</TabsContent>
</Tabs>`,
  badge: `<Badge>Active</Badge>
<Badge variant="outline">Draft</Badge>`,
  separator: `<div>
  <p>Run brief</p>
  <Separator />
  <p>Three operators watching.</p>
</div>`,
  avatar: `<Avatar>
  <AvatarFallback>AM</AvatarFallback>
</Avatar>`,
  "scroll-area": `<ScrollArea className="h-40">
  <div className="space-y-4 p-4">{content}</div>
</ScrollArea>`,
  "app-shell": `<AppShell sidebar={<Sidebar>…</Sidebar>}>
  <TopBar>Workspace</TopBar>
  <main>Workbook content</main>
</AppShell>`,
  sidebar: `<Sidebar>
  <SidebarHeader>Talos</SidebarHeader>
  <SidebarNav>
    <SidebarItem active>Runs</SidebarItem>
  </SidebarNav>
</Sidebar>`,
  "top-bar": `<TopBar>
  <span>Hot laps / Corvette</span>
  <Button size="sm">Share</Button>
</TopBar>`,
  "page-header": `<PageHeader
  title="Runs"
  description="Recent test campaigns."
  actions={<Button>New run</Button>}
/>`,
  panel: `<Panel title="Channel notes">
  <p>Capture constraints and next steps.</p>
</Panel>`,
  "split-view": `<SplitView
  primary={<Panel title="Runs">…</Panel>}
  secondary={<Panel title="Details">…</Panel>}
/>`,
  "icon-rail": `<IconRail>
  <IconRailItem active aria-label="Workbook">…</IconRailItem>
</IconRail>`,
  "pane-grid": `<PaneGrid columns={2} rows={2}>
  <Panel title="Geo">…</Panel>
  <Panel title="Values">…</Panel>
</PaneGrid>`,
  "value-cell": `<ValueCell label="engine_rpm" value="9421" tint="success" />`,
  "status-chip": `<StatusChip tone="live" pulse>Live</StatusChip>
<StatusChip tone="neutral">30s</StatusChip>`,
  "data-table": `<DataTable>
  <DataTableHeader>…</DataTableHeader>
  <DataTableBody>…</DataTableBody>
</DataTable>`,
  "form-field": `<FormField label="Sample rate">
  <FormFieldInput defaultValue="1000 Hz" />
</FormField>`,
  "time-series-chart": `import { TimeSeriesChart } from "@talos-ui/ui";

const data = [timestamps, throttle, speed, gear];
const series = [
  { label: "throttle_pct" },
  { label: "vehicle_speed_kph" },
  { label: "gear", stroke: "#7c3aed" },
];

<TimeSeriesChart
  data={data}
  series={series}
  height={240}
  showControls
  showHoverCard
/>`,
  "heatmap-chart": `import { HeatmapChart } from "@talos-ui/ui";

<HeatmapChart
  points={samples}
  xBinSize={5000}
  yBinSize={5}
  xScale="time"
  height={240}
  showControls
  showHoverCard
/>`,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return componentDocs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const component = componentDocs.find((entry) => entry.slug === slug);

  return component
    ? {
        title: `${component.title} — Talos UI`,
        description: component.description,
      }
    : {};
}

function groupLabel(group: (typeof componentDocs)[number]["group"]) {
  if (group === "workbook") return "Workbook";
  if (group === "graphs") return "Graphs";
  return "Shared";
}

export default async function ComponentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const component = componentDocs.find((entry) => entry.slug === slug);

  if (!component) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-12 sm:py-16">
      <Link
        href="/components"
        className="text-sm text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
      >
        ← All components
      </Link>

      <header className="mt-10 max-w-2xl border-b border-[var(--border)] pb-10">
        <p className="label-caps mb-3">
          {groupLabel(component.group)} · Component
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
          {component.title}
        </h1>
        <p className="mt-4 text-base leading-7 text-[var(--muted-foreground)]">
          {component.description}
        </p>
      </header>

      <section className="mt-12">
        <p className="label-caps mb-4">Live example</p>
        <div className="flex min-h-64 items-center justify-center overflow-hidden border border-[var(--border)] bg-[var(--muted)]/40 p-6 sm:p-10">
          <ComponentExample slug={slug} />
        </div>
      </section>

      <section className="mt-10">
        <p className="label-caps mb-4">Props &amp; variants</p>
        <dl className="divide-y divide-[var(--border)] border border-[var(--border)] bg-[var(--surface)]">
          <div className="grid gap-1 p-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
            <dt className="text-sm font-medium text-[var(--foreground)]">Props</dt>
            <dd className="text-sm leading-6 text-[var(--muted-foreground)]">
              {component.props}
            </dd>
          </div>
          <div className="grid gap-1 p-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
            <dt className="text-sm font-medium text-[var(--foreground)]">Variants</dt>
            <dd className="text-sm leading-6 text-[var(--muted-foreground)]">
              {component.variants ?? "No custom variants; use the component’s standard props."}
            </dd>
          </div>
        </dl>
      </section>

      <section className="mt-10">
        <p className="label-caps mb-4">Usage</p>
        <pre className="overflow-x-auto border border-[var(--border-strong)] bg-[var(--accent)] p-5 font-[family-name:var(--font-mono)] text-xs leading-6 text-[var(--accent-foreground)]">
          <code>{snippets[slug]}</code>
        </pre>
      </section>

      <GraphInteractionDocs slug={slug} />
    </main>
  );
}
