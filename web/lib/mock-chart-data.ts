type ChartAlignedData = [number[], ...number[][]];

/** Generate 30s of mock telemetry aligned data for time series charts. */
export function mockTimeSeriesData(): ChartAlignedData {
  const now = Math.floor(Date.now() / 1000);
  const len = 30;
  const timestamps = Array.from({ length: len }, (_, i) => now - (len - 1 - i));

  const throttle = timestamps.map((_, i) => 55 + Math.sin(i / 3) * 15 + (i % 5) * 2);
  const speed = timestamps.map((_, i) =>160 + Math.cos(i / 4) * 20 + i * 0.5);
  const gear = timestamps.map((_, i) => {
    const g = Math.floor(i / 8) + 3;
    return Math.min(g, 6);
  });

  return [timestamps, throttle, speed, gear];
}

export const mockTimeSeriesLabels = [
  { label: "throttle_pct" },
  { label: "vehicle_speed_kph" },
  { label: "gear", stroke: "#7c3aed" },
];

/** Generate ~2k synthetic latency samples for heatmap demos. */
export function mockHeatmapPoints(): { x: number; y: number }[] {
  const now = Date.now();
  const points: { x: number; y: number }[] = [];

  for (let i = 0; i < 2000; i++) {
    const x = now - Math.floor(Math.random() * 120_000);
    const base = 30 + Math.sin(i / 200) * 20;
    const y = Math.max(5, base + (Math.random() - 0.5) * 40);
    points.push({ x, y });
  }

  return points;
}

/** Generate sector speed density for track-position heatmaps. */
export function mockSectorHeatmapPoints(): { x: number; y: number }[] {
  const points: { x: number; y: number }[] = [];

  for (let i = 0; i < 1500; i++) {
    const x = Math.floor(Math.random() * 100);
    const sectorBias = x < 30 ? 140 : x < 70 ? 180 : 120;
    const y = Math.max(80, sectorBias + (Math.random() - 0.5) * 50);
    points.push({ x, y });
  }

  return points;
}
