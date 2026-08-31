"use client";

import { useCallback, useMemo } from "react";
import type uPlot from "uplot";
import { ChartFrame, storeChartInitialRanges, useChartHover, useChartInitialRanges } from "./chart-frame";
import { cn } from "../lib/cn";
import { getTimeSeriesHover, type TimeSeriesHover } from "../lib/uplot/hover";
import { useUPlot } from "../lib/uplot/use-uplot";
import { baseChartOptions, DEFAULT_SERIES_COLORS } from "../lib/uplot/theme";

export type TimeSeriesChartProps = {
  /** uPlot AlignedData: [timestamps, ...series] */
  data: uPlot.AlignedData;
  series?: { label: string; stroke?: string }[];
  height?: number;
  className?: string;
  /** Show zoom toolbar, keyboard hints, and drag-to-zoom */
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

export function TimeSeriesChart({
  data,
  series,
  height = 240,
  className,
  showControls = true,
  showHoverCard = true,
  zoomScales = ["x", "y"],
  zoomInFactor,
  zoomOutFactor,
  onChartReady,
}: TimeSeriesChartProps) {
  const seriesCount = data.length - 1;
  const initialRangesRef = useChartInitialRanges();
  const [hover, setHover] = useChartHover<TimeSeriesHover>();

  const seriesMeta = useMemo(() => {
    return Array.from({ length: seriesCount }, (_, i) => ({
      label: series?.[i]?.label ?? `Series ${i + 1}`,
      stroke: series?.[i]?.stroke ?? DEFAULT_SERIES_COLORS[i % DEFAULT_SERIES_COLORS.length],
    }));
  }, [series, seriesCount]);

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
      scales: {
        x: { time: true },
      },
      cursor: {
        ...base.cursor,
        points: {
          show: true,
          size: 5,
          width: 1,
        },
      },
      hooks: {
        setCursor: [
          (chart) => {
            setHover(getTimeSeriesHover(chart));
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
        ...seriesMeta.map(({ label, stroke }) => ({
          label,
          stroke,
          width: 1.5,
          points: { show: false },
        })),
      ],
    };
  }, [height, seriesMeta, setHover]);

  const { containerRef, chartRef } = useUPlot({ options, data, onCreate });

  const legend = (
    <div className="flex flex-wrap gap-3 font-[family-name:var(--font-mono)] text-[0.65rem]">
      {seriesMeta.map(({ label, stroke }) => (
        <span key={label} style={{ color: stroke }}>
          {label}
        </span>
      ))}
    </div>
  );

  return (
    <ChartFrame
      height={height}
      className={cn(className)}
      chartRef={chartRef}
      containerRef={containerRef}
      initialRangesRef={initialRangesRef}
      hover={hover}
      header={legend}
      showControls={showControls}
      showHoverCard={showHoverCard}
      zoomScales={zoomScales}
      zoomInFactor={zoomInFactor}
      zoomOutFactor={zoomOutFactor}
    />
  );
}
