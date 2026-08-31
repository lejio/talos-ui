import Link from "next/link";
import { Button, StatusChip, ValueCell } from "@talos-ui/ui";

const components = [
  "Button",
  "Input",
  "Dialog",
  "AppShell",
  "Sidebar",
  "Panel",
  "SplitView",
  "IconRail",
  "PaneGrid",
  "ValueCell",
  "StatusChip",
  "DataTable",
  "FormField",
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <header className="flex items-center justify-between border-b border-[var(--border-strong)] bg-[var(--accent)] px-6 py-3 text-[var(--accent-foreground)]">
        <span className="text-sm font-semibold tracking-wide">TALOS UI</span>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/components" className="opacity-90 hover:opacity-100">
            Components
          </Link>
          <Link href="/demo" className="opacity-90 hover:opacity-100">
            Demo
          </Link>
        </nav>
      </header>

      <section className="relative overflow-hidden bg-[#111] px-6 py-16 text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, #333 0, transparent 40%), linear-gradient(135deg, #1a1a1a, #0a0a0a)",
          }}
        />
        <div className="relative mx-auto max-w-4xl">
          <p className="label-caps mb-3 text-white/60">Design system</p>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
            Industrial workbook chrome for dense telemetry UIs.
          </h1>
          <p className="mt-4 max-w-xl text-sm text-white/70">
            Hairline panels, big metrics, status chips, icon rails — Nominal-inspired,
            Fontshare Switzer + JetBrains Mono. Sibling to Minotaur&apos;s editorial calm.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/components">Browse components</Link>
            </Button>
            <Button variant="outline" asChild className="border-white bg-transparent text-white hover:bg-white/10">
              <Link href="/demo">Open workbook demo</Link>
            </Button>
          </div>

          <div className="mt-12 grid border border-white bg-white text-[var(--foreground)] md:grid-cols-2">
            <div className="border-b border-[var(--border-strong)] p-5 md:border-b-0 md:border-r">
              <p className="label-caps">Programs</p>
              <p className="mt-2 text-4xl font-semibold">6+</p>
              <p className="mt-1 text-sm">Air, Sea, Land, Space</p>
            </div>
            <div className="border-b border-[var(--border-strong)] p-5 md:border-b-0">
              <p className="label-caps">Users</p>
              <p className="mt-2 text-4xl font-semibold">300+</p>
              <p className="mt-1 text-sm">Engineers, operators, leadership</p>
            </div>
            <div className="col-span-full border-t border-[var(--border-strong)] bg-[#f7f7f4] p-5 md:col-span-2">
              <p className="label-caps">From flight to understanding</p>
              <p className="mt-2 text-2xl font-semibold">5 hours → Real-time</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-14">
        <div className="mb-6 flex items-center gap-2">
          <h2 className="text-lg font-semibold">Primitives</h2>
          <StatusChip tone="live" pulse>
            Live
          </StatusChip>
          <StatusChip tone="neutral">30s</StatusChip>
        </div>
        <div className="grid grid-cols-2 gap-0 border border-[var(--border)] md:grid-cols-3">
          <ValueCell label="engine_rpm" value="9421" tint="success" />
          <ValueCell label="speed_kph" value="186.4" tint="info" />
          <ValueCell label="throttle_pct" value="72" unit="%" tint="muted" />
        </div>
        <ul className="mt-8 grid gap-2 sm:grid-cols-2 md:grid-cols-3">
          {components.map((name) => (
            <li key={name}>
              <Link
                href="/components"
                className="block border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-[family-name:var(--font-mono)] text-xs hover:bg-[var(--muted)]"
              >
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
