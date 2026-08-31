import * as React from "react";
import { cn } from "../lib/cn";

/** Flat industrial form block — label inside the field surface */
export function FormField({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label
      className={cn(
        "flex flex-col gap-1 rounded-[var(--radius-md)] bg-[var(--muted)] px-3 py-2",
        className,
      )}
    >
      <span className="label-caps">{label}</span>
      {children}
    </label>
  );
}

export function FormFieldInput({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full border-0 bg-transparent p-0 text-sm font-medium text-[var(--foreground)] outline-none placeholder:text-[var(--muted-foreground)]",
        className,
      )}
      {...props}
    />
  );
}
