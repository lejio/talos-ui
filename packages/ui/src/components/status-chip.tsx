import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

const statusChipVariants = cva(
  "inline-flex items-center gap-1.5 rounded-[var(--radius-md)] px-1.5 py-0.5 text-[0.65rem] font-medium",
  {
    variants: {
      tone: {
        live: "bg-[var(--danger-soft)] text-[var(--danger)]",
        success: "bg-[var(--success-soft)] text-[var(--success)]",
        neutral: "bg-[var(--muted)] text-[var(--muted-foreground)]",
        warning: "bg-[var(--warning-soft)] text-[var(--warning)]",
        beta: "bg-[color-mix(in_oklab,var(--beta)_22%,white)] text-[var(--warning)]",
      },
    },
    defaultVariants: {
      tone: "neutral",
    },
  },
);

export interface StatusChipProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof statusChipVariants> {
  pulse?: boolean;
}

export function StatusChip({
  className,
  tone,
  pulse,
  children,
  ...props
}: StatusChipProps) {
  return (
    <span className={cn(statusChipVariants({ tone }), className)} {...props}>
      {pulse || tone === "live" ? (
        <span
          aria-hidden
          className={cn(
            "size-1.5 rounded-full",
            tone === "live" ? "bg-[var(--danger)]" : "bg-current",
            pulse && "animate-pulse",
          )}
        />
      ) : null}
      {children}
    </span>
  );
}

export { statusChipVariants };
