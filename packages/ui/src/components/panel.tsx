import * as React from "react";
import { cn } from "../lib/cn";

export function Panel({
  title,
  actions,
  children,
  className,
  bodyClassName,
}: {
  title?: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section
      className={cn(
        "flex min-h-0 min-w-0 flex-1 flex-col border border-[var(--border)] bg-[var(--surface)]",
        className,
      )}
    >
      {title || actions ? (
        <div className="flex h-9 shrink-0 items-center justify-between gap-2 border-b border-[var(--border)] px-3">
          <div className="min-w-0 truncate text-xs font-medium text-[var(--foreground)]">
            {title}
          </div>
          {actions ? (
            <div className="flex shrink-0 items-center gap-1 text-[var(--muted-foreground)]">
              {actions}
            </div>
          ) : null}
        </div>
      ) : null}
      <div className={cn("min-h-0 flex-1 overflow-auto p-0", bodyClassName)}>{children}</div>
    </section>
  );
}
