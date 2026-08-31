"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { cn } from "../lib/cn";
import {
  formatHoverValue,
  formatTimeSeriesX,
  type ChartHover,
} from "../lib/uplot/hover";

const CURSOR_GAP = 14;

export function ChartHoverCard({
  hover,
  anchor,
  bounds,
  className,
}: {
  hover: ChartHover;
  anchor: { x: number; y: number } | null;
  bounds: { width: number; height: number };
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ left: 0, top: 0 });

  useLayoutEffect(() => {
    if (!hover || !anchor || !cardRef.current) {
      return;
    }

    const card = cardRef.current.getBoundingClientRect();
    const cardW = card.width || 144;
    const cardH = card.height || 80;

    let left = anchor.x + CURSOR_GAP;
    let top = anchor.y - cardH / 2;

    if (left + cardW > bounds.width - 4) {
      left = anchor.x - CURSOR_GAP - cardW;
    }

    top = Math.max(4, Math.min(top, bounds.height - cardH - 4));
    left = Math.max(4, Math.min(left, bounds.width - cardW - 4));

    setPosition({ left, top });
  }, [hover, anchor, bounds.width, bounds.height]);

  if (!hover || !anchor) {
    return null;
  }

  return (
    <div
      ref={cardRef}
      className={cn(
        "pointer-events-none absolute z-10 min-w-[9rem] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 shadow-[var(--shadow-sm)]",
        className,
      )}
      style={{
        left: position.left,
        top: position.top,
      }}
    >
      {hover.kind === "time-series" ? (
        <>
          <p className="mb-1.5 font-[family-name:var(--font-mono)] text-[0.65rem] text-[var(--muted-foreground)]">
            {formatTimeSeriesX(hover.x)}
          </p>
          <dl className="space-y-1">
            {hover.series.map(({ label, value, stroke }) => (
              <div key={label} className="flex items-baseline justify-between gap-3">
                <dt
                  className="font-[family-name:var(--font-mono)] text-[0.65rem]"
                  style={{ color: stroke }}
                >
                  {label}
                </dt>
                <dd className="font-[family-name:var(--font-mono)] text-xs tabular-nums text-[var(--foreground)]">
                  {formatHoverValue(value)}
                </dd>
              </div>
            ))}
          </dl>
        </>
      ) : (
        <>
          <dl className="space-y-1">
            <div className="flex items-baseline justify-between gap-3">
              <dt className="font-[family-name:var(--font-mono)] text-[0.65rem] text-[var(--muted-foreground)]">
                X
              </dt>
              <dd className="font-[family-name:var(--font-mono)] text-xs tabular-nums">
                {hover.xLabel}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="font-[family-name:var(--font-mono)] text-[0.65rem] text-[var(--muted-foreground)]">
                Y
              </dt>
              <dd className="font-[family-name:var(--font-mono)] text-xs tabular-nums">
                {hover.yLabel}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="font-[family-name:var(--font-mono)] text-[0.65rem] text-[var(--muted-foreground)]">
                Count
              </dt>
              <dd className="font-[family-name:var(--font-mono)] text-xs tabular-nums">
                {hover.count ?? "—"}
              </dd>
            </div>
          </dl>
        </>
      )}
    </div>
  );
}
