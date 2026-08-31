import type uPlot from "uplot";

export type SeriesHoverValue = {
  label: string;
  value: number | null | undefined;
  stroke?: string;
};

export type TimeSeriesHover = {
  kind: "time-series";
  x: number;
  left: number;
  top: number;
  series: SeriesHoverValue[];
};

export type HeatmapHover = {
  kind: "heatmap";
  x: number;
  y: number;
  count: number | null;
  left: number;
  top: number;
  xLabel: string;
  yLabel: string;
};

export type ChartHover = TimeSeriesHover | HeatmapHover | null;

function formatTimeValue(value: number): string {
  return new Date(value * 1000).toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function formatNumber(value: number): string {
  if (Number.isInteger(value)) {
    return String(value);
  }
  return value.toFixed(1);
}

export function formatHoverValue(value: number | null | undefined): string {
  if (value == null || Number.isNaN(value)) {
    return "—";
  }
  return formatNumber(value);
}

export function getTimeSeriesHover(chart: uPlot): TimeSeriesHover | null {
  const idx = chart.cursor.idx;
  if (idx == null || chart.cursor.left == null || chart.cursor.top == null) {
    return null;
  }

  const xData = chart.data[0];
  const x = xData?.[idx];
  if (x == null) {
    return null;
  }

  const series: SeriesHoverValue[] = [];
  for (let i = 1; i < chart.series.length; i++) {
    const s = chart.series[i]!;
    series.push({
      label: typeof s.label === "string" ? s.label : `Series ${i}`,
      value: chart.data[i]?.[idx] as number | null | undefined,
      stroke: s.stroke as string | undefined,
    });
  }

  return {
    kind: "time-series",
    x,
    left: chart.cursor.left,
    top: chart.cursor.top,
    series,
  };
}

export function getHeatmapHover(
  chart: uPlot,
  opts: { xScale: "time" | "linear"; xBinSize: number; yBinSize: number },
): HeatmapHover | null {
  if (chart.cursor.left == null || chart.cursor.top == null) {
    return null;
  }

  const x = chart.posToVal(chart.cursor.left, "x");
  const y = chart.posToVal(chart.cursor.top, "y");

  const facet = chart.data[1] as [number[], number[], number[]] | undefined;
  let count: number | null = null;

  if (facet) {
    const [xs, ys, counts] = facet;
    let bestDist = Infinity;
    for (let i = 0; i < xs.length; i++) {
      if (counts[i]! <= 0) {
        continue;
      }
      const dx = xs[i]! - x;
      const dy = ys[i]! - y;
      const dist = dx * dx + dy * dy;
      if (dist < bestDist) {
        bestDist = dist;
        count = counts[i]!;
      }
    }
  }

  const xLabel =
    opts.xScale === "time"
      ? new Date(x).toLocaleTimeString(undefined, {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      : formatNumber(x);
  const yLabel = formatNumber(y);

  return {
    kind: "heatmap",
    x,
    y,
    count,
    left: chart.cursor.left,
    top: chart.cursor.top,
    xLabel,
    yLabel,
  };
}

export function formatTimeSeriesX(value: number): string {
  return formatTimeValue(value);
}
