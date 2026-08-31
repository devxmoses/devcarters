import { LinkButton } from "@/components/ui/button";
import { BlobField } from "@/components/ui/blob-field";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-noise pt-24">
      <BlobField />
      <div className="relative mx-auto max-w-md px-6 text-center">
        <span className="font-mono text-sm text-primary-soft">404</span>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink-fg sm:text-4xl">
          This page doesn&apos;t exist
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-fg-muted">
          The page you&apos;re looking for was moved or never existed. Head
          back to the homepage to keep browsing.
        </p>
        <LinkButton href="/" className="mt-8">
          Back to home
        </LinkButton>
      </div>
    </section>
  );
}
