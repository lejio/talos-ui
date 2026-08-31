import * as React from "react";
import { cn } from "../lib/cn";

export function AppShell({
  rail,
  sidebar,
  children,
  className,
}: {
  rail?: React.ReactNode;
  sidebar?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex min-h-screen bg-[var(--background)] text-[var(--foreground)]",
        className,
      )}
    >
      {rail}
      {sidebar}
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    </div>
  );
}
