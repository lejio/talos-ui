"use client";

import { Button } from "./button";
import { cn } from "../lib/cn";

export function ChartControls({
  onZoomIn,
  onZoomOut,
  onReset,
  className,
}: {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-1 border border-[var(--border)] bg-[var(--surface)] p-0.5",
        className,
      )}
    >
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="h-6 min-w-6 px-1.5 font-[family-name:var(--font-mono)]"
        onClick={onZoomOut}
        title="Zoom out (−)"
        aria-label="Zoom out"
      >
        −
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="h-6 min-w-6 px-1.5 font-[family-name:var(--font-mono)]"
        onClick={onZoomIn}
        title="Zoom in (+)"
        aria-label="Zoom in"
      >
        +
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="h-6 px-2 font-[family-name:var(--font-mono)] text-[0.65rem]"
        onClick={onReset}
        title="Reset zoom (0)"
        aria-label="Reset zoom"
      >
        Reset
      </Button>
    </div>
  );
}
