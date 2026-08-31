import type uPlot from "uplot";

/** SSR-safe fallback values matching Talos design tokens. */
export const TALOS_CHART_COLORS = {
  border: "#e2e2e5",
  mutedForeground: "#6b6b70",
  foreground: "#111111",
  surface: "#ffffff",
  warning: "#d97706",
  info: "#2563eb",
  plot: "#06b6d4",
  danger: "#dc2626",
  success: "#16a34a",
} as const;

export const DEFAULT_SERIES_COLORS = [
  TALOS_CHART_COLORS.warning,
  TALOS_CHART_COLORS.info,
  TALOS_CHART_COLORS.plot,
  TALOS_CHART_COLORS.success,
  TALOS_CHART_COLORS.danger,
] as const;

function readCssVar(name: string, fallback: string): string {
  if (typeof document === "undefined") {
    return fallback;
  }
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

export function getTalosChartTheme() {
  return {
    border: readCssVar("--border", TALOS_CHART_COLORS.border),
    mutedForeground: readCssVar("--muted-foreground", TALOS_CHART_COLORS.mutedForeground),
    foreground: readCssVar("--foreground", TALOS_CHART_COLORS.foreground),
    surface: readCssVar("--surface", TALOS_CHART_COLORS.surface),
    warning: readCssVar("--warning", TALOS_CHART_COLORS.warning),
    info: readCssVar("--info", TALOS_CHART_COLORS.info),
    plot: readCssVar("--plot", TALOS_CHART_COLORS.plot),
    danger: readCssVar("--danger", TALOS_CHART_COLORS.danger),
    success: readCssVar("--success", TALOS_CHART_COLORS.success),
  };
}

export function baseChartOptions(width: number, height: number): uPlot.Options {
  const theme = getTalosChartTheme();

  return {
    width,
    height,
    cursor: {
      drag: { x: true, y: false },
      focus: { prox: 16 },
    },
    axes: [
      {
        stroke: theme.mutedForeground,
        grid: { stroke: theme.border, width: 1 },
        ticks: { stroke: theme.border, width: 1 },
        font: "11px JetBrains Mono, ui-monospace, monospace",
      },
      {
        stroke: theme.mutedForeground,
        grid: { stroke: theme.border, width: 1 },
        ticks: { stroke: theme.border, width: 1 },
        font: "11px JetBrains Mono, ui-monospace, monospace",
      },
    ],
    legend: { show: false },
  };
}
