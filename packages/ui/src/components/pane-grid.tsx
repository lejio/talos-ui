import * as React from "react";
import { cn } from "../lib/cn";

export function PaneGrid({
  className,
  children,
  columns = 2,
  rows,
}: {
  className?: string;
  children: React.ReactNode;
  columns?: number;
  rows?: number;
}) {
  return (
    <div
      className={cn("grid min-h-0 flex-1 gap-0", className)}
      style={{
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        ...(rows ? { gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))` } : undefined),
      }}
    >
      {children}
    </div>
  );
}
