export type ComponentDoc = {
  slug: string;
  title: string;
  description: string;
  props: string;
  variants?: string;
  group: "shared" | "workbook" | "graphs";
};

/** Shared set mirrors Minotaur UI; workbook group is Talos-specific. */
export const componentDocs: ComponentDoc[] = [
  {
    slug: "button",
    title: "Button",
    description: "Primary actions and quiet alternatives.",
    props: "Native button props, plus asChild, variant, size, and className.",
    variants: "default, secondary, outline, ghost, danger · sizes: sm, md, lg",
    group: "shared",
  },
  {
    slug: "input",
    title: "Input",
    description: "Single-line text fields.",
    props: "All native input props, including type, disabled, placeholder, and className.",
    group: "shared",
  },
  {
    slug: "textarea",
    title: "Textarea",
    description: "Multi-line text entry.",
    props: "All native textarea props, including rows, disabled, placeholder, and className.",
    group: "shared",
  },
  {
    slug: "label",
    title: "Label",
    description: "Accessible field labels.",
    props: "Radix Label props, including htmlFor, children, and className.",
    group: "shared",
  },
  {
    slug: "checkbox",
    title: "Checkbox",
    description: "Binary choices.",
    props:
      "Radix Checkbox root props, including checked, defaultChecked, disabled, and onCheckedChange.",
    group: "shared",
  },
  {
    slug: "select",
    title: "Select",
    description: "Single option menus.",
    props:
      "Compose Select with SelectTrigger, SelectValue, SelectContent, and SelectItem; root accepts value, defaultValue, disabled, and onValueChange.",
    group: "shared",
  },
  {
    slug: "dialog",
    title: "Dialog",
    description: "Focused modal tasks.",
    props:
      "Compose Dialog with trigger, content, title, description, and close; root accepts open, defaultOpen, modal, and onOpenChange.",
    group: "shared",
  },
  {
    slug: "dropdown-menu",
    title: "Dropdown Menu",
    description: "Contextual actions.",
    props:
      "Compose root, trigger, content, item, separator, and label; root supports open, defaultOpen, and onOpenChange.",
    group: "shared",
  },
  {
    slug: "tooltip",
    title: "Tooltip",
    description: "Short hover hints.",
    props:
      "Wrap Tooltip in TooltipProvider and compose trigger/content; supports open, defaultOpen, delayDuration, and onOpenChange.",
    group: "shared",
  },
  {
    slug: "tabs",
    title: "Tabs",
    description: "Section switching.",
    props:
      "Compose TabsList, TabsTrigger, and TabsContent; root accepts value, defaultValue, orientation, and onValueChange.",
    group: "shared",
  },
  {
    slug: "badge",
    title: "Badge",
    description: "Compact status labels.",
    props: "Native span props, plus variant and className.",
    variants: "default, secondary, outline",
    group: "shared",
  },
  {
    slug: "separator",
    title: "Separator",
    description: "Hairline division.",
    props: "Radix Separator props, including orientation, decorative, and className.",
    variants: "orientation: horizontal or vertical",
    group: "shared",
  },
  {
    slug: "avatar",
    title: "Avatar",
    description: "User or entity marks.",
    props:
      "Compose Avatar with AvatarImage and AvatarFallback; accepts Radix avatar root, image, and fallback props.",
    group: "shared",
  },
  {
    slug: "scroll-area",
    title: "Scroll Area",
    description: "Contained scrolling.",
    props:
      "Radix ScrollArea root props, plus children and className; vertical scrollbar is included.",
    group: "shared",
  },
  {
    slug: "app-shell",
    title: "App Shell",
    description: "Optional icon rail + sidebar + main layout.",
    props: "optional rail, optional sidebar, children, and className.",
    group: "shared",
  },
  {
    slug: "sidebar",
    title: "Sidebar",
    description: "Navigation chrome.",
    props:
      "Compose Sidebar, SidebarHeader, SidebarNav, SidebarItem, and IconWell; item adds an active boolean to native button props.",
    variants: "SidebarItem state: active or inactive",
    group: "shared",
  },
  {
    slug: "top-bar",
    title: "Top Bar",
    description: "Dense header strip.",
    props: "All native header props, including children and className.",
    group: "shared",
  },
  {
    slug: "page-header",
    title: "Page Header",
    description: "Title, description, actions.",
    props: "title, optional description, optional actions, and className.",
    group: "shared",
  },
  {
    slug: "panel",
    title: "Panel",
    description: "Bordered content surface with optional header actions.",
    props: "children, optional title, optional actions, className, and bodyClassName.",
    group: "shared",
  },
  {
    slug: "split-view",
    title: "Split View",
    description: "Primary + secondary panes.",
    props: "primary, secondary, optional className, and primaryClassName.",
    group: "shared",
  },
  {
    slug: "icon-rail",
    title: "Icon Rail",
    description: "Narrow icon navigation column.",
    props: "Compose IconRail with IconRailItem; item accepts active and native button props.",
    group: "workbook",
  },
  {
    slug: "pane-grid",
    title: "Pane Grid",
    description: "Tiled workbook panel layout.",
    props: "children, optional columns, rows, and className.",
    group: "workbook",
  },
  {
    slug: "value-cell",
    title: "Value Cell",
    description: "Big metric readout with channel label.",
    props: "label, value, optional unit, tint, and className.",
    variants: "tint: none, success, muted, info",
    group: "workbook",
  },
  {
    slug: "status-chip",
    title: "Status Chip",
    description: "Live and duration status markers.",
    props: "Native span props, plus tone, pulse, and className.",
    variants: "tone: live, success, neutral, warning, beta",
    group: "workbook",
  },
  {
    slug: "data-table",
    title: "Data Table",
    description: "Dense channel and stream tables.",
    props:
      "Compose DataTable with Header, Body, Row, Head, and Cell; Cell accepts optional mono.",
    group: "workbook",
  },
  {
    slug: "form-field",
    title: "Form Field",
    description: "Flat industrial labeled input block.",
    props: "FormField label + children; FormFieldInput accepts native input props.",
    group: "workbook",
  },
  {
    slug: "time-series-chart",
    title: "Time Series Chart",
    description: "Multi-series telemetry line chart powered by uPlot with cursor hover card and zoom controls.",
    props:
      "data (uPlot AlignedData), optional series labels/colors, height, className, showControls, showHoverCard, zoomScales, zoomInFactor, zoomOutFactor, onChartReady.",
    variants:
      "Hover card on by default (showHoverCard). Zoom toolbar + drag + keyboard shortcuts via showControls. Restrict axes with zoomScales, tune step size with zoomInFactor / zoomOutFactor.",
    group: "graphs",
  },
  {
    slug: "heatmap-chart",
    title: "Heatmap Chart",
    description: "Binned density heatmap with cursor hover card showing bucket X, Y, and count.",
    props:
      "points ({ x, y }[]), optional xBinSize, yBinSize, xScale (time or linear), height, className, title, showControls, showHoverCard, zoomScales, zoomInFactor, zoomOutFactor, onChartReady.",
    variants:
      "xScale: time (ms timestamps) or linear (e.g. track position). Same hover and zoom props as TimeSeriesChart. Drag selects an X+Y region on heatmaps.",
    group: "graphs",
  },
];
