"use client";

import { useEffect, useRef } from "react";
import uPlot from "uplot";

export type UseUPlotOptions = {
  options: uPlot.Options;
  data: uPlot.AlignedData;
  onCreate?: (chart: uPlot) => void;
};

export function useUPlot({ options, data, onCreate }: UseUPlotOptions) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<uPlot | null>(null);
  const onCreateRef = useRef(onCreate);
  onCreateRef.current = onCreate;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const width = container.clientWidth || options.width || 400;
    const chart = new uPlot({ ...options, width }, data, container);
    chartRef.current = chart;
    onCreateRef.current?.(chart);

    const observer = new ResizeObserver(() => {
      const nextWidth = container.clientWidth;
      if (nextWidth > 0) {
        chart.setSize({ width: nextWidth, height: chart.height });
      }
    });
    observer.observe(container);

    return () => {
      observer.disconnect();
      chart.destroy();
      chartRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- recreate only when options identity changes
  }, [options]);

  useEffect(() => {
    chartRef.current?.setData(data);
  }, [data]);

  return { containerRef, chartRef };
}
