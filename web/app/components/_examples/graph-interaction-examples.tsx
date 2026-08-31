"use client";

import { useCallback, useRef, type ComponentProps, type ReactNode } from "react";
import {
  applyZoom,
  Button,
  HeatmapChart,
  resetScales,
  storeChartInitialRanges,
  TimeSeriesChart,
  useChartInitialRanges,
} from "@talos-ui/ui";

type UPlotChart = Parameters<
  NonNullable<ComponentProps<typeof TimeSeriesChart>["onChartReady"]>
>[0];
import {
  mockHeatmapPoints,
  mockSectorHeatmapPoints,
  mockTimeSeriesData,
  mockTimeSeriesLabels,
} from "../../../lib/mock-chart-data";

function LiveExampleBox({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="mt-4">
      <p className="label-caps mb-1">{label}</p>
      {hint ? (
        <p className="mb-2 text-xs leading-5 text-[var(--muted-foreground)]">{hint}</p>
      ) : null}
      <div className="flex min-h-52 items-center justify-center border border-[var(--border)] bg-[var(--muted)]/40 p-4 sm:p-6">
        <div className="w-full max-w-2xl">{children}</div>
      </div>
    </div>
  );
}

function ProgrammaticZoomDemo({
  kind,
}: {
  kind: "time-series" | "heatmap";
}) {
  const chartRef = useRef<UPlotChart | null>(null);
  const initialRangesRef = useChartInitialRanges();

  const onChartReady = useCallback(
    (chart: UPlotChart) => {
      chartRef.current = chart;
      storeChartInitialRanges(chart, initialRangesRef);
    },
    [initialRangesRef],
  );

  const zoomIn = () => {
    if (chartRef.current) {
      applyZoom(chartRef.current, ["x", "y"], 1.5);
    }
  };

  const zoomOut = () => {
    if (chartRef.current) {
      applyZoom(chartRef.current, ["x", "y"], 0.67);
    }
  };

  const reset = () => {
    if (chartRef.current) {
      resetScales(chartRef.current, initialRangesRef.current);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant="outline" onClick={zoomIn}>
          applyZoom(1.5)
        </Button>
        <Button type="button" size="sm" variant="outline" onClick={zoomOut}>
          applyZoom(0.67)
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={reset}>
          resetScales()
        </Button>
      </div>
      {kind === "time-series" ? (
        <TimeSeriesChart
          data={mockTimeSeriesData()}
          series={mockTimeSeriesLabels}
          height={180}
          onChartReady={onChartReady}
        />
      ) : (
        <HeatmapChart
          points={mockHeatmapPoints()}
          xBinSize={5000}
          yBinSize={5}
          height={180}
          onChartReady={onChartReady}
        />
      )}
    </div>
  );
}

export function GraphInteractionExamples({
  slug,
  section,
}: {
  slug: string;
  section: "hover" | "zoom" | "advanced";
}) {
  if (slug === "time-series-chart") {
    if (section === "hover") {
      return (
        <>
          <LiveExampleBox
            label="Default — hover card enabled"
            hint="Move the mouse over the plot. The card appears beside the cursor with timestamp and series values."
          >
            <TimeSeriesChart
              data={mockTimeSeriesData()}
              series={mockTimeSeriesLabels}
              height={180}
            />
          </LiveExampleBox>
          <LiveExampleBox
            label="showHoverCard={false}"
            hint="Same chart with the built-in hover card disabled — useful when you render values elsewhere."
          >
            <TimeSeriesChart
              data={mockTimeSeriesData()}
              series={mockTimeSeriesLabels}
              height={180}
              showHoverCard={false}
            />
          </LiveExampleBox>
        </>
      );
    }

    if (section === "zoom") {
      return (
        <>
          <LiveExampleBox
            label="Default — both axes"
            hint="Drag to box-zoom, or use the toolbar and + / − / 0 keys when focused."
          >
            <TimeSeriesChart
              data={mockTimeSeriesData()}
              series={mockTimeSeriesLabels}
              height={180}
              showControls
            />
          </LiveExampleBox>
          <LiveExampleBox
            label='zoomScales={["x"]}'
            hint="Only the time axis zooms — Y values stay fixed while you scrub through the window."
          >
            <TimeSeriesChart
              data={mockTimeSeriesData()}
              series={mockTimeSeriesLabels}
              height={180}
              zoomScales={["x"]}
            />
          </LiveExampleBox>
          <LiveExampleBox
            label="zoomInFactor={1.5} · zoomOutFactor={0.67}"
            hint="Larger steps per button press or keyboard shortcut."
          >
            <TimeSeriesChart
              data={mockTimeSeriesData()}
              series={mockTimeSeriesLabels}
              height={180}
              zoomInFactor={1.5}
              zoomOutFactor={0.67}
            />
          </LiveExampleBox>
        </>
      );
    }

    if (section === "advanced") {
      return (
        <LiveExampleBox
          label="External zoom controls"
          hint="Buttons call applyZoom and resetScales on the uPlot instance via onChartReady."
        >
          <ProgrammaticZoomDemo kind="time-series" />
        </LiveExampleBox>
      );
    }
  }

  if (slug === "heatmap-chart") {
    if (section === "hover") {
      return (
        <>
          <LiveExampleBox
            label="Default — latency heatmap"
            hint="Hover over density cells to read X, Y, and bin count beside the cursor."
          >
            <HeatmapChart
              points={mockHeatmapPoints()}
              xBinSize={5000}
              yBinSize={5}
              height={180}
            />
          </LiveExampleBox>
          <LiveExampleBox
            label='xScale="linear" — sector density'
            hint="Linear X axis for track position; hover shows sector index and speed bucket."
          >
            <HeatmapChart
              points={mockSectorHeatmapPoints()}
              xScale="linear"
              xBinSize={5}
              yBinSize={10}
              height={180}
            />
          </LiveExampleBox>
        </>
      );
    }

    if (section === "zoom") {
      return (
        <>
          <LiveExampleBox
            label="Default — X + Y drag zoom"
            hint="Drag a rectangle on the heatmap to zoom both axes."
          >
            <HeatmapChart
              points={mockHeatmapPoints()}
              xBinSize={5000}
              yBinSize={5}
              height={180}
              showControls
            />
          </LiveExampleBox>
          <LiveExampleBox
            label='zoomScales={["x"]}'
            hint="Zoom through time without rescaling the value axis."
          >
            <HeatmapChart
              points={mockHeatmapPoints()}
              xBinSize={5000}
              yBinSize={5}
              height={180}
              zoomScales={["x"]}
            />
          </LiveExampleBox>
          <LiveExampleBox
            label="zoomInFactor={1.1} · zoomOutFactor={0.9}"
            hint="Gentler steps — useful for dense heatmaps with many bins."
          >
            <HeatmapChart
              points={mockHeatmapPoints()}
              xBinSize={5000}
              yBinSize={5}
              height={180}
              zoomInFactor={1.1}
              zoomOutFactor={0.9}
            />
          </LiveExampleBox>
        </>
      );
    }

    if (section === "advanced") {
      return (
        <LiveExampleBox
          label="External zoom controls"
          hint="Same programmatic API as time series — applyZoom and resetScales on the uPlot instance."
        >
          <ProgrammaticZoomDemo kind="heatmap" />
        </LiveExampleBox>
      );
    }
  }

  return null;
}
