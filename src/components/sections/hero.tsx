import { LinkButton } from "@/components/ui/button";
import { BlobField } from "@/components/ui/blob-field";
import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/ui/reveal";
import { techStack } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-noise">
      <BlobField />
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(60% 50% at 15% 100%, rgba(81,112,255,0.16), transparent 70%)",
        }}
      />

      <div className="relative mx-auto flex min-h-[80vh] max-w-6xl flex-col justify-center px-6 py-24 sm:px-8 sm:py-28">
        <Reveal>
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border-strong bg-surface/60 px-3.5 py-1.5 text-xs font-medium text-ink-fg-muted backdrop-blur">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-soft opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-primary-soft" />
            </span>
            Currently taking on new projects
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="mt-8 max-w-2xl text-balance font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink-fg sm:text-6xl">
            Web products built to make your business look{" "}
            <span className="text-gradient">as capable as it is.</span>
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-7 max-w-lg text-balance text-lg leading-relaxed text-ink-fg-muted">
            DevCarters designs and builds web applications, e-commerce
            platforms, and marketing sites for businesses that need to move
            fast without breaking their design.
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <LinkButton href="/contact" withArrow>
              Start a project
            </LinkButton>
            <LinkButton href="/work" variant="outline" withArrow>
              See our work
            </LinkButton>
          </div>
        </Reveal>
      </div>

      <div className="relative border-t border-border py-8">
        <Marquee items={techStack} />
      </div>
    </section>
  );
}
