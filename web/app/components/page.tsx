import Link from "next/link";
import { ComponentGridCard } from "./_components/component-grid-card";
import { componentDocs } from "../../lib/component-docs";

const shared = componentDocs.filter((c) => c.group === "shared");
const workbook = componentDocs.filter((c) => c.group === "workbook");
const graphs = componentDocs.filter((c) => c.group === "graphs");

function ComponentGrid({
  docs,
  startIndex,
}: {
  docs: typeof componentDocs;
  startIndex: number;
}) {
  return (
    <div className="grid border-t border-l border-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
      {docs.map((component, index) => (
        <ComponentGridCard
          key={component.slug}
          slug={component.slug}
          title={component.title}
          description={component.description}
          index={startIndex + index + 1}
        />
      ))}
    </div>
  );
}

export default function ComponentsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-12 sm:py-16">
      <div className="mb-12 max-w-2xl">
        <Link
          href="/"
          className="mb-6 inline-block text-sm text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
        >
          ← Talos UI
        </Link>
        <p className="label-caps mb-3">Component library</p>
        <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
          Tireless surfaces for tireless teams.
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted-foreground)]">
          Shell, forms, and overlays for operational UIs — plus workbook primitives for
          panels, metrics, and live status.
        </p>
      </div>

      <section className="mb-14">
        <h2 className="label-caps mb-4">Shell &amp; forms</h2>
        <ComponentGrid docs={shared} startIndex={0} />
      </section>

      <section className="mb-14">
        <h2 className="label-caps mb-4">Workbook (Talos)</h2>
        <ComponentGrid docs={workbook} startIndex={shared.length} />
      </section>

      <section>
        <h2 className="label-caps mb-4">Graphs</h2>
        <ComponentGrid docs={graphs} startIndex={shared.length + workbook.length} />
      </section>
    </main>
  );
}
