import * as React from "react";
import { cn } from "../lib/cn";

export function TopBar({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <header
      className={cn(
        "flex h-11 shrink-0 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-3",
        className,
      )}
      {...props}
    />
  );
}
