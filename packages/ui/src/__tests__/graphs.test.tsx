import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { binPoints } from "../lib/uplot/heatmap";

vi.mock("../lib/uplot/use-uplot", () => ({
  useUPlot: () => ({ containerRef: { current: null }, chartRef: { current: null } }),
}));

import { HeatmapChart } from "../components/heatmap-chart";
import { TimeSeriesChart } from "../components/time-series-chart";

describe("binPoints", () => {
  it("bins sample points into a grid with counts", () => {
    const xs = [0, 0, 5, 5, 10];
    const ys = [0, 5, 0, 5, 10];

    const result = binPoints(xs, ys, { xBinSize: 5, yBinSize: 5 });

    expect(result.xs.length).toBe(result.ys.length);
    expect(result.xs.length).toBe(result.counts.length);
    expect(result.counts.some((c) => c > 0)).toBe(true);
    expect(result.counts.reduce((sum, c) => sum + c, 0)).toBe(xs.length);
  });

  it("returns empty counts for empty input", () => {
    const result = binPoints([], [], { xBinSize: 5, yBinSize: 5 });

    expect(result.xs).toEqual([]);
    expect(result.ys).toEqual([]);
    expect(result.counts).toEqual([]);
  });
});

describe("TimeSeriesChart", () => {
  it("renders series legend labels", () => {
    const now = Math.floor(Date.now() / 1000);
    render(
      <TimeSeriesChart
        data={[
          [now, now + 1],
          [10, 20],
          [30, 40],
        ]}
        series={[{ label: "throttle_pct" }, { label: "vehicle_speed_kph" }]}
        height={120}
      />,
    );

    expect(screen.getByText("throttle_pct")).toBeTruthy();
    expect(screen.getByText("vehicle_speed_kph")).toBeTruthy();
    expect(screen.getByLabelText("Zoom in")).toBeTruthy();
    expect(screen.getByLabelText("Reset zoom")).toBeTruthy();
  });
});

describe("HeatmapChart", () => {
  it("renders chart container", () => {
    const { container } = render(
      <HeatmapChart
        points={[
          { x: 100, y: 10 },
          { x: 105, y: 12 },
          { x: 110, y: 15 },
        ]}
        xBinSize={5}
        yBinSize={5}
        height={120}
      />,
    );

    expect(container.firstChild).toBeTruthy();
  });
});
