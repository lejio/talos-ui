import {
  graphInteractionGuides,
  graphKeyboardShortcuts,
  graphZoomProps,
} from "../../../lib/graph-interaction-docs";
import { GraphInteractionExamples } from "../_examples/graph-interaction-examples";

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto border border-[var(--border-strong)] bg-[var(--accent)] p-5 font-[family-name:var(--font-mono)] text-xs leading-6 text-[var(--accent-foreground)]">
      <code>{children}</code>
    </pre>
  );
}

function InteractionSection({
  slug,
  section,
  title,
  description,
  snippet,
}: {
  slug: string;
  section: "hover" | "zoom" | "advanced";
  title: string;
  description: string;
  snippet: string;
}) {
  return (
    <section className="mt-10">
      <p className="label-caps mb-4">{title}</p>
      <p className="mb-4 max-w-2xl text-sm leading-7 text-[var(--muted-foreground)]">
        {description}
      </p>
      <GraphInteractionExamples slug={slug} section={section} />
      <div className="mt-4">
        <p className="label-caps mb-2">Usage</p>
        <CodeBlock>{snippet}</CodeBlock>
      </div>
    </section>
  );
}

export function GraphInteractionDocs({ slug }: { slug: string }) {
  const guide = graphInteractionGuides[slug];
  if (!guide) {
    return null;
  }

  return (
    <>
      <InteractionSection
        slug={slug}
        section="hover"
        title={guide.hover.title}
        description={guide.hover.description}
        snippet={guide.hover.snippet}
      />

      <InteractionSection
        slug={slug}
        section="zoom"
        title={guide.zoom.title}
        description={guide.zoom.description}
        snippet={guide.zoom.snippet}
      />

      <div className="mt-6 border border-[var(--border)] bg-[var(--surface)]">
        <div className="border-b border-[var(--border)] px-4 py-3">
          <p className="text-sm font-medium text-[var(--foreground)]">Keyboard &amp; drag</p>
        </div>
        <dl className="divide-y divide-[var(--border)]">
          {graphKeyboardShortcuts.map(({ key, action }) => (
            <div
              key={key}
              className="grid gap-1 px-4 py-3 sm:grid-cols-[6rem_1fr] sm:gap-4"
            >
              <dt className="font-[family-name:var(--font-mono)] text-xs text-[var(--foreground)]">
                {key}
              </dt>
              <dd className="text-sm leading-6 text-[var(--muted-foreground)]">{action}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-6 border border-[var(--border)] bg-[var(--surface)]">
        <div className="border-b border-[var(--border)] px-4 py-3">
          <p className="text-sm font-medium text-[var(--foreground)]">Zoom &amp; hover props</p>
        </div>
        <dl className="divide-y divide-[var(--border)]">
          {graphZoomProps.map(({ prop, default: defaultValue, description }) => (
            <div
              key={prop}
              className="grid gap-1 px-4 py-3 sm:grid-cols-[8rem_6rem_1fr] sm:gap-4"
            >
              <dt className="font-[family-name:var(--font-mono)] text-xs text-[var(--foreground)]">
                {prop}
              </dt>
              <dd className="font-[family-name:var(--font-mono)] text-xs text-[var(--muted-foreground)]">
                {defaultValue}
              </dd>
              <dd className="text-sm leading-6 text-[var(--muted-foreground)] sm:col-span-1">
                {description}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {guide.advanced ? (
        <InteractionSection
          slug={slug}
          section="advanced"
          title={guide.advanced.title}
          description={guide.advanced.description}
          snippet={guide.advanced.snippet}
        />
      ) : null}
    </>
  );
}
