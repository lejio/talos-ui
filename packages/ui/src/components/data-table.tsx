import * as React from "react";
import { cn } from "../lib/cn";

export function DataTable({
  className,
  children,
  ...props
}: React.TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className={cn("w-full overflow-auto", className)}>
      <table className="w-full border-collapse text-left text-xs" {...props}>
        {children}
      </table>
    </div>
  );
}

export function DataTableHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead
      className={cn(
        "sticky top-0 bg-[var(--surface)] font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.06em] text-[var(--muted-foreground)]",
        className,
      )}
      {...props}
    />
  );
}

export function DataTableBody({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={cn(className)} {...props} />;
}

export function DataTableRow({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className={cn(
        "border-b border-[var(--border)] last:border-b-0 hover:bg-[var(--muted)]/60",
        className,
      )}
      {...props}
    />
  );
}

export function DataTableHead({
  className,
  ...props
}: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th className={cn("px-3 py-2 font-medium", className)} {...props} />
  );
}

export function DataTableCell({
  className,
  mono,
  ...props
}: React.TdHTMLAttributes<HTMLTableCellElement> & { mono?: boolean }) {
  return (
    <td
      className={cn(
        "px-3 py-2 text-[var(--foreground)]",
        mono && "font-[family-name:var(--font-mono)] tabular-nums",
        className,
      )}
      {...props}
    />
  );
}
