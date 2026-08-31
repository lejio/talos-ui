import Link from "next/link";
import {
  Button,
  FormField,
  FormFieldInput,
  StatusChip,
  ValueCell,
} from "@talos-ui/ui";

export default function ComponentsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <Link href="/" className="text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
        ← Talos UI
      </Link>
      <h1 className="mt-4 text-2xl font-semibold">Components</h1>
      <p className="mt-2 text-sm text-[var(--muted-foreground)]">
        Core workbook primitives. See the{" "}
        <Link href="/demo" className="underline">
          live demo
        </Link>{" "}
        for shell composition.
      </p>

      <section className="mt-10 space-y-8">
        <div>
          <p className="label-caps mb-3">Button</p>
          <div className="flex flex-wrap gap-2">
            <Button>Default</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
          </div>
        </div>

        <div>
          <p className="label-caps mb-3">StatusChip</p>
          <div className="flex flex-wrap gap-2">
            <StatusChip tone="live" pulse>
              Live
            </StatusChip>
            <StatusChip tone="success">Done</StatusChip>
            <StatusChip tone="neutral">2m</StatusChip>
            <StatusChip tone="warning">Backfill</StatusChip>
            <StatusChip tone="beta">Beta</StatusChip>
          </div>
        </div>

        <div>
          <p className="label-caps mb-3">ValueCell</p>
          <div className="grid max-w-lg grid-cols-2 border border-[var(--border)]">
            <ValueCell label="gear" value="7" tint="muted" />
            <ValueCell label="ecu_temp_c" value="247" tint="success" />
          </div>
        </div>

        <div>
          <p className="label-caps mb-3">FormField</p>
          <div className="max-w-xs space-y-2">
            <FormField label="Device name">
              <FormFieldInput defaultValue="LabJack T7" />
            </FormField>
            <FormField label="Sample rate">
              <FormFieldInput defaultValue="1000 Hz" />
            </FormField>
          </div>
        </div>
      </section>
    </main>
  );
}
