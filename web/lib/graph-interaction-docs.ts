export type GraphInteractionSection = {
  title: string;
  description: string;
  snippet: string;
};

export type GraphInteractionGuide = {
  hover: GraphInteractionSection;
  zoom: GraphInteractionSection;
  advanced?: GraphInteractionSection;
};

const sharedHoverDoc: GraphInteractionSection = {
  title: "Hover card",
  description:
    "Both chart components include a floating hover card that follows the mouse beside the cursor. It appears automatically when you move over the plot area and hides when the pointer leaves. Time series charts show the timestamp and each series value at the nearest data index; heatmaps show the X/Y bucket and sample count for the nearest density cell. Disable it with showHoverCard={false} or build a custom card from the exported low-level APIs.",
  snippet: `import { TimeSeriesChart } from "@talos-ui/ui";

// Default — hover card enabled, positioned beside the cursor
<TimeSeriesChart data={data} series={series} />

// Hide the built-in hover card (e.g. when rendering your own overlay)
<TimeSeriesChart
  data={data}
  series={series}
  showHoverCard={false}
/>`,
};

const sharedZoomDoc: GraphInteractionSection = {
  title: "Zoom",
  description:
    "Charts ship with drag-to-zoom, a toolbar (− / + / Reset), and keyboard shortcuts when the plot is focused. Drag a region on the plot to zoom into a range. Use + or = to zoom in, − to zoom out, and 0 to reset to the initial view captured on first render. Customize which axes zoom, how aggressively each step changes the view, or hide the toolbar entirely.",
  snippet: `import { TimeSeriesChart } from "@talos-ui/ui";

// Default controls + keyboard shortcuts
<TimeSeriesChart data={data} series={series} showControls />

// X-axis only (useful for scrolling through time)
<TimeSeriesChart
  data={data}
  series={series}
  zoomScales={["x"]}
/>

// Faster zoom steps
<TimeSeriesChart
  data={data}
  series={series}
  zoomInFactor={1.5}
  zoomOutFactor={0.67}
/>

// Drag-to-zoom only — no toolbar or shortcut hint
<TimeSeriesChart
  data={data}
  series={series}
  showControls={false}
/>`,
};

const sharedAdvancedDoc: GraphInteractionSection = {
  title: "Programmatic zoom",
  description:
    "For fully custom charts, use the exported zoom helpers with a uPlot instance. captureScaleRanges stores the initial view; applyZoom and resetScales manipulate scale min/max directly. Pair with ChartFrame, ChartHoverCard, and the hover extractors for bespoke graph panels.",
  snippet: `import {
  applyZoom,
  captureScaleRanges,
  resetScales,
  ChartFrame,
  ChartHoverCard,
  getTimeSeriesHover,
  useChartHover,
  useChartInitialRanges,
  storeChartInitialRanges,
} from "@talos-ui/ui";
import uPlot from "uplot";

// Inside a client component with useUPlot:
const initialRangesRef = useChartInitialRanges();
const [hover, setHover] = useChartHover();

const onCreate = (chart: uPlot) => {
  storeChartInitialRanges(chart, initialRangesRef, ["x", "y"]);
};

// Zoom in 2× on both axes
applyZoom(chartRef.current!, ["x", "y"], 2);

// Restore the view from first render
resetScales(chartRef.current!, initialRangesRef.current);`,
};

export const graphInteractionGuides: Record<string, GraphInteractionGuide> = {
  "time-series-chart": {
    hover: {
      ...sharedHoverDoc,
      snippet: `${sharedHoverDoc.snippet}

// Hover card contents (automatic):
// - Timestamp at nearest X index
// - One row per series: label + value, colored to match the line`,
    },
    zoom: {
      ...sharedZoomDoc,
      description:
        "Time series defaults to zooming both X (time) and Y (value). Drag horizontally across the plot to inspect a time window — uPlot's cursor drag is X-only by default. Use zoomScales={['x']} when you only want to pan/zoom through time without rescaling values.",
    },
    advanced: sharedAdvancedDoc,
  },
  "heatmap-chart": {
    hover: {
      ...sharedHoverDoc,
      snippet: `import { HeatmapChart } from "@talos-ui/ui";

// Default — shows X, Y, and bin count beside the cursor
<HeatmapChart points={samples} xBinSize={5000} yBinSize={5} />

// Track position (linear X) — hover shows sector index + speed bucket
<HeatmapChart
  points={sectorSamples}
  xScale="linear"
  xBinSize={5}
  yBinSize={10}
  showHoverCard
/>`,
    },
    zoom: {
      ...sharedZoomDoc,
      snippet: `import { HeatmapChart } from "@talos-ui/ui";

// Both axes — drag a rectangle to zoom a region
<HeatmapChart points={samples} showControls />

// Time axis only
<HeatmapChart
  points={samples}
  xScale="time"
  zoomScales={["x"]}
/>

// Subtle steps for dense heatmaps
<HeatmapChart
  points={samples}
  zoomInFactor={1.1}
  zoomOutFactor={0.9}
/>`,
    },
    advanced: sharedAdvancedDoc,
  },
};

export const graphKeyboardShortcuts = [
  { key: "Drag", action: "Box-select a region to zoom (X on time series; X+Y on heatmap)" },
  { key: "+ / =", action: "Zoom in on configured axes" },
  { key: "−", action: "Zoom out on configured axes" },
  { key: "0", action: "Reset to the initial view" },
];

export const graphZoomProps = [
  { prop: "showControls", default: "true", description: "Toolbar (− / + / Reset) and shortcut hint below the chart" },
  { prop: "showHoverCard", default: "true", description: "Floating card beside the cursor with values at the hover point" },
  { prop: "zoomScales", default: '["x", "y"]', description: 'Which uPlot scales to affect — e.g. ["x"] for time-only' },
  { prop: "zoomInFactor", default: "1.25", description: "Multiplier applied on zoom-in (>1 narrows the range)" },
  { prop: "zoomOutFactor", default: "0.8", description: "Multiplier applied on zoom-out (<1 widens the range)" },
  { prop: "onChartReady", default: "—", description: "Callback with the uPlot instance for programmatic zoom, hover, or sync" },
];
