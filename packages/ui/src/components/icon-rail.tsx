import * as React from "react";
import { cn } from "../lib/cn";

export function IconRail({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <aside
      className={cn(
        "flex w-12 shrink-0 flex-col items-center gap-1 border-r border-[var(--border)] bg-[var(--surface)] py-2",
        className,
      )}
      {...props}
    >
      {children}
    </aside>
  );
}

export function IconRailItem({
  className,
  active,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button
      type="button"
      className={cn(
        "relative flex size-9 items-center justify-center rounded-[var(--radius-md)] text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--foreground)]",
        active && "bg-[var(--muted)] text-[var(--foreground)]",
        className,
      )}
      {...props}
    >
      {active ? (
        <span
          aria-hidden
          className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 bg-[var(--beta)]"
        />
      ) : null}
      {props.children}
    </button>
  );
}
