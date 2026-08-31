import type uPlot from "uplot";

export type ScaleRange = { min: number; max: number };

export function getScaleRange(chart: uPlot, scale: string): ScaleRange | null {
  const s = chart.scales[scale];
  if (s?.min == null || s?.max == null) {
    return null;
  }
  return { min: s.min, max: s.max };
}

export function captureScaleRanges(chart: uPlot, scales: string[]): Record<string, ScaleRange> {
  const ranges: Record<string, ScaleRange> = {};
  for (const scale of scales) {
    const range = getScaleRange(chart, scale);
    if (range) {
      ranges[scale] = range;
    }
  }
  return ranges;
}

export function zoomRange(range: ScaleRange, factor: number): ScaleRange {
  const mid = (range.min + range.max) / 2;
  const half = (range.max - range.min) / 2;
  const nextHalf = half / factor;
  return { min: mid - nextHalf, max: mid + nextHalf };
}

export function applyZoom(chart: uPlot, scales: string[], factor: number) {
  for (const scale of scales) {
    const range = getScaleRange(chart, scale);
    if (!range) {
      continue;
    }
    chart.setScale(scale, zoomRange(range, factor));
  }
}

export function resetScales(chart: uPlot, initial: Record<string, ScaleRange>) {
  for (const [scale, range] of Object.entries(initial)) {
    chart.setScale(scale, range);
  }
}
