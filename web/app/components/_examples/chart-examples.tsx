"use client";

import { HeatmapChart, TimeSeriesChart } from "@talos-ui/ui";
import {
  mockHeatmapPoints,
  mockTimeSeriesData,
  mockTimeSeriesLabels,
} from "../../../lib/mock-chart-data";

export function TimeSeriesChartExample({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "w-full" : "w-full max-w-2xl"}>
      <TimeSeriesChart
        data={mockTimeSeriesData()}
        series={mockTimeSeriesLabels}
        height={compact ? 140 : 200}
      />
    </div>
  );
}

export function HeatmapChartExample({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "w-full" : "w-full max-w-2xl"}>
      <HeatmapChart
        points={mockHeatmapPoints()}
        xBinSize={5000}
        yBinSize={5}
        height={compact ? 140 : 200}
      />
    </div>
  );
}

/** X-axis-only zoom — common for scrolling through telemetry windows. */
export function TimeSeriesZoomXExample() {
  return (
    <div className="w-full max-w-2xl">
      <TimeSeriesChart
        data={mockTimeSeriesData()}
        series={mockTimeSeriesLabels}
        height={180}
        zoomScales={["x"]}
      />
    </div>
  );
}

/** Hover card disabled — use when supplying a custom readout elsewhere. */
export function TimeSeriesNoHoverExample() {
  return (
    <div className="w-full max-w-2xl">
      <TimeSeriesChart
        data={mockTimeSeriesData()}
        series={mockTimeSeriesLabels}
        height={180}
        showHoverCard={false}
        showControls={false}
      />
    </div>
  );
}
