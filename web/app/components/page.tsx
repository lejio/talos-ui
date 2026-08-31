import Link from "next/link";
import { componentDocs } from "../../lib/component-docs";

const shared = componentDocs.filter((c) => c.group === "shared");
const workbook = componentDocs.filter((c) => c.group === "workbook");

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
        <Link
          key={component.slug}
          href={`/components/${component.slug}`}
          className="group min-h-40 border-r border-b border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:bg-[var(--muted)]/60"
        >
          <span className="font-[family-name:var(--font-mono)] text-[0.65rem] tabular-nums text-[var(--muted-foreground)]">
            {String(startIndex + index + 1).padStart(2, "0")}
          </span>
          <h2 className="mt-6 text-lg font-semibold text-[var(--foreground)]">
            {component.title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
            {component.description}
          </p>
          <span className="mt-5 inline-block text-sm text-[var(--foreground)] opacity-0 transition-opacity group-hover:opacity-100">
            View →
          </span>
        </Link>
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
          Shared shell primitives plus workbook instruments.
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted-foreground)]">
          Same building blocks as Minotaur UI (forms, overlays, shell), restyled for
          industrial density — plus Talos-only panel, metric, and status primitives.
        </p>
      </div>

      <section className="mb-14">
        <h2 className="label-caps mb-4">Shared with Minotaur</h2>
        <ComponentGrid docs={shared} startIndex={0} />
      </section>

      <section>
        <h2 className="label-caps mb-4">Workbook (Talos)</h2>
        <ComponentGrid docs={workbook} startIndex={shared.length} />
      </section>
    </main>
  );
}
