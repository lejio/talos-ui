"use client";

import Link from "next/link";
import { useState } from "react";
import { ComponentExample } from "../_examples/component-example";

export function ComponentGridCard({
  slug,
  title,
  description,
  index,
}: {
  slug: string;
  title: string;
  description: string;
  index: number;
}) {
  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState(false);

  function handleMouseLeave(event: React.MouseEvent<HTMLDivElement>) {
    setHovered(false);
    const active = document.activeElement;
    if (active instanceof HTMLElement && event.currentTarget.contains(active)) {
      active.blur();
    }
  }

  return (
    <div
      className={`relative min-h-52 border-r border-b border-[var(--border)] bg-[var(--surface)] p-5 transition-colors ${hovered ? "bg-[var(--muted)]/60" : ""}`}
      onMouseEnter={() => {
        setMounted(true);
        setHovered(true);
      }}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={`transition-opacity ${hovered ? "pointer-events-none opacity-0" : "opacity-100"}`}
      >
        <span className="font-[family-name:var(--font-mono)] text-[0.65rem] tabular-nums text-[var(--muted-foreground)]">
          {String(index).padStart(2, "0")}
        </span>
        <h2 className="mt-6 text-lg font-semibold text-[var(--foreground)]">{title}</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
          {description}
        </p>
      </div>

      <div
        className={`absolute inset-0 flex flex-col transition-opacity ${hovered ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"}`}
      >
        <div className="flex flex-1 items-center justify-center overflow-hidden px-3 pt-4 pb-10">
          {mounted && hovered && <ComponentExample slug={slug} compact />}
        </div>
        <Link
          href={`/components/${slug}`}
          className="absolute bottom-5 left-5 text-sm text-[var(--foreground)] transition-colors hover:text-[var(--muted-foreground)]"
          aria-label={`View ${title} documentation`}
        >
          View →
        </Link>
      </div>
    </div>
  );
}
