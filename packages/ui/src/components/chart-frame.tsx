"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
  type RefObject,
} from "react";
import type uPlot from "uplot";
import { ChartControls } from "./chart-controls";
import { ChartHoverCard } from "./chart-hover-card";
import { cn } from "../lib/cn";
import type { ChartHover } from "../lib/uplot/hover";
import {
  applyZoom,
  captureScaleRanges,
  resetScales,
  type ScaleRange,
} from "../lib/uplot/zoom";

const DEFAULT_ZOOM_IN_FACTOR = 1.25;
const DEFAULT_ZOOM_OUT_FACTOR = 0.8;

export function ChartFrame({
  height,
  className,
  chartRef,
  containerRef,
  initialRangesRef,
  hover,
  children,
  header,
  zoomScales = ["x", "y"],
  zoomInFactor = DEFAULT_ZOOM_IN_FACTOR,
  zoomOutFactor = DEFAULT_ZOOM_OUT_FACTOR,
  showControls = true,
  showHoverCard = true,
}: {
  height: number;
  className?: string;
  chartRef: RefObject<uPlot | null>;
  containerRef: RefObject<HTMLDivElement | null>;
  initialRangesRef: RefObject<Record<string, ScaleRange>>;
  hover: ChartHover;
  children?: ReactNode;
  header?: ReactNode;
  zoomScales?: string[];
  zoomInFactor?: number;
  zoomOutFactor?: number;
  showControls?: boolean;
  showHoverCard?: boolean;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState<{ x: number; y: number } | null>(null);
  const [frameSize, setFrameSize] = useState({ width: 0, height: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const updateMouse = useCallback((event: MouseEvent<HTMLDivElement>) => {
    const frame = frameRef.current;
    if (!frame) {
      return;
    }
    const rect = frame.getBoundingClientRect();
    setMouse({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
    setFrameSize({ width: rect.width, height: rect.height });
  }, []);

  const clearMouse = useCallback(() => {
    setMouse(null);
    setIsHovered(false);
  }, []);

  const onMouseEnter = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      setIsHovered(true);
      updateMouse(event);
    },
    [updateMouse],
  );

  const zoomIn = useCallback(() => {
    const chart = chartRef.current;
    if (!chart) {
      return;
    }
    applyZoom(chart, zoomScales, zoomInFactor);
  }, [chartRef, zoomScales, zoomInFactor]);

  const zoomOut = useCallback(() => {
    const chart = chartRef.current;
    if (!chart) {
      return;
    }
    applyZoom(chart, zoomScales, zoomOutFactor);
  }, [chartRef, zoomScales, zoomOutFactor]);

  const resetZoom = useCallback(() => {
    const chart = chartRef.current;
    const initial = initialRangesRef.current;
    if (!chart || Object.keys(initial).length === 0) {
      return;
    }
    resetScales(chart, initial);
  }, [chartRef, initialRangesRef]);

  useEffect(() => {
    if (!isHovered) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        zoomIn();
      } else if (event.key === "-") {
        event.preventDefault();
        zoomOut();
      } else if (event.key === "0") {
        event.preventDefault();
        resetZoom();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isHovered, zoomIn, zoomOut, resetZoom]);

  return (
    <div className={cn("flex w-full flex-col", className)}>
      {(header || showControls) && (
        <div className="mb-2 flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">{header}</div>
          {showControls ? (
            <ChartControls onZoomIn={zoomIn} onZoomOut={zoomOut} onReset={resetZoom} />
          ) : null}
        </div>
      )}

      <div
        ref={frameRef}
        role="group"
        aria-label="Chart. Use plus and minus to zoom, zero to reset."
        className="relative"
        onMouseEnter={onMouseEnter}
        onMouseMove={updateMouse}
        onMouseLeave={clearMouse}
      >
        <div
          ref={containerRef}
          className="w-full text-[var(--foreground)] [&_.uplot]:font-[family-name:var(--font-mono)]"
          style={{ minHeight: height }}
        />
        <ChartHoverCard
          hover={showHoverCard ? hover : null}
          anchor={showHoverCard ? mouse : null}
          bounds={frameSize}
        />
        {children}
      </div>

      {showControls ? (
        <p className="mt-1.5 font-[family-name:var(--font-mono)] text-[0.6rem] text-[var(--muted-foreground)]">
          Drag to zoom · <kbd className="px-0.5">+</kbd>/<kbd className="px-0.5">−</kbd> zoom ·{" "}
          <kbd className="px-0.5">0</kbd> reset
        </p>
      ) : null}
    </div>
  );
}

export function useChartHover<T extends ChartHover>() {
  return useState<T | null>(null);
}

export function useChartInitialRanges() {
  return useRef<Record<string, ScaleRange>>({});
}

export function storeChartInitialRanges(
  chart: uPlot,
  initialRangesRef: RefObject<Record<string, ScaleRange>>,
  scales: string[] = ["x", "y"],
) {
  initialRangesRef.current = captureScaleRanges(chart, scales);
}
