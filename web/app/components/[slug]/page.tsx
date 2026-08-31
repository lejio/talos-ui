import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
  TopBar,
  ValueCell,
} from "@talos-ui/ui";
import { componentDocs } from "../../../lib/component-docs";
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
} from "../_examples/interactive-examples";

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

function ComponentExample({ slug }: { slug: string }) {
  switch (slug) {
    case "button":
      return (
        <div className="flex flex-wrap gap-3">
          <Button>Save changes</Button>
          <Button variant="secondary">Duplicate</Button>
          <Button variant="outline">Cancel</Button>
          <Button variant="ghost">More</Button>
          <Button variant="danger">Delete</Button>
        </div>
      );
    case "input":
      return <Input className="max-w-sm" type="email" placeholder="name@company.com" />;
    case "textarea":
      return <Textarea className="max-w-md" placeholder="Add a short run note…" />;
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
      return (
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
          className="h-72 min-h-0 w-full overflow-hidden border border-[var(--border)]"
          sidebar={
            <Sidebar className="w-44">
              <SidebarHeader>Talos</SidebarHeader>
              <SidebarNav>
                <SidebarItem active>Runs</SidebarItem>
                <SidebarItem>Events</SidebarItem>
              </SidebarNav>
            </Sidebar>
          }
        >
          <TopBar>
            <span className="text-sm">Workspace / Core</span>
            <Button size="sm">Share</Button>
          </TopBar>
          <div className="p-5 text-sm text-[var(--muted-foreground)]">
            Shared shell layout — same composition pattern as Minotaur.
          </div>
        </AppShell>
      );
    case "sidebar":
      return (
        <Sidebar className="h-72 w-56 border border-[var(--border)]">
          <SidebarHeader>Talos</SidebarHeader>
          <SidebarNav>
            <SidebarItem active>Runs</SidebarItem>
            <SidebarItem>Events</SidebarItem>
            <SidebarItem>Files</SidebarItem>
          </SidebarNav>
        </Sidebar>
      );
    case "top-bar":
      return (
        <TopBar className="w-full border border-[var(--border)]">
          <span className="text-sm">Hot laps / Corvette</span>
          <Button size="sm">Share</Button>
        </TopBar>
      );
    case "page-header":
      return (
        <div className="w-full border border-[var(--border)] bg-[var(--surface)]">
          <PageHeader
            title="Runs"
            description="Track campaigns and recent decisions."
            actions={<Button>New run</Button>}
          />
        </div>
      );
    case "panel":
      return (
        <Panel title="Channel notes" className="w-full max-w-lg">
          <p className="text-sm leading-6 text-[var(--muted-foreground)]">
            Capture decisions, constraints, and next steps in one composed surface.
          </p>
        </Panel>
      );
    case "split-view":
      return (
        <SplitView
          className="h-72 w-full border border-[var(--border)]"
          primaryClassName="w-[38%]"
          primary={
            <Panel title="Runs">
              Rolex 24
              <br />
              Qualifying
              <br />
              Endurance
            </Panel>
          }
          secondary={
            <Panel title="Rolex 24">
              <p className="text-sm text-[var(--muted-foreground)]">
                The selected run opens in the larger working pane.
              </p>
            </Panel>
          }
        />
      );
    case "icon-rail":
      return (
        <IconRail className="h-72 border border-[var(--border)]">
          <IconRailItem active aria-label="Workbook">
            ▦
          </IconRailItem>
          <IconRailItem aria-label="Devices">▣</IconRailItem>
          <IconRailItem aria-label="Settings">⚙</IconRailItem>
        </IconRail>
      );
    case "pane-grid":
      return (
        <PaneGrid
          columns={2}
          rows={2}
          className="h-72 w-full border border-[var(--border)]"
        >
          <Panel title="Geo" className="border-0 border-r border-b border-[var(--border)]">
            Map
          </Panel>
          <Panel title="Values" className="border-0 border-b border-[var(--border)]">
            Metrics
          </Panel>
          <Panel title="Video" className="border-0 border-r border-[var(--border)]">
            Feed
          </Panel>
          <Panel title="Plot" className="border-0">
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
      return (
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
        <div className="w-full max-w-lg border border-[var(--border)] bg-[var(--surface)]">
          <DataTable>
            <DataTableHeader>
              <DataTableRow>
                <DataTableHead>Channel</DataTableHead>
                <DataTableHead>Value</DataTableHead>
              </DataTableRow>
            </DataTableHeader>
            <DataTableBody>
              <DataTableRow>
                <DataTableCell mono>engine_rpm</DataTableCell>
                <DataTableCell mono>9421.0</DataTableCell>
              </DataTableRow>
              <DataTableRow>
                <DataTableCell mono>throttle_pct</DataTableCell>
                <DataTableCell mono>72.1</DataTableCell>
              </DataTableRow>
            </DataTableBody>
          </DataTable>
        </div>
      );
    case "form-field":
      return (
        <div className="w-full max-w-xs space-y-2">
          <FormField label="Device name">
            <FormFieldInput defaultValue="LabJack T7" />
          </FormField>
          <FormField label="Sample rate">
            <FormFieldInput defaultValue="1000 Hz" />
          </FormField>
        </div>
      );
    default:
      return null;
  }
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
          {component.group === "workbook" ? "Workbook" : "Shared"} · Component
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
    </main>
  );
}
