"use client";

import { useCallback, useMemo } from "react";
import type uPlot from "uplot";
import {
  ChartFrame,
  storeChartInitialRanges,
  useChartHover,
  useChartInitialRanges,
} from "./chart-frame";
import { cn } from "../lib/cn";
import {
  binPoints,
  heatmapPaths,
  TALOS_HEATMAP_PALETTE,
} from "../lib/uplot/heatmap";
import { getHeatmapHover, type HeatmapHover } from "../lib/uplot/hover";
import { useUPlot } from "../lib/uplot/use-uplot";
import { baseChartOptions } from "../lib/uplot/theme";

export type HeatmapChartProps = {
  /** Raw x/y sample pairs (e.g. timestamps + latency values) */
  points: { x: number; y: number }[];
  xBinSize?: number;
  yBinSize?: number;
  /** X-axis scale type — use linear for non-temporal data like track position */
  xScale?: "time" | "linear";
  height?: number;
  className?: string;
  title?: string;
  showControls?: boolean;
  /** Show the floating hover card beside the cursor */
  showHoverCard?: boolean;
  /** Scales to affect when zooming — default both axes */
  zoomScales?: string[];
  /** Zoom-in multiplier (>1 zooms closer). Default 1.25 */
  zoomInFactor?: number;
  /** Zoom-out multiplier (<1 zooms wider). Default 0.8 */
  zoomOutFactor?: number;
  /** Called when the uPlot instance is ready — for programmatic zoom/hover */
  onChartReady?: (chart: uPlot) => void;
};

export function HeatmapChart({
  points,
  xBinSize = 15_000,
  yBinSize = 2,
  xScale = "time",
  height = 240,
  className,
  title,
  showControls = true,
  showHoverCard = true,
  zoomScales = ["x", "y"],
  zoomInFactor,
  zoomOutFactor,
  onChartReady,
}: HeatmapChartProps) {
  const initialRangesRef = useChartInitialRanges();
  const [hover, setHover] = useChartHover<HeatmapHover>();

  const hoverOpts = useMemo(
    () => ({ xScale, xBinSize, yBinSize }),
    [xScale, xBinSize, yBinSize],
  );

  const binned = useMemo(() => {
    const xs = points.map((p) => p.x);
    const ys = points.map((p) => p.y);
    return binPoints(xs, ys, { xBinSize, yBinSize });
  }, [points, xBinSize, yBinSize]);

  const data = useMemo((): uPlot.AlignedData => {
    return [null, [binned.xs, binned.ys, binned.counts]] as unknown as uPlot.AlignedData;
  }, [binned]);

  const onCreate = useCallback(
    (chart: uPlot) => {
      storeChartInitialRanges(chart, initialRangesRef);
      onChartReady?.(chart);
    },
    [initialRangesRef, onChartReady],
  );

  const options = useMemo((): uPlot.Options => {
    const base = baseChartOptions(400, height);

    return {
      ...base,
      title: title,
      mode: 2,
      ms: xScale === "time" ? 1 : undefined,
      scales: {
        x: { time: xScale === "time" },
      },
      cursor: {
        ...base.cursor,
        drag: { x: true, y: true },
      },
      hooks: {
        setCursor: [
          (chart) => {
            setHover(getHeatmapHover(chart, hoverOpts));
          },
        ],
        ready: [
          (chart) => {
            storeChartInitialRanges(chart, initialRangesRef);
          },
        ],
      },
      series: [
        {},
        {
          label: "Density",
          paths: heatmapPaths({ palette: TALOS_HEATMAP_PALETTE }),
          facets: [
            { scale: "x", auto: true, sorted: 1 },
            { scale: "y", auto: true },
          ],
        },
      ],
    };
  }, [height, title, xScale, hoverOpts, setHover]);

  const { containerRef, chartRef } = useUPlot({ options, data, onCreate });

  return (
    <ChartFrame
      height={height}
      className={cn(className)}
      chartRef={chartRef}
      containerRef={containerRef}
      initialRangesRef={initialRangesRef}
      hover={hover}
      showControls={showControls}
      showHoverCard={showHoverCard}
      zoomScales={zoomScales}
      zoomInFactor={zoomInFactor}
      zoomOutFactor={zoomOutFactor}
    />
  );
}
