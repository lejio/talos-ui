import Link from "next/link";
import { Button } from "@talos-ui/ui";

export default function HomePage() {
  return (
    <main className="relative mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-8 overflow-hidden px-6 py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at center, black 20%, transparent 75%)",
        }}
      />

      <p className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase tracking-[0.22em] text-[var(--muted-foreground)]">
        Talos UI
      </p>
      <h1 className="max-w-2xl text-5xl font-semibold tracking-tight text-[var(--foreground)] sm:text-6xl">
        Operational UI without the noise.
      </h1>
      <p className="max-w-xl text-lg leading-8 text-[var(--muted-foreground)]">
        Hairline panels, channel metrics, and status you can read at a glance — a light
        industrial library you can ship.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/components">Browse components</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/demo">Open workbook demo</Link>
        </Button>
      </div>
    </main>
  );
}
