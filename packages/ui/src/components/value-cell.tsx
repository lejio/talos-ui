import * as React from "react";
import { cn } from "../lib/cn";

export function ValueCell({
  label,
  value,
  unit,
  tint,
  className,
}: {
  label: string;
  value: React.ReactNode;
  unit?: string;
  tint?: "none" | "success" | "muted" | "info";
  className?: string;
}) {
  const tintClass =
    tint === "success"
      ? "bg-[var(--success-soft)]"
      : tint === "info"
        ? "bg-[color-mix(in_oklab,var(--info)_12%,white)]"
        : tint === "muted"
          ? "bg-[var(--muted)]"
          : "bg-[var(--surface)]";

  return (
    <div
      className={cn(
        "flex min-h-[4.5rem] flex-col justify-between border border-[var(--border)] p-2.5",
        tintClass,
        className,
      )}
    >
      <span className="truncate font-[family-name:var(--font-mono)] text-[0.65rem] text-[var(--muted-foreground)]">
        {label}
      </span>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-semibold tabular-nums tracking-tight text-[var(--foreground)]">
          {value}
        </span>
        {unit ? (
          <span className="text-xs text-[var(--muted-foreground)]">{unit}</span>
        ) : null}
      </div>
    </div>
  );
}
